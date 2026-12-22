#!/usr/bin/env python3
"""Pack the Codex "Suburban City" delivery into the compact files the game loads.

usage: python3 -I tools/suburban_pack.py <unzipped package dir> <out dir, e.g. assets/suburban>

Writes:
  kit.bin / kit.json   (and kit.bin.gz, the same bytes gzipped) every model the three layouts use (full detail + the lower-detail LOD1 when there is one),
                       plus each map's terrain, in one binary the GPU reads as it is: positions int16 (one centre and
                       one scale per model, shared with its LOD1, so the game folds them into the model's matrix),
                       normals int8, linear paint uint16, roughness/metal/glow uint8, indices uint16 or uint32.
  solo.json, classic.json, royale.json   the placements (one flat row per object), shoreline, blocks, spawns, rules.
  ../fx/debris.bin / debris.json   the 22 reusable debris models (planks, bricks, roof tiles, window sashes, glass, tyres, panels,
                       leaves...) in the same compact format, kept apart from the kit so every world can use them without loading it.
Each model split into named sections in the package (roof, walls, wheels, trunk, crown, tower setbacks...) also gets its sections'
index ranges, boxes and a kind (kit.json "pr"), so a smashed model can burst into its own pieces.
Paths and names come from the package's own maps.json and asset-manifest.json; nothing is invented here.
"""
import json, os, re, struct, sys
import numpy as np

SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)
CT = {5126: np.float32, 5123: np.uint16, 5125: np.uint32, 5121: np.uint8}
NC = {'SCALAR': 1, 'VEC3': 3, 'VEC4': 4}

def read_glb(path):
    b = open(path, 'rb').read()
    assert b[:4] == b'glTF', path
    jl = struct.unpack('<I', b[12:16])[0]
    j = json.loads(b[20:20 + jl])
    bin0 = 20 + jl + 8
    def acc(i):
        a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]
        off = bin0 + v.get('byteOffset', 0) + a.get('byteOffset', 0)
        n = NC[a['type']]; dt = CT[a['componentType']]
        arr = np.frombuffer(b, dt, a['count'] * n, off)
        return arr.reshape(-1, n) if n > 1 else arr
    meshes = []
    for node in j['nodes']:
        if 'mesh' not in node: continue
        assert not any(k in node for k in ('rotation', 'scale', 'matrix', 'children')), path
        t = np.array(node.get('translation', [0, 0, 0]), np.float64)
        for p in j['meshes'][node['mesh']]['primitives']:
            at = p['attributes']
            meshes.append(dict(name=node['name'], P=acc(at['POSITION']).astype(np.float64) + t, N=acc(at['NORMAL']).astype(np.float64),
                               C=acc(at['COLOR_0'])[:, :3].astype(np.float64), R=acc(at['_RME']).astype(np.float64), I=acc(p['indices']).astype(np.uint32)))
    return meshes

def merge(ms):
    P, N, C, R, I, base = [], [], [], [], [], 0
    for m in ms:
        P.append(m['P']); N.append(m['N']); C.append(m['C']); R.append(m['R']); I.append(m['I'] + base); base += len(m['P'])
    return dict(P=np.concatenate(P), N=np.concatenate(N), C=np.concatenate(C), R=np.concatenate(R), I=np.concatenate(I))

blob = bytearray(); geoms = []
def pad4():
    while len(blob) % 4: blob.append(0)
def put(m, name, box=None):
    """box: (centre, half size) shared by a model and its lower-detail version, so both use one matrix in the game"""
    P, N, C, R, I = m['P'], m['N'], m['C'], m['R'], m['I']
    if box is None: box = qbox([m])
    c, hs = box
    # uniform quantization (one scale for all three axes) keeps normals correct under the game's instance matrices
    q = np.round((P - c) / hs * 32767).clip(-32767, 32767).astype(np.int16)
    nl = np.linalg.norm(N, axis=1, keepdims=True); nl[nl == 0] = 1
    n8 = np.round(N / nl * 127).clip(-127, 127).astype(np.int8)
    c16 = np.round(C.clip(0, 1) * 65535).astype(np.uint16)
    r8 = np.round(R.clip(0, 1) * 255).astype(np.uint8)
    v = len(P); big = v > 65535
    rec = dict(n=name, v=v, i=int(len(I)), c=[round(float(x), 5) for x in c], s=round(float(hs), 6), u32=big)
    pad4(); rec['op'] = len(blob); blob.extend(q.tobytes())
    pad4(); rec['on'] = len(blob); blob.extend(n8.tobytes())
    pad4(); rec['oc'] = len(blob); blob.extend(c16.tobytes())
    pad4(); rec['or'] = len(blob); blob.extend(r8.tobytes())
    pad4(); rec['oi'] = len(blob); blob.extend(I.astype(np.uint32 if big else np.uint16).tobytes())
    err = float(np.abs(q.astype(np.float64) / 32767 * hs + c - P).max())
    geoms.append(rec); return len(geoms) - 1, err

def qbox(ms):
    lo = np.min([m['P'].min(0) for m in ms], 0); hi = np.max([m['P'].max(0) for m in ms], 0)
    # the half size is a power-of-two step above the largest half extent, so it is exact in float32
    return (lo + hi) / 2, float(max((hi - lo).max() / 2, 1e-3)) * 1.0001

# what a model's named section does when the model is smashed: 0 body, 1 top (roof, crown, chimney), 2 wheel, 3 foliage, 4 trunk or
# branch, 5 glass, 6 light decoration (sign, awning, lantern), 7 tower block (setback, tier)
def pkind(cat, name):
    n = name.lower()
    if re.search(r'wheel|axle|tire|tyre', n): return 2
    if cat == 'Vegetation': return 4 if re.search(r'trunk|buttress|stem|bough|branch|fork', n) else 3
    if re.search(r'glaz|glass|window|display', n): return 5
    if re.search(r'sign|identity|marquee|awning|beacon|logo|cup|lantern|flag|sundae|sails|pod ', n): return 6
    if re.search(r'roof|mansard|dormer|gable|crown|coping|cap\b|chimney|spire|dome|penthouse|turret|garden', n): return 1
    if cat == 'Downtown' or re.search(r'tier|setback|skyline|storey|offices|atrium|rotunda', n): return 7
    return 0

def parts_of(a, m):
    """[start, count, box centre xyz, box half size xyz, kind] for each named section (models with two or more)"""
    pr = a.get('partRanges') or []
    if len(pr) < 2: return None
    I, P, out = m['I'], m['P'], []
    assert sum(p['indexCount'] for p in pr) == len(I), a['id']
    for p in pr:
        V = P[np.unique(I[p['startIndex']:p['startIndex'] + p['indexCount']])]; lo, hi = V.min(0), V.max(0)
        out.append([p['startIndex'], p['indexCount']] + [round(float(x), 3) for x in (lo + hi) / 2] + [round(float(x), 3) for x in (hi - lo) / 2] + [pkind(a['category'], p['part'])])
    return out

man = json.load(open(os.path.join(SRC, 'asset-manifest.json')))
A = {a['id']: a for a in man['assets']}
maps = json.load(open(os.path.join(SRC, 'maps.json')))
MODES = {'solo': 'Solo', 'classic': 'Classic', 'royale': 'BattleRoyale'}
ROLE = {'target': 0, 'surface': 1, 'scenery': 2}
layouts, used = {}, []
for key, mid in MODES.items():
    L = json.load(open(os.path.join(SRC, maps[mid]['manifest'])))
    rows = []
    for c in L['chunks']:
        rows += json.load(open(os.path.join(SRC, c['file'])))
    rows.sort(key=lambda r: r['key'])
    layouts[key] = (L, rows)
    for r in rows:
        if r['id'] not in used: used.append(r['id'])
used.sort()
maxerr = 0; kit = {}
for i in used:
    a = A[i]
    near = merge(read_glb(os.path.join(SRC, a['file'])))
    far = merge(read_glb(os.path.join(SRC, a['lod1']['file']))) if a.get('lod1') else None
    box = qbox([near] + ([far] if far else []))
    g, e = put(near, i, box); maxerr = max(maxerr, e)
    l = -1
    if far:
        l, e = put(far, i + '~lod1', box); maxerr = max(maxerr, e)
    c = a.get('collision')
    kit[i] = dict(g=g, l=l, n=a['name'], cat=a['category'], sz=a['size'], db=a['debris'], pal=a.get('palette', []),
                  tri=a['triangles'], dim=a['dimensions'], c=[c['hx'], c['hz'], c['h'], c.get('basis', 'box')] if c else None)
    pr = parts_of(a, near)
    if pr: kit[i]['pr'] = pr
terr = {}
for key, (L, rows) in layouts.items():
    terr[key] = []
    for t in L['terrain']:
        ms = read_glb(os.path.join(SRC, t['file']))
        # the water plane stays its own mesh so the game can give it the water look; the rest of each file is one mesh
        water = [m for m in ms if m['name'] == 'body']; rest = [m for m in ms if m['name'] != 'body']
        for part, nm in ((water, 'water'), (rest, os.path.splitext(os.path.basename(t['file']))[0])):
            if not part: continue
            g, e = put(merge(part), key + ':' + nm); maxerr = max(maxerr, e)
            terr[key].append(dict(g=g, kind=nm))
open(os.path.join(OUT, 'kit.bin'), 'wb').write(bytes(blob))
# kit.bin.gz: the same bytes gzipped (GitHub Pages does not compress every file type); the game unpacks it where the browser can
import gzip
with open(os.path.join(OUT, 'kit.bin.gz'), 'wb') as f:
    f.write(gzip.compress(bytes(blob), compresslevel=9, mtime=0))
json.dump(dict(version=man['version'], src=man['kit'], geoms=geoms, assets=kit, terrain=terr), open(os.path.join(OUT, 'kit.json'), 'w'), separators=(',', ':'))
for key, (L, rows) in layouts.items():
    ids = sorted(set(r['id'] for r in rows)); ix = {k: n for n, k in enumerate(ids)}
    dis = sorted(set(r.get('district', '') for r in rows)); dx = {k: n for n, k in enumerate(dis)}
    flat = []
    for r in rows:
        x, y, z = r['position']
        flat += [ix[r['id']], round(x, 3), round(y, 3), round(z, 3), round(r['yaw'], 5), round(r['scale'], 5), ROLE[r['role']], r['key'], dx[r.get('district', '')]]
    out = dict(name=L['name'], mode=key, layoutVersion=2 if key == 'royale' else 1, waterY=L['waterY'], rules=L['rules'], spawns=L['spawns'],
               shore=[[round(p[0], 2), round(p[1], 2)] for p in L['shorelineXZ']], blocks=L['blocks'], ids=ids, districts=dis, stride=9, rows=flat)
    json.dump(out, open(os.path.join(OUT, key + '.json'), 'w'), separators=(',', ':'))
tv = sum(g['v'] for g in geoms)
print('models', len(used), 'geoms', len(geoms), 'vertices', tv, 'kit.bin', len(blob), 'bytes', 'max position error', round(maxerr, 4))
for k in layouts: print(k, os.path.getsize(os.path.join(OUT, k + '.json')), 'bytes', len(layouts[k][1]), 'rows')
print('models split into sections:', sum(1 for k in kit.values() if 'pr' in k))
# the debris models: their own small pack (the package's groups: wood and vegetation, building and stone, metal and vehicles, glass)
FXN = {1: 'plank', 2: 'branch', 3: 'leafs', 4: 'brick', 5: 'masonry', 6: 'sash', 7: 'tyre', 8: 'panel', 9: 'glass', 10: 'tile', 11: 'bark',
       12: 'chip', 13: 'fence', 14: 'leaf', 15: 'canopy', 16: 'twig', 17: 'plaster', 18: 'cornice', 19: 'fender', 20: 'rotor', 21: 'glass2', 22: 'spring'}
blob = bytearray(); geoms = []; fx = {}
for n, key in FXN.items():
    a = A['hs_fx_%02d' % n]; m = merge(read_glb(os.path.join(SRC, a['file'])))
    g, e = put(m, key); maxerr = max(maxerr, e)
    fx[key] = dict(g=g, id=a['id'], n=a['name'], db=a['debris'], dim=a['dimensions'])
FXO = os.path.join(os.path.dirname(os.path.abspath(OUT)), 'fx'); os.makedirs(FXO, exist_ok=True)
open(os.path.join(FXO, 'debris.bin'), 'wb').write(bytes(blob))
json.dump(dict(version=man['version'], geoms=geoms, fx=fx), open(os.path.join(FXO, 'debris.json'), 'w'), separators=(',', ':'))
print('debris models', len(fx), 'debris.bin', len(blob), 'bytes', 'vertices', sum(g['v'] for g in geoms))
