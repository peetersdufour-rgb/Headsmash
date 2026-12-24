#!/usr/bin/env python3
"""Pack the Codex "Candy Kingdom" delivery into the compact files the game loads.

usage: python3 -I tools/candy_pack.py <unzipped package dir> <out dir, e.g. assets/candy> [<unzipped "Candy Skyline" dir> <unzipped "Candy Grand Towers" dir>]

Writes:
  kit.json, kit.bin.gz   every model the three layouts use (full detail and the lower-detail LOD1; of the grand towers only the LOD1: the camera
                         never comes close enough to tell them apart, and they break three times as fast)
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

The tall buildings stand together, as in Suburban City's Skyline (the package spreads them one by one over the island, and the nine tall
and seven grand towers of the add-ons come without places): TOWN below names the middle of each group, and `town` lays its towers out in
rows along the streets there. The landmarks and houses that stood on those lots move to where the towers came from; streets, plazas, starts and the
ground stay as they are.
"""
import gzip, json, math, os, re, struct, sys
import numpy as np

SRC, OUT = sys.argv[1], sys.argv[2]
ADD = sys.argv[3:]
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
for d, f in zip(ADD, ('tower-manifest.json', 'grand-towers.json')):
    for a in json.load(open(os.path.join(d, f)))['assets']:
        assert a['id'] not in A, a['id']
        a['root'] = d; A[a['id']] = a
GRAND = sorted((i for i in A if i.startswith('ck_grand_')), key=lambda i: -A[i]['collision']['h'])
maps = json.load(open(os.path.join(SRC, 'maps.json')))
MODES = {'solo': 'Solo', 'classic': 'Classic', 'royale': 'BattleRoyale'}
ROLE = {'target': 0, 'bridge': 1, 'vista': 2}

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
def plazas(L):
    """the round plazas: middle and radius, from the discs they are made of"""
    global MAT
    keep, MAT = MAT, {}   # reading a file fills the table of materials: these must not end up among the models'
    ms = [m for t in L['terrain'] for m in read_glb(os.path.join(SRC, t['file'])) if m['name'] == 'Rosettes']; out = []
    MAT = keep
    for m in ms:
        d = [(r, x, z) for _, x, z, r, _ in discs(m)]
        for r, x, z in sorted(d, reverse=True):
            if not any(math.hypot(x - o[0], z - o[1]) < o[2] for o in out): out.append([round(float(x), 2), round(float(z), 2), round(r, 2)])
    return out
# ---------------------------------------------------------------- the towers stand together
# each group: its middle, how far around it landmarks make room, and how many lots of each kind (with how far from the middle they may be):
# g1, g2 and g3 for the seven grand towers at three scales; sky for the nine tall ones, which keep their slim shape; huge and big for the
# others, which are enlarged to the width of the city's office towers. Solo: a downtown around the star plaza in the middle and four groups
# around it; Classic: a downtown and one group on either side; Battle Royale: a ring of groups around the middle, the same for every start
LOT = {'g1': (26.6, 7, .93), 'g2': (22.4, 6, .78), 'g3': (17.8, 4.5, .62), 'sky': (10.9, 3.5, 0), 'huge': (17.5, 2.6, 0), 'big': (14.5, 2.6, 0)}   # the width of a lot, the alley to the next tower, a grand tower's scale
SET = 1.5   # from a tower to the street
TALL = {'g1': 102, 'g2': 86, 'g3': 68, 'sky': 74, 'huge': 56, 'big': 50}; VIEW = .08   # how high each kind is, about; what a square metre of hidden street costs, in metres from the middle
# at: the middle of a group; clear: landmarks this close to it move away; thin: the share of the houses in there that goes (all its other small
# towers do), so that the big ones have air between them; then for each kind: how many lots, and how far from the middle. The numbers are tuned with
# pictures cast from hundreds of places: buildings fill no more of the screen than they did when the towers stood scattered
TOWN = {'solo': [dict(at=(0, -6), clear=104, thin=.7, g1=(2, 90), g2=(3, 100), g3=(3, 100), sky=(4, 90), big=(2, 112))]
                + [dict(at=p, clear=54, thin=.75, g2=(1, 30), g3=(1, 36), sky=(1, 34), big=(2, 46)) for p in ((-99, -154), (194, -82), (-222, 52), (62, 186))],
        'classic': [dict(at=(0, 0), clear=80, thin=.8, g1=(1, 70), g2=(1, 80), g3=(3, 80), sky=(3, 74), big=(1, 88))]
                   + [dict(at=p, clear=46, thin=.75, g2=(1, 32), g3=(1, 36), big=(1, 40)) for p in ((-112, -34), (152, 22))],
        'royale': [dict(at=(x, z), clear=34, thin=.8, g3=(1, 18), **(dict(sky=(1, 32)) if n % 2 else {}))
                   for n, (x, z) in enumerate(((-39, -68), (39, -68), (68, -39), (68, 39), (39, 68), (-39, 68), (-68, 39), (-68, -39)))]}
class Box:
    """a yawed box on the ground: its middle, half sizes and axes"""
    __slots__ = ('x', 'z', 'a', 'b', 'c', 's', 'yaw')
    def __init__(o, x, z, a, b, yaw): o.x, o.z, o.a, o.b, o.c, o.s, o.yaw = x, z, a, b, math.cos(yaw), math.sin(yaw), yaw
    def outline(o, n=7):
        t = [-1 + 2 * i / (n - 1) for i in range(n)]; e = [(q, s) for q in t for s in (-1, 1)]
        return np.array([(o.x + u * o.a * o.c + v * o.b * o.s, o.z - u * o.a * o.s + v * o.b * o.c) for u, v in e + [(v, u) for u, v in e]])
    def gap(o, q):
        """how far apart two boxes are along the best of their four axes (below zero they overlap)"""
        dx, dz = q.x - o.x, q.z - o.z; best = -1e9
        for A_, B_ in ((o, q), (q, o)):
            for ax, az, h in ((A_.c, -A_.s, A_.a), (A_.s, A_.c, A_.b)):
                r = B_.a * abs(B_.c * ax - B_.s * az) + B_.b * abs(B_.s * ax + B_.c * az); best = max(best, abs(dx * ax + dz * az) - h - r)
        return best
    def near(o, q, m):
        """closer than m to each other"""
        return math.hypot(o.x - q.x, o.z - q.z) < math.hypot(o.a, o.b) + math.hypot(q.a, q.b) + m and o.gap(q) < m
class Bins:
    """boxes by the 32-metre square they stand in, to ask quickly what is close by"""
    def __init__(o, bs=()):
        o.g = {}
        for b in bs: o.add(b)
    def add(o, b, tag=None): o.g.setdefault((int(b.x // 32), int(b.z // 32)), []).append((b, tag))
    def hits(o, b, m):
        i, j = int(b.x // 32), int(b.z // 32)
        return (t for u in (i - 1, i, i + 1) for v in (j - 1, j, j + 1) for q, t in o.g.get((u, v), ()) if b.near(q, m))
    def any(o, b, m): return next((True for _ in o.hits(b, m)), False)
def boxof(r):
    c = A[r['id']]['collision']; u, v = c['centerXZ']; k, a = r['scale'], r['yaw']; x, _, z = r['position']
    return Box(x + k * (math.cos(a) * u + math.sin(a) * v), z + k * (math.cos(a) * v - math.sin(a) * u), c['hx'] * k, c['hz'] * k, a)
def place(r, b):
    """put a row's model on a lot: its box in the middle of it, its front to the street"""
    u, v = A[r['id']]['collision']['centerXZ']; k, a = r['scale'], b.yaw
    r.update(yaw=a, position=[b.x - k * (math.cos(a) * u + math.sin(a) * v), 0, b.z - k * (math.cos(a) * v - math.sin(a) * u)])
class Field:
    """a square window of the map: how far every spot is from the nearest street, plaza or shore, and the way to the nearest street"""
    def __init__(F, L, pl, c, R, step=.5):
        F.st, F.x0, F.z0 = step, c[0] - R - 14, c[1] - R - 14; F.n = n = int((2 * R + 28) / step) + 1
        X, Z = np.meshgrid(F.x0 + np.arange(n) * step, F.z0 + np.arange(n) * step); d = np.full(X.shape, 1e9); F.wx = np.zeros(X.shape); F.wz = np.zeros(X.shape)
        out = lambda ax, az, bx, bz, m: min(ax, bx) > c[0] + R + m or max(ax, bx) < c[0] - R - m or min(az, bz) > c[1] + R + m or max(az, bz) < c[1] - R - m
        for r in L['roads']:
            P = r['pointsXZ']; Q = P + [P[0]] if r['closed'] else P; keep = [Q[0]]
            for p in Q[1:]:
                if math.dist(p, keep[-1]) > 2.5 or p is Q[-1]: keep.append(p)
            for (ax, az), (bx, bz) in zip(keep, keep[1:]):
                dx, dz = bx - ax, bz - az; l = dx * dx + dz * dz
                if l < 1e-6 or out(ax, az, bx, bz, 60): continue
                w = np.s_[max(0, int((min(az, bz) - 70 - F.z0) / step)):max(0, int((max(az, bz) + 70 - F.z0) / step)), max(0, int((min(ax, bx) - 70 - F.x0) / step)):max(0, int((max(ax, bx) + 70 - F.x0) / step))]   # nobody stands further than that from a street
                x, z = X[w], Z[w]; t = np.clip(((x - ax) * dx + (z - az) * dz) / l, 0, 1); px = ax + t * dx - x; pz = az + t * dz - z; e = np.hypot(px, pz) - r['halfWidth']; m = e < d[w]
                d[w][m] = e[m]; F.wx[w][m] = px[m]; F.wz[w][m] = pz[m]
        for x, z, r in pl: d = np.minimum(d, np.hypot(X - x, Z - z) - r)
        sh = np.array(L['shorelineXZ'], float); land = np.zeros(X.shape, bool); sd = np.full(X.shape, 1e9)
        for (ax, az), (bx, bz) in zip(sh, np.roll(sh, -1, 0)):
            if az != bz: land ^= ((az > Z) != (bz > Z)) & (X < (bx - ax) * (Z - az) / (bz - az) + ax)
            if not out(ax, az, ax, az, 40): sd = np.minimum(sd, np.hypot(X - ax, Z - az))
        F.free = np.where(land, np.minimum(d, sd - 12), -9.); F.X, F.Z = X, Z; F.open = np.where(land, np.where(d <= 0, 1., .4), 0.)   # what a player wants to see: the streets most of all
    def shade(F, b, tall):
        """behind a tower a player is hidden from the camera (it looks north, 46 degrees down, 95 m away for a giant): that strip is lost, once"""
        e = abs(b.a * b.c) + abs(b.b * b.s); i = int(round((b.z - F.z0) / F.st)); j = (b.x - F.x0) / F.st; n = int(min(95, (tall - 13) / 1.03) / F.st)
        F.open[max(0, i - n):max(0, i), max(0, int(j - e / F.st)):max(0, int(j + e / F.st) + 1)] = 0
    def ok(F, b, m):
        """the whole outline of the box keeps m from streets, plazas and shore"""
        p = b.outline(); i = np.rint((p[:, 1] - F.z0) / F.st).astype(int); j = np.rint((p[:, 0] - F.x0) / F.st).astype(int)
        return i.min() >= 0 and j.min() >= 0 and i.max() < F.n and j.max() < F.n and F.free[i, j].min() >= m
def lots(F, fixed, done, c, n, R, half, gap, free, tall):
    """up to n square lots around the middle c: a row along the streets, each lot facing its street, then a second row behind the first
    (free: the lot may also stand at another angle, for the round towers). A tower costs what it hides of the open ground behind it, so they
    stand behind each other and the streets stay in view: big buildings together, but no wall of them"""
    d = np.hypot(F.X - c[0], F.Z - c[1]); f = F.free; m = (d <= R) & (f >= half + SET - .4); m[1::2] = False; m[:, 1::2] = False   # every metre
    base = np.where(np.abs(f - half - SET) < .75, d, np.where(np.abs(f - 3 * half - SET - gap) < 1.25, d + 14, d + 40))[m]; I = np.argwhere(m); live = np.ones(len(I), bool); new = []; T = Bins(done)
    e = int(half / F.st); r = int(min(95, (tall - 13) / 1.03) / F.st); n1 = F.n; i0, i1, j0, j1 = np.clip(I[:, 0] - r, 0, n1), I[:, 0], np.clip(I[:, 1] - e, 0, n1), np.clip(I[:, 1] + e + 1, 0, n1)
    while len(new) < n and live.any():
        Q = np.zeros((n1 + 1, n1 + 1)); Q[1:, 1:] = F.open.cumsum(0).cumsum(1); cost = base + VIEW * F.st ** 2 * (Q[i1, j1] - Q[i0, j1] - Q[i1, j0] + Q[i0, j0]); cost[~live] = 1e9; hit = None
        for k in np.argsort(cost, kind='stable')[:int(live.sum())]:
            i, j = I[k]; x, z = float(F.X[i, j]), float(F.Z[i, j]); w = math.atan2(F.wx[i, j], F.wz[i, j]); live[k] = False
            for yaw in (w, 0, .26, -.26, .52, -.52, .785) if free else (w,):
                b = Box(x, z, half, half, yaw)
                if F.ok(b, SET - .35) and not T.any(b, gap) and not fixed.any(b, 2): hit = b; break
            if hit: break
        if not hit: break
        new.append(hit); T.add(hit); F.shade(hit, tall)
    return new
def town(key, L, rows):
    """regroup the towers of a layout: returns the rows that stay, changed where something moved"""
    pl = plazas(L); cat = lambda r: A[r['id']]['category']; tgt = [r for r in rows if r['role'] == 'target' and A[r['id']].get('collision')]; G = TOWN[key]
    own = [(boxof(r), r['district']) for r in tgt if cat(r) in ('Cottages', 'Shops', 'Towers', 'Landmarks')]   # which district a spot is in: the nearest building's
    dis = lambda b: min(own, key=lambda o: math.hypot(o[0].x - b.x, o[0].z - b.z))[1]
    starts = [Box(s['position'][0], s['position'][2], 9, 9, 0) for s in L['spawns']]
    move = [r for r in tgt if cat(r) == 'Landmarks' and r['id'] != 'ck_crown_01' and any(math.hypot(r['position'][0] - g['at'][0], r['position'][2] - g['at'][1]) < g['clear'] for g in G)]
    mk = {r['key'] for r in move}; fixed = Bins([boxof(r) for r in tgt if cat(r) == 'Landmarks' and r['key'] not in mk] + starts)
    # the lots, and what goes where: in every group the tallest stand in the middle; the towers are dealt out in turns, no design twice in a group if it can be helped
    grand, slim, wide, done = [], [], [], []
    FS = [Field(L, pl, g['at'], max(g[k][1] for k in LOT if k in g)) for g in G]
    for k, (w, gap, sc) in LOT.items():   # the widest first in every group, so that no group takes its neighbour's room
        for n, g in enumerate(G):
            if k not in g: continue
            new = lots(FS[n], fixed, done, g['at'], *g[k], w / 2, gap, sc > 0, TALL[k]); done += new
            if sc: grand += [(n, b, sc) for b in new]
            else: (slim if k == 'sky' else wide).extend((n, b) for b in new)
    sky = sorted((i for i in A if i.startswith('ck_sky_')), key=lambda i: -A[i]['collision']['h'])
    pool = sorted((r for r in tgt if cat(r) == 'Towers'), key=lambda r: (-A[r['id']]['collision']['h'] / max(A[r['id']]['collision']['hx'], A[r['id']]['collision']['hz']), r['key']))
    left = [boxof(r) for r in pool]; new = []; key1 = max(r['key'] for r in rows) + 1
    mid = lambda t: math.hypot(t[1].x - G[t[0]]['at'][0], t[1].z - G[t[0]]['at'][1]) + .25 * (t[1].z - G[t[0]]['at'][1])   # the lower ones in front
    for n, (i, (g, b)) in enumerate(zip(sky, sorted(slim, key=mid))):
        r = dict(key=key1 + n, id=i, role='target', scale=round(b.a / max(A[i]['collision']['hx'], A[i]['collision']['hz']), 4), district=dis(b)); place(r, b); new.append(r)
    # the grand towers: each design comes round before one returns, no two alike side by side; a quarter turn or two, so that the front looks
    # towards the camera (the lollipop is a line from the side)
    count = dict.fromkeys(GRAND, 0); put = []
    for g, b, sc in sorted(grand, key=lambda t: (-t[2], mid(t))):
        i = min(GRAND, key=lambda i: (count[i] + sum(3 for o, q in put if o == i and math.hypot(q.x - b.x, q.z - b.z) < 75), GRAND.index(i))); count[i] += 1; put.append((i, b))
        b.yaw -= round(b.yaw / (math.pi / 2)) * math.pi / 2; b.c, b.s = math.cos(b.yaw), math.sin(b.yaw)
        r = dict(key=key1 + 50 + len(put), id=i, role='target', scale=round(min(sc, b.a / max(A[i]['collision']['hx'], A[i]['collision']['hz'])), 4), district=dis(b)); place(r, b); new.append(r)
    turn = {}; order = []
    for g, b in sorted(wide, key=lambda t: (-t[1].a, mid(t))): turn[g] = turn.get(g, 0) + 1; order.append((turn[g] / sum(1 for t in wide if t[0] == g), g, b))
    order.sort(key=lambda t: (-t[2].a, t[0])); seen = {}; taken = set()   # the widest lots get the tallest designs
    for _, g, b in order:
        r = next((r for r in pool if r['key'] not in taken and r['id'] not in seen.setdefault(g, set())), None) or next(r for r in pool if r['key'] not in taken)
        taken.add(r['key']); seen[g].add(r['id']); c = A[r['id']]['collision']; free = boxof(r); r['scale'] = round(b.a / max(c['hx'], c['hz']), 4); r['district'] = dis(b); place(r, b); new.append(r)
    old = [b for r, b in zip(pool, left) if r['key'] in taken]   # the lots the towers came from
    # whatever stands where a tower stands now has to go: houses to the old lots, small things altogether
    stay, houses, gone, thin = [], [], 0, 0; moved = {r['key'] for r in new} | mk; T = Bins(done)
    for r in rows:
        if r['key'] in moved: continue
        if cat(r) in ('Cottages', 'Shops', 'Towers') and r['role'] == 'target' and any('thin' in g and math.hypot(r['position'][0] - g['at'][0], r['position'][2] - g['at'][1]) < g['clear'] and (cat(r) == 'Towers' or r['key'] * 37 % 100 < g['thin'] * 100) for g in G): thin += 1; continue   # air between the big ones
        if r['role'] != 'target' or not A[r['id']].get('collision'): stay.append(r); continue
        b = boxof(r); house = cat(r) in ('Cottages', 'Shops', 'Towers')
        if T.any(b, 1.2 if house else .3): (houses.append(r) if house else None); gone += not house
        else: stay.append(r)
    solid = Bins([boxof(r) for r in stay if r['role'] == 'target' and cat(r) in ('Cottages', 'Shops', 'Towers', 'Landmarks')] + done + starts)
    lo, hi = np.min(L['shorelineXZ'], 0), np.max(L['shorelineXZ'], 0); F = Field(L, pl, (lo + hi) / 2, float((hi - lo).max() / 2), 1.)
    small = Bins(); out = set(); lost = []
    for r in stay:
        if r['role'] == 'target' and A[r['id']].get('collision') and cat(r) not in ('Cottages', 'Shops', 'Towers', 'Landmarks'): small.add(boxof(r), r['key'])
    def settle(r, spots, m, far):
        """the first spot with room for r between the buildings (small things there make way)"""
        c = A[r['id']]['collision']; best = None
        for x, z, yaw in spots:
            b = Box(x, z, c['hx'] * r['scale'], c['hz'] * r['scale'], yaw)
            if not F.ok(b, 1.5) or solid.any(b, m): continue
            hit = [k for k in small.hits(b, .3) if k not in out]
            if best is None or len(hit) < best[0]: best = (len(hit), b, hit)
            if best[0] <= far: break
        if not best: lost.append(r['id']); return False
        _, b, hit = best; out.update(hit); r['district'] = dis(b); place(r, b); solid.add(b); stay.append(r); return True
    way = lambda x, z: math.atan2(F.wx[int(round(z - F.z0)), int(round(x - F.x0))], F.wz[int(round(z - F.z0)), int(round(x - F.x0))])
    for r in sorted(move, key=lambda r: (-A[r['id']]['collision']['hx'] * A[r['id']]['collision']['hz'], r['key'])):
        # near an old lot, up to twelve metres to the side; the nearest old lots first
        sp = [(b.x + i, b.z + j) for b in sorted(old, key=lambda b: math.hypot(b.x - r['position'][0], b.z - r['position'][2])) for i in range(-12, 13, 3) for j in range(-12, 13, 3)]
        settle(r, [(x, z, way(x, z)) for x, z in sp], 1., 12)
    for r in sorted(houses, key=lambda r: (-A[r['id']]['collision']['hx'] * A[r['id']]['collision']['hz'], r['key'])):
        settle(r, [(b.x, b.z, b.yaw) for b in sorted(old, key=lambda b: math.hypot(b.x - r['position'][0], b.z - r['position'][2]))], .8, 2)
    stay = [r for r in stay if r['key'] not in out] + new; hs = sorted(A[r['id']]['collision']['h'] * r['scale'] for r in new)
    print(' ', key, 'towers in', len(G), 'groups:', [sum(1 for t in grand + slim + wide if t[0] == n) for n in range(len(G))], 'grand', [sum(1 for t in grand if t[2] == LOT[k][2]) for k in ('g1', 'g2', 'g3')], 'heights %.0f to %.0f m, %d of them over 40;' % (hs[0], hs[-1], sum(h > 40 for h in hs)),
          len(move), 'landmarks and', len(houses), 'houses moved,', len(lost), 'left out', thin, 'more taken out between the big ones, and', gone + len(out), 'small things made way')
    return stay

# ---------------------------------------------------------------- layouts
layouts, used = {}, set()
for key, mid in MODES.items():
    L = json.load(open(os.path.join(SRC, 'Maps', mid, 'placements.json'))); rows = []
    for c in L['chunks']: rows += json.load(open(os.path.join(SRC, c['file'])))
    if ADD: rows = town(key, L, rows)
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

def lab(k):
    """a table entry's colour as the eye measures it (1 is just visible), with its roughness, metal and glow"""
    k = np.array(k, float).reshape(-1, 6); x = k[:, :3] / 65535 @ np.array([[.4124, .3576, .1805], [.2126, .7152, .0722], [.0193, .1192, .9505]]).T / [.9505, 1, 1.089]
    f = np.where(x > .008856, np.cbrt(x), 7.787 * x + 16 / 116); return np.stack([116 * f[:, 1] - 16, 500 * (f[:, 0] - f[:, 1]), 200 * (f[:, 1] - f[:, 2]), k[:, 3] / 6, k[:, 4] / 6, k[:, 5] / 6], 1)
def thrift(ms, room):
    """the grand towers bring over a hundred colours, many of them a hair apart: painted with the ones the table has and at most `room` more.
    The two that are least different (for the area they cover) become one, until they fit"""
    global MAT
    old = list(MAT); keep, MAT = MAT, {}; out = {}
    for name, f in ms: out[name] = merge(read_glb(f))
    new = list(MAT); MAT = keep; ar = np.zeros(len(new))
    for m in out.values():
        t = m['P'][m['I']].reshape(-1, 3, 3); ar += np.bincount(m['K'][m['I'][::3]], np.linalg.norm(np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]), axis=1) / 2, len(new))
    C = np.concatenate([lab(old), lab(new)]); n0 = len(old); w = np.concatenate([np.full(n0, 1e9), ar + 60]); to = np.arange(len(C)); live = np.ones(len(C), bool)
    D = ((C[:, None] - C[None]) ** 2).sum(2); worst = 0
    while live[n0:].sum() > room:
        cost = np.minimum(w[:, None], w[None]) * D; cost[~live] = np.inf; cost[:, ~live] = np.inf; np.fill_diagonal(cost, np.inf); cost[:n0, :n0] = np.inf
        i, j = np.unravel_index(cost.argmin(), cost.shape); a, b = (i, j) if w[i] >= w[j] else (j, i); worst = max(worst, float(D[a, b]) ** .5); to[to == b] = a; w[a] += w[b]; live[b] = False
    ix = {int(k): (int(k) if k < n0 else MAT.setdefault(new[k - n0], len(MAT))) for k in np.unique(to[n0:])}
    for m in out.values(): m['K'] = np.array([ix[int(k)] for k in to[n0:]])[m['K']]
    d = D[np.arange(n0, len(C)), to[n0:]] ** .5; print('  grand towers:', len(new), 'colours painted with', int(live[n0:].sum()), 'new ones; difference on average %.1f (by area), at most %.1f' % ((d * ar).sum() / ar.sum(), d.max()))
    return out

E = Enc(); geoms = []; kit = {}; SHIFT = {}; maxerr = 0; GM = None
def model(a, f):
    global GM
    if a['id'] not in GRAND: return merge(read_glb(os.path.join(a['root'], f)))
    if GM is None: GM = thrift([((i, q), os.path.join(A[i]['root'], q)) for i in GRAND if i in used for q in (A[i]['lod1']['file'],)], 36)
    return GM[a['id'], f]
for i in sorted(used, key=lambda i: (i in GRAND, i)):   # the grand towers last: they are painted with what is there
    a = A[i]; cat, db = cats(a)
    big = i in GRAND; near = model(a, a['lod1']['file'] if big else a['file']); far = model(a, a['lod1']['file']) if a.get('lod1') and not big else None
    ms = [near] + ([far] if far else [])
    c = a.get('collision'); u, v = (c['centerXZ'] if c else (0, 0)); SHIFT[i] = (u, v); sh = np.array([u, 0, v])
    lo = np.min([m['P'].min(0) for m in ms], 0); hi = np.max([m['P'].max(0) for m in ms], 0); ce = (lo + hi) / 2; hs = float((hi - lo).max() / 2) * 1.0001
    pr = None if big else parts_of(a, near, cat, sh); ids = []
    for m in ms:
        m = firstuse(m); q = np.round((m['P'] - ce) / hs * 8191).astype(np.int64)   # 14 bits: at most a millimetre off on the biggest model
        maxerr = max(maxerr, float(np.abs(q / 8191 * hs + ce - m['P']).max()))
        E.add(q, n8of(m['N']), m['K'], m['I'])
        geoms.append([len(m['P']), len(m['I'])] + [r5(x) for x in ce - sh] + [round(hs * 32767 / 8191, 6)]); ids.append(len(geoms) - 1)
    kit[i] = dict(g=ids[0], l=ids[1] if far else -1, n=a['name'], cat=cat, sz=a['size'], db=db, pal=maincols(near), tri=len(near['I']) // 3, dim=[round(x, 3) for x in a['dimensions']],
                  c=[c['hx'], c['hz'], c['h'], c.get('basis', 'box')] if c else None)
    if a['debris'] not in ('none', 'car'): kit[i]['m'] = a['debris']
    elif a['debris'] == 'car': kit[i]['m'] = 'biscuit'
    if c and db != 'building': kit[i]['s'] = round(a['smashWeight'], 4)   # the package's own smash size (buildings go by the game's rule for buildings)
    if pr: kit[i]['pr'] = pr
    if big:
        # they lean and bulge out over their foot: ov is how far to either side (for the see-through rule), rd a round foot (for its shadow),
        # nk makes them break at a somewhat smaller size than a tower of brick would: that is what they are there for
        kit[i].update(nk=.85, ov=[round(float(np.abs(near['P'][:, 0] - u).max()), 2), round(float(np.abs(near['P'][:, 2] - v).max()), 2)])
        if i != 'ck_grand_03': kit[i]['rd'] = 1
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
