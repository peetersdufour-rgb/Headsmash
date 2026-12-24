"""Compares the unpacked Candy Kingdom pack (see candycheck.js) with the delivered files, model by model: the number of triangles, the surface
(its area and direction), where it lies, and how much of it has each paint. Of the grand towers the pack holds only the lighter model, with
neighbouring paints merged, so their paint may differ a little more. Run with -I: the packages are data from outside."""
import json, math, os, struct, sys
import numpy as np
SRC, *ADDS, RAW = sys.argv[1:]; OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'candy')
CT = {5126: np.float32, 5123: np.uint16, 5125: np.uint32, 5121: np.uint8}; NC = {'SCALAR': 1, 'VEC3': 3, 'VEC4': 4}
def glb(path):
    b = open(path, 'rb').read(); jl = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + jl]); o = 28 + jl
    def acc(i):
        a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; n = NC[a['type']]
        return np.frombuffer(b, CT[a['componentType']], a['count'] * n, o + v.get('byteOffset', 0) + a.get('byteOffset', 0)).reshape(-1, n)
    for nd in j['nodes']:
        if 'mesh' not in nd: continue
        t = np.array(nd.get('translation', [0, 0, 0]), float)
        for p in j['meshes'][nd['mesh']]['primitives']:
            at = p['attributes']; yield nd.get('name', ''), acc(at['POSITION']).astype(float) + t, acc(at['NORMAL']).astype(float), np.concatenate([acc(at['COLOR_0'])[:, :3].astype(float), acc(at['_RME']).astype(float)], 1), acc(p['indices']).ravel().astype(np.int64)
def sums(P, N, K, I):
    t = P[I].reshape(-1, 3, 3); c = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]) / 2; a = np.linalg.norm(c, axis=1); n = N[I].reshape(-1, 3, 3).sum(1)
    n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
    return dict(tri=len(t), area=a.sum(), vec=np.abs(c).sum(0), mid=(t.mean(1) * a[:, None]).sum(0) / a.sum(), nrm=(n * a[:, None]).sum(0) / a.sum(), out=((n * c).sum(1) > 0).mean(), pay=(K[I].reshape(-1, 3, 6).mean(1) * a[:, None]).sum(0) / a.sum())
kit = json.load(open(os.path.join(OUT, 'kit.json'))); raw = open(os.path.join(RAW, 'kit.raw'), 'rb').read(); M = np.array(kit['mats'])
off = []; o = 0
for v, i, *_ in kit['geoms']: off.append(o); o += v * 12 + ((i * 2 + 3) & ~3)
assert o == len(raw), (o, len(raw))
def mine(g):
    v, i, cx, cy, cz, s = kit['geoms'][g]; o = off[g]; Q = np.frombuffer(raw, np.int16, v * 4, o).reshape(-1, 4); N = np.frombuffer(raw, np.int8, v * 4, o + v * 8).reshape(-1, 4)[:, :3] / 127; I = np.frombuffer(raw, np.uint16, i, o + v * 12).astype(np.int64)
    return Q[:, :3] / 32767 * s + [cx, cy, cz], N, M[Q[:, 3]], I
A = {a['id']: (SRC, a) for a in json.load(open(os.path.join(SRC, 'asset-manifest.json')))['assets']}
for d in ADDS:
    f = next(f for f in ('tower-manifest.json', 'grand-towers.json') if os.path.exists(os.path.join(d, f)))
    for a in json.load(open(os.path.join(d, f)))['assets']: A[a['id']] = (os.path.join(d, a['root']) if a.get('root') and os.path.isdir(os.path.join(d, a['root'])) else d, a)
bad = 0; worst = dict(area=0, mid=0, nrm=0, pay=0); n = 0
for i, e in kit['assets'].items():
    root, a = A[i]; c = a.get('collision'); sh = np.array([c['centerXZ'][0], 0, c['centerXZ'][1]]) if c else np.zeros(3); big = 'grand' in i; low = (a.get('lod1') or {}).get('file')
    for g, f in ((e['g'], low if big else a['file']), (e['l'], low)):
        if g < 0: continue
        p = os.path.join(root, f)
        if not os.path.exists(p): p = next(q for q in (os.path.join(d, f) for d in ADDS) if os.path.exists(q))
        P, N, K, I = [], [], [], []; b = 0
        for _, q, nn, k, ix in glb(p): P.append(q - sh); N.append(nn); K.append(k); I.append(ix + b); b += len(q)
        s, t = sums(np.concatenate(P), np.concatenate(N), np.concatenate(K), np.concatenate(I)), sums(*mine(g)); n += 1
        d = dict(area=abs(s['area'] - t['area']) / s['area'], mid=np.abs(s['mid'] - t['mid']).max(), nrm=np.abs(s['nrm'] - t['nrm']).max(), pay=np.abs(s['pay'] - t['pay']).max())
        for k in d: worst[k] = max(worst[k], d[k])
        if s['tri'] != t['tri'] or d['area'] > .01 or d['mid'] > .02 or d['nrm'] > .02 or d['pay'] > (.03 if big else .01) or t['out'] < s['out'] - .01: bad += 1; print('DIFFERENT', i, f, s['tri'], t['tri'], {k: round(float(v), 4) for k, v in d.items()}, round(s['out'], 3), round(t['out'], 3))
print(n, 'models compared,', bad, 'different; largest difference: surface %.3f %%, place %.4f m, direction %.4f, paint %.4f' % (worst['area'] * 100, worst['mid'], worst['nrm'], worst['pay']))
sys.exit(1 if bad else 0)
