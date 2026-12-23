#!/usr/bin/env python3
"""Pack the Codex "Candy Kingdom" delivery into the compact files the game loads.

usage: python3 -I tools/candy_pack.py <unzipped package dir> <out dir, e.g. assets/candy> [<unzipped "Candy Skyline" add-on dir>]

Writes:
  kit.json, kit.bin.gz   every model the three layouts use (full detail and the lower-detail LOD1)
  solo / classic / royale .json and .bin.gz   each layout (one flat row per object, streets, plazas, starts) and its ground
  fx.json, fx.bin        the loose candy pieces (wafers, chocolate squares, sugar shards, jellies...) that smashes throw about

The whole kingdom is painted with a few dozen materials (a colour with its roughness, metal and glow), so a vertex stores the number
of its material instead of the colour: 12 bytes a vertex (three int16 for the place and one for the material, four int8 for the
normal), which phones read as it is. The .bin.gz files hold those numbers as differences between neighbours, sorted by kind, because
that packs about three times smaller; the game puts them back together (ckUnpack in index.html, the counterpart of `enc` here).

What is changed on the way, and why: models whose collision box sits off centre are shifted so that box and model share one centre
(their placements move with them, so nothing moves in the world); the streets that run out from the middle, which the package stacks
one millimetre apart, all lie on one level (they only meet under the plazas), and the plazas are a little flatter, so nothing
flickers and the contact shadows of the characters stay on top. Everything else is the package's own.

The add-on brings nine tall towers without places of their own. SKY below gives each one the lot of an existing tower building in its own
district (the building it stands in for goes), so the streets, the starts and the number of things to smash stay as they are.
"""
import gzip, json, math, os, re, struct, sys
import numpy as np

SRC, OUT = sys.argv[1], sys.argv[2]
ADD = sys.argv[3] if len(sys.argv) > 3 else None
os.makedirs(OUT, exist_ok=True)
CT = {5126: np.float32, 5123: np.uint16, 5125: np.uint32, 5121: np.uint8}
NC = {'SCALAR': 1, 'VEC3': 3, 'VEC4': 4}
r5 = lambda v: round(float(v), 5)

def read_glb(path):
    b = open(path, 'rb').read()
    assert b[:4] == b'glTF', path
    jl = struct.unpack('<I', b[12:16])[0]
    j = json.loads(b[20:20 + jl]); bin0 = 20 + jl + 8
    def acc(i):
        a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]
        n = NC[a['type']]; dt = CT[a['componentType']]
        assert v.get('byteStride', 0) in (0, n * np.dtype(dt).itemsize), path
        return np.frombuffer(b, dt, a['count'] * n, bin0 + v.get('byteOffset', 0) + a.get('byteOffset', 0)).reshape(-1, n)
    out = []
    for node in j['nodes']:
        if 'mesh' not in node: continue
        assert not any(k in node for k in ('rotation', 'scale', 'matrix', 'children')), path
        t = np.array(node.get('translation', [0, 0, 0]), np.float64)
        for p in j['meshes'][node['mesh']]['primitives']:
            at = p['attributes']; N = acc(at['NORMAL']).astype(np.float64)
            nl = np.linalg.norm(N, axis=1, keepdims=True); nl[nl == 0] = 1
            out.append(dict(name=node.get('name', ''), P=acc(at['POSITION']).astype(np.float64) + t, N=N / nl, K=mats(acc(at['COLOR_0'])[:, :3], acc(at['_RME'])),
                            I=acc(p['indices']).ravel().astype(np.int64)))
    return out

# the materials: a linear colour (16 bits a channel) with roughness, metal and glow (8 bits each). The models, the ground and the loose
# pieces have a table each (MAT is the one being filled); the shader's table has 128 places
TABLES = {'kit': {}, 'ground': {}, 'fx': {}}
MAT = TABLES['kit']
def mats(C, R):
    k = np.concatenate([np.round(C.clip(0, 1).astype(np.float64) * 65535), np.round(R.clip(0, 1).astype(np.float64) * 255)], 1).astype(np.int64)
    u, inv = np.unique(k, axis=0, return_inverse=True)
    ix = np.array([MAT.setdefault(tuple(int(x) for x in r), len(MAT)) for r in u])
    return ix[inv.ravel()]

def merge(ms):
    P, N, K, I, base = [], [], [], [], 0
    for m in ms:
        P.append(m['P']); N.append(m['N']); K.append(m['K']); I.append(m['I'] + base); base += len(m['P'])
    return dict(P=np.concatenate(P), N=np.concatenate(N), K=np.concatenate(K), I=np.concatenate(I))

def firstuse(m):
    """vertices in the order the triangles use them (unused ones go): neighbours in the file are then neighbours on the model"""
    u, first = np.unique(m['I'], return_index=True)
    order = u[np.argsort(first)]; rm = np.full(len(m['P']), -1, np.int64); rm[order] = np.arange(len(order))
    return dict(P=m['P'][order], N=m['N'][order], K=m['K'][order], I=rm[m['I']])

class Enc:
    """the packed numbers of many meshes, sorted by kind: positions, normals, materials, indices"""
    def __init__(self): self.s = [[], [], [], []]; self.v = 0; self.i = 0; self.raw = 0
    def add(self, q, n8, k, I):
        assert len(q) < 65536 and np.abs(q).max() <= 32767 and k.max() < 256, len(q)
        z = np.diff(q.astype(np.int64), axis=0, prepend=0)
        # differences of int16 values, wrapped to 16 bits, then folded so small ones of either sign are small numbers
        z = ((z + 32768) & 65535) - 32768; z = (z << 1) ^ (z >> 63); z = (z & 65535).astype(np.uint16)
        for a in range(3): self.s[0].append((z[:, a] & 255).astype(np.uint8).tobytes() + (z[:, a] >> 8).astype(np.uint8).tobytes())
        d = np.diff(n8.astype(np.int64), axis=0, prepend=0)
        for a in range(3): self.s[1].append((d[:, a] & 255).astype(np.uint8).tobytes())
        self.s[2].append(k.astype(np.uint8).tobytes())
        # indices as the distance back from the next new vertex
        hw = np.maximum.accumulate(np.concatenate([[-1], I[:-1]])) + 1; b = hw - I
        assert b.min() >= 0
        self.s[3].append((b & 255).astype(np.uint8).tobytes() + (b >> 8).astype(np.uint8).tobytes())
        self.v += len(q); self.i += len(I); self.raw += len(q) * 12 + ((len(I) * 2 + 3) & ~3)
    def save(self, name):
        parts = [b''.join(s) for s in self.s]; sec = [0]
        for p in parts[:-1]: sec.append(sec[-1] + len(p))
        data = b''.join(parts); gz = gzip.compress(data, compresslevel=9, mtime=0)
        open(os.path.join(OUT, name), 'wb').write(gz)
        print(f'{name}: {self.v} vertices, {self.i // 3} triangles, {self.raw / 1e6:.2f} MB in memory, {len(gz) / 1e6:.2f} MB to download')
        return sec

def n8of(N): return np.round(N * 127).clip(-127, 127).astype(np.int64)

man = json.load(open(os.path.join(SRC, 'asset-manifest.json')))
A = {a['id']: a for a in man['assets']}
for a in A.values(): a['root'] = SRC
if ADD:
    for a in json.load(open(os.path.join(ADD, 'tower-manifest.json')))['assets']:
        assert a['id'] not in A, a['id']
        a['root'] = ADD; A[a['id']] = a
maps = json.load(open(os.path.join(SRC, 'maps.json')))
MODES = {'solo': 'Solo', 'classic': 'Classic', 'royale': 'BattleRoyale'}
ROLE = {'target': 0, 'bridge': 1, 'vista': 2}

# the new towers: tower -> key of the placement whose lot it takes. Solo has all nine in a ring around the middle, the tallest beside the
# central plaza; Classic and Battle Royale six each, so that every design is somewhere in Multiplayer. In Battle Royale none stands south
# of the final circle, where the camera of a giant is
SKY = {'solo': {'ck_sky_01': 1298, 'ck_sky_02': 1309, 'ck_sky_03': 1377, 'ck_sky_04': 1328, 'ck_sky_05': 1229, 'ck_sky_06': 1786, 'ck_sky_07': 1352, 'ck_sky_08': 1363, 'ck_sky_09': 1342},
       'classic': {'ck_sky_01': 1055, 'ck_sky_02': 1060, 'ck_sky_03': 1082, 'ck_sky_05': 1014, 'ck_sky_06': 1084, 'ck_sky_09': 1069},
       'royale': {'ck_sky_02': 1645, 'ck_sky_04': 1509, 'ck_sky_05': 1387, 'ck_sky_06': 1518, 'ck_sky_07': 1508, 'ck_sky_08': 1513}}
def skyline(key, rows):
    by = {r['key']: r for r in rows}
    for sid, k in SKY[key].items():
        r = by[k]; old = A[r['id']]; u, v = old['collision']['centerXZ']; s, a = r['scale'], r['yaw']; x, y, z = r['position']
        assert old['category'] == 'Towers' and r['role'] == 'target' and A[sid]['collision']['centerXZ'] == [0, 0], (key, sid)
        r.update(id=sid, position=[x + s * (math.cos(a) * u + math.sin(a) * v), y, z + s * (math.cos(a) * v - math.sin(a) * u)], scale=1)

# ---------------------------------------------------------------- layouts
layouts, used = {}, set()
for key, mid in MODES.items():
    L = json.load(open(os.path.join(SRC, 'Maps', mid, 'placements.json'))); rows = []
    for c in L['chunks']: rows += json.load(open(os.path.join(SRC, c['file'])))
    if ADD: skyline(key, rows)
    rows.sort(key=lambda r: r['key']); layouts[key] = (L, rows); used |= {r['id'] for r in rows}
used = sorted(used)

# ---------------------------------------------------------------- models
# the package's categories in the game's words: what a thing is decides how much size it takes to smash it, into how many pieces it
# breaks and which missions it counts for; its candy (m) decides the look and sound of the pieces
def cats(a):
    c, big = a['category'], a['size'] == 'large'
    if c == 'Cottages': return 'Residential', 'building'
    if c == 'Shops': return 'Commercial', 'building'
    if c == 'Towers': return 'Downtown', 'building'
    if c == 'Landmarks': return 'Landmarks', 'building'
    if c == 'Vehicles': return 'Vehicles', 'vehicle'
    if c == 'Candy Orchard': return 'Vegetation', 'vegetation'
    if c == 'Orchards': return ('Farm', 'building') if big else ('Props', 'none')
    if c in ('Routes', 'Cake Banks'): return 'Scenery', 'none'
    return 'Props', 'none'
# what a model's named section is, for the colours of its pieces (as in tools/suburban_pack.py): 0 body, 1 top, 2 wheel, 3 foliage,
# 4 stem, 5 glass, 6 light decoration, 7 tower block
def pkind(cat, name):
    n = name.lower()
    if cat == 'Vehicles': return 2 if re.search(r'wheel|front (left|right)|rear (left|right)', n) else 5 if 'glaz' in n else 6 if n == 'trim' else 0
    if cat == 'Vegetation': return 4 if re.search(r'stem|stick|trunk', n) else 3
    if re.search(r'shopfront|storefront|frontage|sign|marquee|lantern|ribbon|ticket|dial|portal|charm|counter|canopy|awning', n): return 6
    if re.search(r'roof|eaves|gable|crown|turret|chimney|mushroom|scoop|spire|icing|nose|cap\b|steam|fan|sail|envelope|big top', n): return 1
    if cat == 'Downtown': return 7
    return 0
def parts_of(a, m, cat, sh):
    pr = a.get('partRanges') or []
    if len(pr) < 2: return None
    assert sum(p['indexCount'] for p in pr) == len(m['I']), a['id']
    out = []
    for p in pr:
        V = m['P'][np.unique(m['I'][p['startIndex']:p['startIndex'] + p['indexCount']])]; lo, hi = V.min(0), V.max(0); c = (lo + hi) / 2 - sh
        out.append([p['startIndex'], p['indexCount']] + [round(float(x), 3) for x in c] + [round(float(x), 3) for x in (hi - lo) / 2] + [pkind(cat, p['part'])])
    return out
def srgb(c):
    c = c / 65535; c = c * 12.92 if c <= .0031308 else 1.055 * c ** (1 / 2.4) - .055
    return round(c * 255)
def maincols(m):
    """the three colours that cover most of a model"""
    t = m['P'][m['I']].reshape(-1, 3, 3); ar = np.linalg.norm(np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]), axis=1); k = m['K'][m['I'][::3]]
    s = np.bincount(k, ar, len(MAT)); inv = list(MAT)
    return ['#%02x%02x%02x' % tuple(srgb(x) for x in inv[i][:3]) for i in np.argsort(-s)[:3] if s[i] > 0]

E = Enc(); geoms = []; kit = {}; SHIFT = {}; maxerr = 0
for i in used:
    a = A[i]; cat, db = cats(a)
    near = merge(read_glb(os.path.join(a['root'], a['file']))); far = merge(read_glb(os.path.join(a['root'], a['lod1']['file']))) if a.get('lod1') else None
    ms = [near] + ([far] if far else [])
    c = a.get('collision'); u, v = (c['centerXZ'] if c else (0, 0)); SHIFT[i] = (u, v); sh = np.array([u, 0, v])
    lo = np.min([m['P'].min(0) for m in ms], 0); hi = np.max([m['P'].max(0) for m in ms], 0); ce = (lo + hi) / 2; hs = float((hi - lo).max() / 2) * 1.0001
    pr = parts_of(a, near, cat, sh); ids = []
    for m in ms:
        m = firstuse(m); q = np.round((m['P'] - ce) / hs * 8191).astype(np.int64)   # 14 bits: at most a millimetre off on the biggest model
        maxerr = max(maxerr, float(np.abs(q / 8191 * hs + ce - m['P']).max()))
        E.add(q, n8of(m['N']), m['K'], m['I'])
        geoms.append([len(m['P']), len(m['I'])] + [r5(x) for x in ce - sh] + [round(hs * 32767 / 8191, 6)]); ids.append(len(geoms) - 1)
    kit[i] = dict(g=ids[0], l=ids[1] if far else -1, n=a['name'], cat=cat, sz=a['size'], db=db, pal=maincols(near), tri=a['triangles'], dim=[round(x, 3) for x in a['dimensions']],
                  c=[c['hx'], c['hz'], c['h'], c.get('basis', 'box')] if c else None)
    if a['debris'] not in ('none', 'car'): kit[i]['m'] = a['debris']
    elif a['debris'] == 'car': kit[i]['m'] = 'biscuit'
    if c and db != 'building': kit[i]['s'] = round(a['smashWeight'], 4)   # the package's own smash size (buildings go by the game's rule for buildings)
    if pr: kit[i]['pr'] = pr
kitsec = E.save('kit.bin.gz')
print('models', len(used), 'geometries', len(geoms), 'max position error %.4f m' % maxerr)

# ---------------------------------------------------------------- ground
MAT = TABLES['ground']
YQ = 4096   # heights in steps of 1/4096 m (the road layers lie millimetres apart)
def relevel(name, P):
    if name.startswith('Road'):
        lo = P[:, 1].min()
        if lo > .05: P[:, 1] += .060 - lo
    return P
def discs(m):
    """the separate pieces of a layer: their vertices, middle and radius"""
    T = m['I'].reshape(-1, 3); par = np.arange(len(m['P']))
    def f(x):
        while par[x] != x: par[x] = par[par[x]]; x = par[x]
        return x
    for a, b, c in T: par[f(b)] = f(a); par[f(c)] = f(a)
    g = {}
    for v in range(len(par)): g.setdefault(f(v), []).append(v)
    out = []
    for v in g.values():
        a, b = m['P'][v].min(0), m['P'][v].max(0); c = (a + b) / 2; out.append((np.array(v), c[0], c[2], float((b - a)[[0, 2]].max() / 2), float(a[1])))
    return out
def rosettes(m):
    """the star plazas are discs on discs, one to three millimetres apart: too close for a phone's depth buffer from high up. The layers of plazas
    that touch each other get even steps of four and a half millimetres, in the same order"""
    D = discs(m); g = list(range(len(D)))
    def f(i):
        while g[i] != i: g[i] = g[g[i]]; i = g[i]
        return i
    for i in range(len(D)):
        for j in range(i):
            if math.hypot(D[i][1] - D[j][1], D[i][2] - D[j][2]) < D[i][3] + D[j][3]: g[f(i)] = f(j)
    top = 0
    for r in {f(i) for i in range(len(D))}:
        me = [d for i, d in enumerate(D) if f(i) == r]; lv = sorted({round(d[4], 4) for d in me}); top = max(top, len(lv))
        for v, _, _, _, y in me: m['P'][v, 1] += .084 + .0045 * lv.index(round(y, 4)) - y
    print('  star plazas:', len(D), 'discs, at most', top, 'layers on one another, highest point %.3f m' % m['P'][:, 1].max())
# how each layer is cut up for drawing (only the squares in view are drawn): the side of a square, and the step of its x and z
def gclass(n):
    if n.startswith(('Road', 'Fondant', 'Lemon', 'Rosettes', 'Sugar dust')): return 'top', 96, 256
    if n in ('Flavors', 'Buttercream', 'Victoria sponge'): return 'rim', 192, 64
    if n in ('Sprinkle meadow', 'Rainbow tunnels'): return 'far', 256, 128
    return 'out', 900, 16   # the river and the far bank
def ground(key, L):
    G = Enc(); recs = []; B = {}
    for t in L['terrain']:
        for m in read_glb(os.path.join(SRC, t['file'])):
            cl = gclass(m['name']); m['P'] = relevel(m['name'], m['P'].copy())
            if m['name'] == 'Rosettes': rosettes(m)
            B.setdefault(cl, []).append(m)
    for (cl, side, qs), ms in B.items():
        m = merge(ms); T = m['I'].reshape(-1, 3); ctr = m['P'][T].mean(1)
        lo, hi = m['P'].min(0), m['P'].max(0); mid = np.round((lo + hi) / 2)
        cell = np.floor((ctr[:, [0, 2]] - mid[[0, 2]]) / side + .5).astype(int)
        # a square with next to nothing in it is drawn with its neighbour
        rng = 32000 / qs
        while True:
            u, n = np.unique(cell, axis=0, return_counts=True); done = True
            for c in u[np.argsort(n)]:
                me = (cell == c).all(1)
                if me.sum() >= 350: break
                V = m['P'][np.unique(T[me])][:, [0, 2]]; best = None
                for d in u:
                    if (d == c).all(): continue
                    e = np.abs(V - (mid[[0, 2]] + d * side if cl != 'rim' else mid[[0, 2]])).max(); h = np.abs(d - c).max()
                    if h <= 1 and e < rng and (best is None or e < best[0]): best = (e, d)
                if best: cell[me] = best[1]; done = False; break
            if done: break
        for c in sorted(set(map(tuple, cell))):
            t = T[(cell == c).all(1)]; s = firstuse(dict(P=m['P'], N=m['N'], K=m['K'], I=t.ravel()))
            # squares of one kind with one step share exact places where they touch; the rim keeps one matrix for all of its squares
            o = np.array([mid[0] + c[0] * side, 0, mid[2] + c[1] * side]) if cl != 'rim' else np.array([mid[0], 0, mid[2]])
            yq = YQ if cl in ('top', 'rim') else 1024
            q = np.round((s['P'] - o) * [qs, yq, qs]).astype(np.int64)
            N = s['N'] * [1, qs / yq, 1]; N /= np.linalg.norm(N, axis=1, keepdims=True)   # normals for a mesh that is scaled differently in height
            G.add(q, n8of(N), s['K'], s['I'])
            a, b = s['P'].min(0), s['P'].max(0); w = (a + b) / 2; rad = float(np.linalg.norm(s['P'] - w, axis=1).max())
            recs.append([len(s['P']), len(s['I'])] + [r5(x) for x in o] + [r5(32767 / qs), r5(32767 / yq)] + [round(float(x), 2) for x in w] + [round(rad + .1, 2)] + [['top', 'rim', 'far', 'out'].index(cl)])
    return G.save(key + '.bin.gz'), recs

def simplify(P, closed, eps):
    """a polyline with the points that matter (Douglas-Peucker)"""
    P = np.array(P, float); n = len(P); keep = np.zeros(n, bool); keep[[0, n - 1]] = True; st = [(0, n - 1)]
    if closed: k = n // 2; keep[k] = True; st = [(0, k), (k, n - 1)]
    while st:
        a, b = st.pop()
        if b - a < 2: continue
        d = P[b] - P[a]; l = np.hypot(*d); Q = P[a + 1:b] - P[a]
        e = np.abs(Q[:, 0] * d[1] - Q[:, 1] * d[0]) / l if l > 1e-9 else np.hypot(Q[:, 0], Q[:, 1])
        i = int(e.argmax())
        if e[i] > eps: keep[a + 1 + i] = True; st += [(a, a + 1 + i), (a + 1 + i, b)]
    return P[keep]
def plazas(L):
    """the round plazas: middle and radius, from the discs they are made of"""
    ms = [m for t in L['terrain'] for m in read_glb(os.path.join(SRC, t['file'])) if m['name'] == 'Rosettes']; out = []
    for m in ms:
        d = [(r, x, z) for _, x, z, r, _ in discs(m)]
        for r, x, z in sorted(d, reverse=True):
            if not any(math.hypot(x - o[0], z - o[1]) < o[2] for o in out): out.append([round(float(x), 2), round(float(z), 2), round(r, 2)])
    return out
SURF = ['milkChocolate', 'wafer', 'caramel', 'vanilla']
for key, (L, rows) in layouts.items():
    sec, gnd = ground(key, L)
    ids = sorted({r['id'] for r in rows}); ix = {k: n for n, k in enumerate(ids)}; dis = sorted({r.get('district', '') for r in rows}); dx = {k: n for n, k in enumerate(dis)}; flat = []
    for r in rows:
        x, y, z = r['position']; u, v = SHIFT[r['id']]; k, a = r['scale'], r['yaw']
        x += k * (math.cos(a) * u + math.sin(a) * v); z += k * (math.cos(a) * v - math.sin(a) * u)
        flat += [ix[r['id']], round(x, 2), round(y, 3), round(z, 2), round(a, 4), round(k, 4), ROLE[r['role']], r['key'], dx[r.get('district', '')]]
    roads = [dict(w=round(r['halfWidth'], 2), s=SURF.index(r['surface']), c=int(r['closed']), p=[round(float(x), 1) for q in simplify(r['pointsXZ'], r['closed'], .12) for x in q]) for r in L['roads']]
    out = dict(name=re.sub(r'^\d+\s+\S+(?: Royale)?\s+•\s+', '', L['name']), mode=key, waterY=L['waterY'], spawns=[dict(position=[round(x, 2) for x in s['position']], yaw=round(s['yaw'], 4)) for s in L['spawns']],
               shore=[[round(p[0], 1), round(p[1], 1)] for p in L['shorelineXZ']], roads=roads, plazas=plazas(L), ids=ids, districts=dis, stride=9, rows=flat, gsec=sec, gnd=gnd)
    json.dump(out, open(os.path.join(OUT, key + '.json'), 'w'), separators=(',', ':'), ensure_ascii=False)
    print(key, out['name'], len(rows), 'rows', len(gnd), 'ground pieces', os.path.getsize(os.path.join(OUT, key + '.json')), 'bytes;', len(out['plazas']), 'plazas,', sum(len(r['p']) // 2 for r in roads), 'road points')
def table(T): return [[round(c / 65535, 6) for c in k[:3]] + [round(c / 255, 4) for c in k[3:]] for k in T]
assert max(len(TABLES['kit']), len(TABLES['ground'])) <= 128, {k: len(v) for k, v in TABLES.items()}
json.dump(dict(version=man.get('version', 1), src='Candy Kingdom', fmt=2, mats=table(TABLES['kit']), gmats=table(TABLES['ground']), sec=kitsec, geoms=geoms, assets=kit),
          open(os.path.join(OUT, 'kit.json'), 'w'), separators=(',', ':'), ensure_ascii=False)
print('materials', {k: len(v) for k, v in TABLES.items()}, 'kit.json', os.path.getsize(os.path.join(OUT, 'kit.json')), 'bytes')

# ---------------------------------------------------------------- loose pieces, in the same small format as assets/fx (colours stored per vertex)
FXN = {1: 'wafer', 2: 'choc', 3: 'shard', 4: 'jelly', 5: 'sponge', 6: 'floss', 7: 'hub', 8: 'mint', 9: 'sprinkle', 10: 'cherry', 11: 'macaron', 12: 'curl', 13: 'liquor', 14: 'cone',
       15: 'mleaf', 16: 'grape', 17: 'cocoa', 18: 'lolly', 19: 'cfender', 20: 'finial', 21: 'axle'}
MAT = TABLES['fx']; blob = bytearray(); fg = []; fx = {}
def pad4():
    while len(blob) % 4: blob.append(0)
for n, key in FXN.items():
    a = A['ck_fx_%02d' % n]; m = merge(read_glb(os.path.join(SRC, a['file']))); inv = list(MAT)
    lo, hi = m['P'].min(0), m['P'].max(0); c = (lo + hi) / 2; hs = float((hi - lo).max() / 2) * 1.0001; rec = dict(n=key, v=len(m['P']), i=len(m['I']), c=[r5(x) for x in c], s=round(hs, 6), u32=False)
    col = np.array([inv[k] for k in m['K']])
    for k, arr in (('op', np.round((m['P'] - c) / hs * 32767).astype(np.int16)), ('on', n8of(m['N']).astype(np.int8)), ('oc', col[:, :3].astype(np.uint16)), ('or', col[:, 3:].astype(np.uint8)), ('oi', m['I'].astype(np.uint16))):
        pad4(); rec[k] = len(blob); blob.extend(arr.tobytes())
    fg.append(rec); fx[key] = dict(g=len(fg) - 1, id=a['id'], n=a['name'], db=a['debris'], dim=[round(x, 3) for x in a['dimensions']])
open(os.path.join(OUT, 'fx.bin'), 'wb').write(bytes(blob))
json.dump(dict(version=1, geoms=fg, fx=fx), open(os.path.join(OUT, 'fx.json'), 'w'), separators=(',', ':'))
print('loose pieces', len(fx), len(blob), 'bytes')
