#!/usr/bin/env python3
"""Pack the "Toybox Town" delivery (214 toys, 23 loose pieces, 7 pieces of bedroom) and build its three maps.

usage: python3 tools/toy_pack.py <unzipped package dir> <out dir, e.g. assets/toybox> <a rounded font, for the letters in the floor> [solo classic royale: only these maps]

Needs numpy, scipy, shapely, mapbox_earcut and fonttools. Writes the same files as tools/candy_pack.py (see there for the format): kit, solo, classic,
royale and fx. The package has models but no maps: SPEC below is the design of each one (a drawing of the floor tiles, one letter a district; the
paths; the tracks; where towers stand together; the starts), tools/toy_floor.py draws the floor and `Build` puts the toys on it, the biggest first.
Always the same result for the same input.

Changed on the way: the robot "Rally mech" and the "Twist cube" get colours of their own. Models with a part that turns (spin) are also written
without that part and with the part alone, so the game can turn it.
"""
import gzip, json, math, os, random, struct, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scipy import ndimage
from shapely.geometry import Point, box
import toy_floor as fl

SRC, OUT, FONT = sys.argv[1:4]
ONLY = sys.argv[4:]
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

man = json.load(open(os.path.join(SRC, 'asset-manifest.json'))); guide = json.load(open(os.path.join(SRC, 'object-guide.json')))
A = {a['id']: a for a in man['assets']}; N = {i: a['name'] for i, a in A.items()}; short = lambda s: ['tt_' + x for x in s.split()]
BED = set(guide['bedroomItems']); RACE = set(guide['racetrackOnly']); FAM = guide['family']; DULL = set(guide['optionalStacks']); BASE = guide['optionalColorwaysOf']
TRAIN = guide['trainInOrder']; WALK = guide['walkers']
MIRROR = {'Rally mech': {'#f33042': '#0bbfa7', '#1966da': '#fc7220', '#334571': '#8361e7', '#123e80': '#bc4827'},
          'Twist cube': {'#292747': '#fff1cf', '#fffaef': '#ef437d', '#1966da': '#8361e7', '#ff5147': '#3bbde1'}}

# ================================================================ the maps
# the drawing: a letter is a floor tile of 48 units and its district, a small letter the same with the wooden floor showing. x to the right, z down (south, to the camera)
DIS = dict(D='Brick Downtown', C='Crayon Quarter', B='Book Heights', R='Railway Yard', P='Plush Park', T='Racetrack Strip', H='Dollhouse Lane', W='Robot Works', G='Game Board Square')
ring = lambda r, n=16, z=1, w=0, k=0: [(r * (1 + w * math.sin(k * i / n * math.tau)) * math.cos(i / n * math.tau), z * r * (1 + w * math.sin(k * i / n * math.tau)) * math.sin(i / n * math.tau)) for i in range(n)]
SPEC = dict(
 solo=dict(name='The Big Playroom', seed=11,
  tiles=['.....BBBCC.....',
         '.BBBBBBCCCCWWW.',
         '.BBbBBBCCcCWWWW',
         'BBBBBDDDDDWWWWW',
         'PPpPPDDDDDWWwWW',
         'PPPPPDDDDDTTTTT',
         'PPPPPDDDDDTTTTT',
         'RRrRRDDDDDTTTTT',
         '.RRRRHHhGGTTTT.',
         '.RRRRHHHGGGgTT.',
         '....RRHHGGGG...'],
  paths=[dict(t='board', p=[(0, -262), (0, -130), (0, 0), (0, 130), (0, 262)]),
         dict(t='rainbow', p=[(-358, 28), (-290, 6), (-215, -18), (-140, -34), (-70, -14), (0, 0), (70, 14), (140, 6), (210, -34), (285, -40), (358, -18)]),
         dict(t='piano', c=1, p=[(x * 1.02, z) for x, z in ring(92, 14, .92, .05, 3)]),
         dict(t='puzzle', p=[(-300, -190), (-235, -140), (-170, -98), (-120, -70), (-72, -52)]),
         dict(t='ribbon', p=[(64, -62), (105, -100), (160, -132), (225, -160), (300, -168)]),
         dict(t='ribbon', cols=('#3fb7ac', '#8fe3d4', '#fff4ec'), p=[(-250, 178), (-200, 150), (-150, 112), (-105, 82), (-68, 60)]),
         dict(t='puzzle', p=[(60, 66), (92, 104), (112, 150), (120, 205), (128, 250)]),
         dict(t='rainbow', p=[(-60, 225), (-120, 205), (-175, 212), (-235, 196), (-290, 160), (-322, 110), (-330, 60), (-325, 10)]),
         dict(t='board', p=[(-325, -40), (-318, -95), (-290, -150), (-240, -192), (-180, -212), (-120, -206), (-60, -222), (0, -212), (60, -218), (120, -196), (180, -206), (250, -200)])],
  race=[[(150, 62), (165, 18), (225, 2), (290, 8), (326, 48), (318, 96), (270, 104), (240, 78), (205, 92), (190, 132), (160, 122)]],
  train=[(-262, 128), (-215, 122), (-172, 158), (-122, 158), (-60, 128), (10, 116), (70, 128), (118, 84), (124, 20), (128, -60), (92, -112), (28, -124), (-60, -118), (-126, -112), (-182, -74), (-214, 12), (-262, 52)],
  rugs=[(0, 0, 14, 0), (-250, -76, 17, 3), (-170, 45, 12, 1), (196, -132, 13, 2), (-20, 176, 14, 1), (262, 52, 13, 4), (-245, 225, 12, 4), (120, -240, 11, 0), (-150, -160, 12, 2), (298, -92, 13, 1), (66, 186, 12, 3)],
  papers=70, towers=[((0, 0), 100, 14), ((-110, -150), 52, 5), ((195, -80), 52, 5), ((-220, 55), 52, 5), ((65, 185), 50, 5)], starts=[(-200, 150, 2.4)],
  counts=[1980, 2860, 2060, 330, 340, 500, 72, 72, 66, 26, 8]),
 classic=dict(name='Marble Run', seed=12,
  tiles=['..RRRDDDWWW',
         'RRRrRDDDWWWW',
         'RRRRDDDDWWwW',
         'HHHDDDDDGGGG',
         'HHhHHDDGGgGG',
         '.HHHHDDGGGG.'],
  paths=[dict(t='rainbow', p=[(-282, 12), (-215, 24), (-150, 8), (-80, -8), (0, 0), (80, 10), (150, -8), (215, 8), (282, -10)]),
         dict(t='board', p=[(0, -142), (0, -60), (0, 0), (0, 60), (0, 142)]),
         dict(t='piano', c=1, p=[(x, z) for x, z in ring(74, 14, .98, .04, 3)]),
         dict(t='puzzle', p=[(-255, 112), (-200, 84), (-150, 90), (-96, 78), (-56, 50)]),
         dict(t='ribbon', p=[(56, -52), (100, -84), (150, -74), (205, -88), (258, -60)]),
         dict(t='ribbon', cols=('#3fb7ac', '#8fe3d4', '#fff4ec'), p=[(-250, -62), (-205, -86), (-150, -76), (-100, -96), (-58, -48)]),
         dict(t='board', p=[(54, 54), (100, 82), (155, 74), (205, 92), (256, 70)])],
  race=[[(132, 44), (190, 30), (232, 34), (252, 56), (226, 72), (178, 58), (140, 64)]],
  train=[(-250, -36), (-216, -58), (-170, -44), (-120, -58), (-84, -88), (-30, -100), (30, -100), (88, -62), (98, -4), (96, 58), (40, 96), (-30, 100), (-90, 100), (-128, 56), (-180, 46), (-236, 40), (-262, 2)],
  rugs=[(0, 0, 13, 0), (-178, 118, 12, 1), (150, -112, 12, 3), (-205, -118, 11, 4), (190, 118, 12, 2)],
  papers=30, towers=[((0, 0), 80, 9), ((-120, -30), 42, 3), ((150, 20), 42, 3)],
  starts=[(-250, -96), (-172, -110), (-100, -118), (-40, -124), (46, -122), (112, -116), (196, -112), (252, -84), (-262, 66), (-226, 118), (-140, 122), (-66, 122), (44, 122), (112, 118), (176, 98), (254, 96)],
  counts=[1100, 1450, 950, 120, 115, 190, 28, 28, 26, 11, 4]),
 royale=dict(name='Spinning Top', seed=13, tiles=None,
  paths=[dict(t='board', c=1, p=ring(56, 20)), dict(t='rainbow', c=1, p=ring(149, 32))]
        + [dict(t=('ribbon', 'puzzle', 'piano', 'puzzle')[i % 4], **(dict(cols=('#3fb7ac', '#8fe3d4', '#fff4ec')) if i == 4 else {}), p=[(r * math.cos(a + w), r * math.sin(a + w)) for r, w in ((11, .5), (34, .22), (56, 0), (84, -.1), (116, 0), (149, .06), (184, 0), (222, -.05))]) for i in range(8) for a in [i * math.tau / 8 + math.pi / 8]],
  race=[], train=ring(112, 24), rugs=[(0, 0, 13, 0)] + [(188 * math.cos(a), 188 * math.sin(a), 11, i % 5) for i in range(8) for a in [i * math.tau / 8]],
  papers=26, towers=[((82 * math.cos(i * math.tau / 8), 82 * math.sin(i * math.tau / 8)), 23, 2 if i % 2 else 1) for i in range(8)],
  starts=[(149 * math.cos((i + .5) * math.tau / 16), 149 * math.sin((i + .5) * math.tau / 16)) for i in range(16)],
  counts=[1450, 1700, 1400, 192, 168, 240, 32, 32, 24, 8, 4]))
def disc():
    """Battle Royale: a round mat, the middle and eight slices"""
    n = 11; out = []
    for j in range(n):
        s = ''
        for i in range(n):
            x, z = (i - 5) * 48, (j - 5) * 48; r = math.hypot(x, z); k = int(((math.atan2(z, x) + math.pi / 8) % math.tau) / (math.pi / 4))
            s += '.' if r > 238 else 'D' if r < 60 else ('TGHRPBCW'[k].lower() if (i, j) in ((2, 2), (8, 2), (2, 8), (8, 8)) else 'TGHRPBCW'[k])
        out.append(s)
    return out
SPEC['royale']['tiles'] = disc()

ST = .5   # the grid of the ground that is still free: half a unit
class Build:
    def __init__(B, key, S, T, lines, race, train):
        B.key, B.S, B.T, B.lines, B.race, B.train = key, S, T, lines, race, train; B.rr = random.Random(S['seed'] * 1000 + 7); B.rows = []; B.hx = T.nx * 24 + 6; B.hz = T.nz * 24 + 6
        w, h = int(2 * B.hx / ST), int(2 * B.hz / ST); B.w, B.h = w, h
        X = (np.arange(w) + .5) * ST - B.hx; Z = (np.arange(h) + .5) * ST - B.hz; land = np.zeros((h, w), bool)
        ti = np.floor((X - T.x0) / 48).astype(int); tj = np.floor((Z - T.z0) / 48).astype(int); C = np.zeros((T.nz + 2, T.nx + 2), bool)
        for i, j in T.cell: C[j + 1, i + 1] = True
        land = C[np.clip(tj + 1, 0, T.nz + 1)][:, np.clip(ti + 1, 0, T.nx + 1)]; B.edge = ndimage.distance_transform_edt(land) * ST   # how far from the edge of the mat
        def near(L, r):
            m = np.ones((h, w), bool)
            for l in L:
                for s in np.arange(0, l.L, .5): x, z, *_ = l.at(s); m[min(h - 1, max(0, int((z + B.hz) / ST))), min(w - 1, max(0, int((x + B.hx) / ST)))] = False
            return ndimage.distance_transform_edt(m) * ST - r
        B.path = near(lines, 5.5); B.rail = near([train], 3.4); B.lane = near(race, 7.2) if race else np.full((h, w), 99.)
        B.way = np.minimum(np.minimum(B.path, B.rail), B.lane); B.free = (B.edge > 3.2) & (B.rail > 0); B.solid = np.zeros((h, w), bool)
        B.X, B.Z = X, Z
        for x, z, *_ in S['starts']: B.disc(x, z, 8, B.free)
        B.big = []; B.n = [0] * 12; B.uses = {}; B.open = np.where(land, np.where(B.way <= 0, 1., .35), 0.)
        B.plaza = [(x, z, r) for x, z, r, *_ in S['rugs']]
        # the pools: per tier what may stand anywhere, and what each district likes
        B.pool = {t: [i for i, a in A.items() if a.get('tier') == t and i not in BED and i not in RACE and i not in DULL and i not in TRAIN] for t in range(1, 12)}
        B.like = {d: {t: [i for i in L if A[i]['tier'] == t and i not in RACE and i not in TRAIN[:1]] for t in range(1, 6)} for d, L in guide['preferences'].items()}
    def disc(B, x, z, r, M):
        i0, i1, j0, j1 = [int(v / ST) for v in (z - r + B.hz, z + r + B.hz + 1, x - r + B.hx, x + r + B.hx + 1)]; w = np.s_[max(0, i0):i1, max(0, j0):j1]; M[w] &= (np.hypot(B.X[w[1]][None] - x, B.Z[w[0]][:, None] - z) > r)
    def cell(B, x, z): return min(B.h - 1, max(0, int((z + B.hz) / ST))), min(B.w - 1, max(0, int((x + B.hx) / ST)))
    def district(B, x, z): return DIS[(B.T.at(x, z) or 'D').upper()]
    def foot(B, x, z, a, b, yaw):
        """the cells under a turned box"""
        c, s = math.cos(yaw), math.sin(yaw); e, f = abs(a * c) + abs(b * s), abs(a * s) + abs(b * c); i0, i1, j0, j1 = int((z - f + B.hz) / ST), int((z + f + B.hz) / ST) + 1, int((x - e + B.hx) / ST), int((x + e + B.hx) / ST) + 1
        if i0 < 0 or j0 < 0 or i1 > B.h or j1 > B.w: return None
        dx, dz = B.X[j0:j1][None] - x, B.Z[i0:i1][:, None] - z; return np.s_[i0:i1, j0:j1], (np.abs(dx * c - dz * s) <= a + .3) & (np.abs(dx * s + dz * c) <= b + .3)
    def fits(B, i, x, z, yaw, k=1, gap=.35, way=None):
        c = A[i]['collision']; q = B.foot(x, z, c['hx'] * k + gap, c['hz'] * k + gap, yaw)
        if q is None: return False
        w, m = q
        return bool(B.free[w][m].all()) and (way is None or bool((B.way[w][m] >= way).all()))
    def put(B, i, x, z, yaw=0., k=1., gap=.1):
        c = A[i]['collision']; w, m = B.foot(x, z, c['hx'] * k + gap, c['hz'] * k + gap, yaw); B.free[w] &= ~m; t = A[i]['tier']; B.n[t] += 1; B.uses[i] = B.uses.get(i, 0) + 1
        if t >= 6: B.big.append((x, z, i, max(c['hx'], c['hz']) * k)); B.solid[w] |= m
        B.rows.append(dict(id=i, x=round(float(x), 2), z=round(float(z), 2), yaw=round(float(math.atan2(math.sin(yaw), math.cos(yaw))), 4), k=round(k, 3), d=B.district(x, z)))
    def want(B, t): return B.S['counts'][t - 1] - B.n[t]
    def choose(B, L, x, z, near=40, fam=0):
        """the model used least, not one that stands close by, and (fam) no neighbour of the same family"""
        close = {i for a, b, i, _ in B.big if math.hypot(a - x, b - z) < near}; kin = {FAM.get(i) for a, b, i, _ in B.big if A[i]['tier'] >= 8 and math.hypot(a - x, b - z) < fam}
        return sorted(L, key=lambda i: (2 * (i in close) + (FAM.get(i) in kin and fam > 0), B.uses.get(i, 0) + B.rr.random() * .9, i))
    # ---- the big ones: around the middle of their group, where they hide the least of the paths behind them (the camera looks north and down)
    def lot(B, at, R, i, k, gap, way=1.4, tall=None):
        c = A[i]['collision']; e, f = c['hx'] * k, c['hz'] * k; half = max(e, f) + gap; h = (tall or A[i]['dimensions'][1]) * k
        ok = B.free & (B.way > way) & (B.edge > 9); need = ndimage.uniform_filter(ok.astype(np.float32), (2 * int((f + gap) / ST) + 1, 2 * int((e + gap) / ST) + 1), mode='constant') > .9999
        d = np.hypot(B.X[None] - at[0], B.Z[:, None] - at[1]); need &= d <= R; need[1::2] = False; need[:, 1::2] = False; I = np.argwhere(need)
        if not len(I): return None
        n = int(min(95, max(0, (h - 10) / 1.03)) / ST); q = int(e / ST); Q = np.zeros((B.h + 1, B.w + 1)); Q[1:, 1:] = B.open.cumsum(0).cumsum(1)
        i0, i1, j0, j1 = np.clip(I[:, 0] - n, 0, B.h), I[:, 0], np.clip(I[:, 1] - q, 0, B.w), np.clip(I[:, 1] + q, 0, B.w); hid = (Q[i1, j1] - Q[i0, j1] - Q[i1, j0] + Q[i0, j0]) * ST * ST
        wall = np.zeros(len(I))   # no wall of towers from east to west
        for x, z, o, r in B.big:
            if A[o]['tier'] < 9: continue
            dx, dz = np.abs(B.X[I[:, 1]] - x), np.abs(B.Z[I[:, 0]] - z); wall += 16 * ((dz < 14) & (dx < r + e + 14))
        cost = d[need] * .8 + hid * .06 + wall; b = I[cost.argmin()]; x, z = float(B.X[b[1]]), float(B.Z[b[0]]); B.open[max(0, b[0] - n):b[0], max(0, b[1] - q):b[1] + q] = 0
        return x, z
    def towers(B):
        S, rr = B.S, B.rr; G = S['towers']; t11, t10 = S['counts'][10], S['counts'][9]; order = []
        for g, (at, R, n) in enumerate(G): order += [(m / n, g) for m in range(n)]
        order.sort(); left = {11: t11, 10: t10}; br = B.key == 'royale'; seq = []
        # the tallest are shared out first, one to every group, the rest to the middle
        for m, (q, g) in enumerate(order): seq.append((g, 11 if left[11] > 0 and (br and G[g][2] == 2 and q == 0 or not br and (q == 0 or g == 0)) else 10)); left[seq[-1][1]] -= 1
        done = {g: 0 for g in range(len(G))}
        for t in (11, 10):
            for g, u in seq:
                if u != t: continue
                at, R, n = G[g]; ok = False
                for i in B.choose(B.pool[t] + ([j for j in BED if A[j]['tier'] == t and not br] if done[g] == 2 else []), *at, near=R * 1.5, fam=0 if t == 11 else 26)[:6]:
                    p = B.lot(at, R + 16, i, 1., 2.3)
                    if p: B.put(i, *p, rr.uniform(-.22, .22)); done[g] += 1; ok = True; break
                if not ok: print('   no room for a tower of tier', t, 'in group', g)
        for t, share in ((9, .72), (8, .6)):
            tot = B.want(t); inside = round(tot * share); W = [n for _, _, n in G]
            for m in range(tot):
                if m < inside: g = m % len(G) if br else rr.choices(range(len(G)), W)[0]; at, R, n = G[g]; R += 12; F = 24
                else:   # the others stand alone, as the sight of their part of the map
                    for _ in range(60):
                        c = rr.choice(sorted(B.T.cell)); at = B.T.center(*c); R = 26
                        if min([math.hypot(at[0] - x, at[1] - z) for x, z, i, _ in B.big if A[i]['tier'] >= 8] or [99]) > 34: break
                    F = 30
                L = B.pool[t] + [j for j in BED if A[j]['tier'] == t and B.uses.get(j, 0) < (3 if B.key == 'solo' else 1) and rr.random() < .3]
                for i in B.choose(L, *at, near=44, fam=F)[:7]:
                    p = B.lot(at, R, i, 1., 1.5 if t == 9 else 1.2, tall=A[i]['dimensions'][1] + (8 if m >= inside else 0))
                    if p: B.put(i, *p, rr.uniform(-.3, .3) if A[i]['dimensions'][1] > 6 else rr.uniform(0, math.tau)); break
    # ---- houses and shops in rows along the paths, their fronts to the path (never their backs to the camera)
    def rows6(B):
        rr = B.rr; spots = []; B.fill(7, 900, .7)
        for n, l in enumerate(B.lines):
            for s in np.arange(4, l.L - 4, 2.):
                for sd in (-1, 1): spots.append((n, s, sd))
        rr.shuffle(spots); street = [p for p in spots]
        # stretches along a path belong together: walk along each side, with a gap now and then
        L = []
        for n, l in enumerate(B.lines):
            for sd in (-1, 1):
                s = rr.uniform(2, 14)
                while s < l.L - 6: L.append((n, s, sd)); s += rr.choice([10.5, 11, 12, 12.5, 19])
        rr.shuffle(L)
        for depth in (0, 1, 2):
            for n, s, sd in L:
                if B.want(6) <= 0: return
                l = B.lines[n]; x, z, tx, tz = l.at(s); nx, nz = -tz * sd, tx * sd; x0, z0 = x, z
                for i in B.choose(B.pool[6] + (B.pool[7] if rr.random() < .22 and B.want(7) > 0 else []), x + nx * 10, z + nz * 10, near=42)[:9]:
                    c = A[i]['collision']; face = math.atan2(-nx, -nz); yaw = face if abs(face) < 1.9 else (math.pi / 2 if face > 0 else -math.pi / 2) if abs(face) < 2.6 else rr.uniform(-.25, .25)
                    q = abs(math.cos(yaw - face)); off = 5.5 + 1.5 + (c['hz'] if q > .7 else c['hx']) + depth * 10.8 + rr.uniform(0, .8); X, Z = x + nx * off, z + nz * off
                    if B.fits(i, X, Z, yaw, gap=.9, way=.8): B.put(i, X, Z, yaw); break
        B.fill(6, 700, .9); B.fill(7, 900, .6)
    def fill(B, t, tries, gap, pool=None):
        """what is left of a tier goes to the emptiest places"""
        rr = B.rr
        for r in range(6):
            if B.want(t) <= 0: return
            E = ndimage.distance_transform_edt(B.free & (B.way > .6)) * ST; I = np.argwhere(E > max(1.2, min(A[i]['collision']['hx'] for i in (pool or B.pool[t])) + gap)); rng = np.random.default_rng(rr.randrange(1 << 30))
            if not len(I): break
            w = E[I[:, 0], I[:, 1]] ** 2; I = I[rng.choice(len(I), min(tries, len(I)), replace=False, p=w / w.sum())]
            for a, b in I:
                if B.want(t) <= 0: return
                x, z = float(B.X[b]), float(B.Z[a])
                for i in B.choose(pool or B.pool[t], x, z, near=40 if t > 5 else 0)[:4]:
                    yaw = rr.uniform(-.9, .9)
                    if B.fits(i, x, z, yaw, gap=gap, way=.5): B.put(i, x, z, yaw); break
    def small(B, d, t):
        """a small toy of this size for this district"""
        L = B.like[d][t]; return B.rr.choice(L) if L and B.rr.random() < .62 else min(B.rr.sample(B.pool[t], min(4, len(B.pool[t]))), key=lambda i: B.uses.get(i, 0))
    def tryput(B, i, x, z, yaw, gap=.25, way=None):
        if B.want(A[i]['tier']) > 0 and B.fits(i, x, z, yaw, gap=gap, way=way): B.put(i, x, z, yaw); return True
        return False
    def cars(B):
        rr = B.rr; C4 = [i for i in sorted(RACE) if A[i]['tier'] == 4]; C5 = [i for i in sorted(RACE) if A[i]['tier'] == 5]; C2 = [i for i in RACE if A[i]['tier'] == 2]; n = 0
        for l in B.race:
            s = 14; m = 0
            while s < l.L - 6:
                sd = 1 if m % 2 else -1; x, z, tx, tz = l.at(s, 2.9 * sd); i = rr.choice(C5) if m % 6 == 5 else rr.choice(C2) if m % 6 == 2 else C4[m % len(C4)]; m += 1
                if B.fits(i, x, z, math.atan2(tx, tz), gap=.1): B.put(i, x, z, math.atan2(tx, tz)); n += 1
                s += rr.uniform(6.5, 10)
            s = 5
            while s < l.L:   # and parked beside it, noses to the track
                sd = rr.choice((-1, 1)); x, z, tx, tz = l.at(s, sd * 11.2); i = rr.choice(C4 + C4 + C5); yaw = math.atan2(tz * sd, -tx * sd)
                if B.fits(i, x, z, yaw, gap=.4): B.put(i, x, z, yaw); n += 1
                s += rr.uniform(4.6, 9)
        return n
    def scenes(B):
        """little scenes, as a child leaves them: a big toy with friends around it, rows, rings, dominoes, trails"""
        rr = B.rr; T = B.T; S = B.S
        # around every start: enough of the smallest within a few steps
        for x, z, *_ in S['starts']:
            for t, n, R in ((1, 18, 17), (2, 26, 24), (3, 6, 26)):
                k = 0
                for _ in range(900):
                    if k >= n: break
                    a, r = rr.uniform(0, math.tau), 8.6 + (R - 8.6) * math.sqrt(rr.random()); u, v = x + r * math.cos(a), z + r * math.sin(a); k += B.tryput(B.small(B.district(u, v), t), u, v, rr.uniform(-1, 1), .2)
        # bedroom things that are not towers: a few, far apart
        for i in sorted(BED):
            if A[i]['tier'] == 7:
                for _ in range(80):
                    j = rr.choice(sorted(T.cell)); x, z = T.center(*j); x += rr.uniform(-16, 16); z += rr.uniform(-16, 16)
                    if B.uses.get(i, 0) >= (5 if B.key == 'solo' else 2): break
                    if min([math.hypot(x - r['x'], z - r['z']) for r in B.rows if r['id'] == i] or [999]) > 120 and B.fits(i, x, z, a := rr.uniform(0, 6), gap=.6, way=.4): B.put(i, x, z, a)
        E = lambda: ndimage.distance_transform_edt(B.free & (B.way > .4)) * ST
        # friends around the houses and the big toys
        for x, z, i, r in list(B.big):
            if rr.random() < .8:
                d = B.district(x, z); c = A[i]['collision']
                for sd in (-1, 1):
                    if rr.random() < .75: B.tryput(B.small(d, 3 if rr.random() < .6 else 2), x + sd * (c['hx'] + 2.2 + rr.random()), z + c['hz'] + rr.uniform(-1, 2), rr.uniform(-.4, .4))
                if A[i]['tier'] >= 8:
                    n = round(r * 1.3); q = rr.choice([2, 2, 3])
                    for m in range(n): a = m / n * math.tau; B.tryput(B.small(d, q), x + (c['hx'] + 3) * math.cos(a) * 1.12, z + (c['hz'] + 3) * math.sin(a) * 1.12, math.pi / 2 - a if abs(math.pi / 2 - a) < 2 else 0)
        for r in range(4):
            e = E(); I = np.argwhere(e > 5.2); rng = np.random.default_rng(S['seed'] * 77 + r); I = I[rng.permutation(len(I))[:1500]]
            for a, b in I:
                x, z = float(B.X[b]), float(B.Z[a])
                if not B.free[a, b]: continue
                d = B.district(x, z); q = rr.random()
                if q < .55:   # a big toy in the middle, others around it
                    t = 5 if B.want(5) * 1.0 > B.want(4) * rr.random() * 2 else 4
                    if B.want(t) <= 0: t = 9 - t
                    i = B.small(d, t)
                    if not B.tryput(i, x, z, rr.uniform(-.8, .8), .6, .5): continue
                    n = rr.choice([5, 6, 7]); t = rr.choice([2, 2, 3]); j = B.small(d, t); rad = max(A[i]['collision']['hx'], A[i]['collision']['hz']) + A[j]['collision']['hx'] + 1.3
                    for m in range(n): g = m / n * math.tau + .3; B.tryput(j if m % 2 else B.small(d, t), x + rad * math.cos(g), z + rad * math.sin(g), math.pi / 2 - g + math.pi, .15)
                elif q < .72:   # dominoes in a bow
                    a0, R = rr.uniform(0, math.tau), rr.uniform(7, 16); cx, cz = x - R * math.cos(a0), z - R * math.sin(a0)
                    for m in range(rr.randint(7, 13)): g = a0 + m * 1.35 / R; B.tryput('tt_chalk_02', cx + R * math.cos(g), cz + R * math.sin(g), -g + math.pi / 2, .02)
                elif q < .86:   # a row
                    t = rr.choice([2, 2, 3]); g = rr.choice([0, 0, .5, -.5, 1.57]); j = B.small(d, t); w = A[j]['collision']['hx'] * 2 + .8
                    for m in range(rr.randint(4, 6)): B.tryput(j if t == 2 else B.small(d, t), x + m * w * math.cos(g), z + m * w * math.sin(g), 0, .1)
                else:   # a heap of little ones
                    for m in range(rr.randint(6, 9)): g, u = rr.uniform(0, math.tau), rr.uniform(0, 3.6); B.tryput(B.small(d, 1 if rr.random() < .6 else 2), x + u * math.cos(g), z + u * math.sin(g), rr.uniform(-1, 1), .12)
        # along the edges of the paths, and trails of the smallest on them
        for l in B.lines:
            s = 3.
            while s < l.L - 2:
                for sd in (-1, 1):
                    if rr.random() < .62: t = rr.choice([2, 2, 2, 3]); x, z, tx, tz = l.at(s, sd * (6.9 if t == 2 else 7.6)); B.tryput(B.small(B.district(x, z), t), x, z, rr.uniform(-.5, .5), .2)
                s += rr.uniform(3.2, 5.2)
            s = rr.uniform(5, 20)
            while s < l.L - 12:
                off, w, n = rr.uniform(-2.6, 2.6), rr.uniform(-.08, .08), rr.randint(4, 8); i = B.small(B.district(*l.at(s)[:2]), 1)
                for m in range(n): x, z, *_ = l.at(s + m * 1.9, off + m * w); B.tryput(i, x, z, 0, .3)
                s += n * 1.9 + rr.uniform(9, 24)
        # what is left goes where there is most room
        for t, gap in ((5, .5), (4, .45), (3, .4), (2, .3), (1, .25)):
            for _ in range(14):
                if B.want(t) <= 0: break
                e = ndimage.distance_transform_edt(B.free & ((B.path > .3) if t > 2 else True) & (B.lane > 0)) * ST; I = np.argwhere(e > min(A[i]['collision']['hx'] for i in B.pool[t]) + gap); w = e[I[:, 0], I[:, 1]] ** 1.6
                if not len(I): break
                rng = np.random.default_rng(rr.randrange(1 << 30)); I = I[rng.choice(len(I), min(len(I), max(300, B.want(t) * 2)), replace=False, p=w / w.sum())]
                for a, b in I: x, z = float(B.X[b]), float(B.Z[a]); B.tryput(B.small(B.district(x, z), t), x, z, rr.uniform(-.8, .8), gap)
    def loops(B):
        """where the wind-up toys walk: small rounds in open places"""
        rr = B.rr; out = []; far = lambda x, z: min([math.hypot(x - a, z - b) for a, b, _ in out] + [math.hypot(x - q[0], z - q[1]) for q in B.S['starts']] or [999])
        r = 4.6
        for _ in range(4000):
            if len(out) >= 8: break
            x, z = rr.uniform(-B.hx, B.hx), rr.uniform(-B.hz, B.hz); a, b = B.cell(x, z); n = int((r + 2.6) / ST)
            if far(x, z) < 46 or a < n or b < n or not B.free[a - n:a + n, b - n:b + n].all() or B.way[a, b] < r + 2.6: continue
            out.append((x, z, r)); B.disc(x, z, r + 2.6, B.free)
        return [dict(id=WALK[n % 4], sp=2, p=[[round(x + r * math.cos(g), 2), round(z + r * math.sin(g), 2)] for g in (i * math.tau / 20 for i in range(20))]) for n, (x, z, r) in enumerate(out)]
    def run(B):
        B.towers(); W = B.loops(); B.rows6(); n = B.cars(); B.scenes(); e = ndimage.distance_transform_edt(B.free) * ST
        print('  ', B.key, 'placed', B.n[1:], 'of', B.S['counts'], '| cars', n, '| walkers', len(W), '| models', len(B.uses), '| largest empty circle %.1f' % e.max()); return B.rows, W

# ================================================================ floors
layouts, used = {}, set(TRAIN + WALK); floors = {}
for key, S in SPEC.items():
    if ONLY and key not in ONLY: continue
    T = fl.Tiles(S['tiles']); F = fl.Floor(TABLES['ground']); lines, race, train = fl.lay(F, T, S, FONT, S['seed']); floors[key] = F
    B = Build(key, S, T, lines, race, train); rows, walk = B.run(); layouts[key] = (S, T, lines, race, train, rows, walk); used |= {r['id'] for r in rows}
used = sorted(used)

# ================================================================ models
CAT = dict(Homes=('Residential', 'building'), Shops=('Commercial', 'building'), Towers=('Downtown', 'building'), Landmarks=('Landmarks', 'building'), Vehicles=('Vehicles', 'vehicle'), Props=('Props', 'none'))
def srgb(c): c = c / 65535; c = c * 12.92 if c <= .0031308 else 1.055 * c ** (1 / 2.4) - .055; return round(c * 255)
def maincols(m):
    t = m['P'][m['I']].reshape(-1, 3, 3); ar = np.linalg.norm(np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]), axis=1); k = m['K'][m['I'][::3]]; s = np.bincount(k, ar, len(MAT)); inv = list(MAT)
    return ['#%02x%02x%02x' % tuple(srgb(x) for x in inv[i][:3]) for i in np.argsort(-s)[:3] if s[i] > 0]
hexof = lambda k: '#%02x%02x%02x' % tuple(srgb(x) for x in k[:3])
E = Enc(); geoms = []; kit = {}; maxerr = 0; spun = 0
def geom(m, ce, hs):
    global maxerr
    m = firstuse(m); q = np.round((m['P'] - ce) / hs * 8191).astype(np.int64); maxerr = max(maxerr, float(np.abs(q / 8191 * hs + ce - m['P']).max())); E.add(q, n8of(m['N']), m['K'], m['I'])
    geoms.append([len(m['P']), len(m['I'])] + [r5(x) for x in ce] + [round(hs * 32767 / 8191, 6)]); return len(geoms) - 1
def load(i, f):
    m = merge(read_glb(os.path.join(SRC, f))); sw = MIRROR.get(N[i])
    if sw:   # painted anew with colours the other toys have
        inv = list(MAT); to = np.arange(len(MAT))
        for n in np.unique(m['K']):
            c = sw.get(hexof(inv[n]))
            if c: to[n] = MAT.setdefault(fl.lin(c) + tuple(inv[n][3:]), len(MAT))
        m['K'] = to[m['K']]
    return m
def cube(ms): lo = np.min([m['P'].min(0) for m in ms], 0); hi = np.max([m['P'].max(0) for m in ms], 0); return (lo + hi) / 2, float((hi - lo).max() / 2) * 1.0001
def cutout(m, rs):
    t = np.zeros(len(m['I']), bool)
    for a, n in rs: t[a:a + n] = True
    return dict(m, I=m['I'][~t]), dict(m, I=m['I'][t])
KIND = dict(body=0, top=1, wheel=2, foliage=3, stem=4, glass=5, light=6, tower=7)
for i in used:
    a = A[i]; cat, db = CAT[a['category']]; near = load(i, a['file']); far = load(i, a['lod1']) if a.get('lod1') else None; c = a['collision']; t = a['tier']
    if cat == 'Props' and t >= 6: cat, db = ('Landmarks' if t >= 9 else 'Commercial'), 'building'
    ce, hs = cube([near] + ([far] if far else [])); ids = [geom(m, ce, hs) for m in ([near] + ([far] if far else []))]
    k = kit[i] = dict(g=ids[0], l=ids[1] if far else -1, n=a['name'], cat=cat, sz='large' if t > 6 else 'medium' if t > 3 else 'small', db=db, m=a['material'], sp=t, pal=maincols(near), tri=len(near['I']) // 3, dim=[round(x, 3) for x in a['dimensions']], c=[c['hx'], c['hz'], c['h'], 'round' if c['round'] else 'box'])
    if c['round']: k['rd'] = 1
    if t >= 9: b = near['P']; k['ov'] = [round(float(np.abs(b[:, 0]).max()), 2), round(float(np.abs(b[:, 2]).max()), 2)]
    pr = a.get('partRanges') or []
    if len(pr) > 1:
        k['pr'] = []
        for p in pr: V = near['P'][np.unique(near['I'][p['startIndex']:p['startIndex'] + p['indexCount']])]; lo, hi = V.min(0), V.max(0); k['pr'].append([p['startIndex'], p['indexCount']] + [round(float(x), 3) for x in (lo + hi) / 2] + [round(float(x), 3) for x in (hi - lo) / 2] + [KIND.get(p['kind'], 0)])
    turn = {}
    for p in pr:
        if p.get('spin'): q = p['spin']; turn.setdefault((q['axis'], tuple(q['pivot']), q['speed']), []).append((p['startIndex'], p['indexCount']))
    if turn:
        spun += 1; body, _ = cutout(near, [r for rs in turn.values() for r in rs]); k['sb'] = geom(body, *cube([body])); k['ss'] = [[geom(q, *cube([q])), 'xyz'.index(ax), *[round(v, 4) for v in pv], sp] for (ax, pv, sp), rs in turn.items() for q in (cutout(near, rs)[1],)]
kitsec = E.save('kit.bin.gz'); print('models', len(used), 'geometries', len(geoms), 'with a turning part', spun, 'max position error %.4f' % maxerr, 'materials', len(MAT))

# ================================================================ the floor in pieces, and the bedroom around it
YQ = 4096; MAT = TABLES['ground']
def pieces(G, m, cl, side, qs, recs):
    T = m['I'].reshape(-1, 3); ctr = m['P'][T].mean(1); cell = np.floor(ctr[:, [0, 2]] / side + .5).astype(int); yq = YQ if cl in (0, 1) else 64 if cl == 3 else 1024
    for c in sorted(set(map(tuple, cell))):
        t = T[(cell == c).all(1)]
        for n in range(0, len(t), 21000):
            s = firstuse(dict(P=m['P'], N=m['N'], K=m['K'], I=t[n:n + 21000].ravel())); o = np.array([c[0] * side, 0, c[1] * side]); q = np.round((s['P'] - o) * [qs, yq, qs]).astype(np.int64); NN = s['N'] * [1, qs / yq, 1]; NN /= np.linalg.norm(NN, axis=1, keepdims=True); G.add(q, n8of(NN), s['K'], s['I'])
            a, b = s['P'].min(0), s['P'].max(0); w = (a + b) / 2; recs.append([len(s['P']), len(s['I'])] + [r5(x) for x in o] + [r5(32767 / qs), r5(32767 / yq)] + [round(float(x), 2) for x in w] + [round(float(np.linalg.norm(s['P'] - w, axis=1).max()) + .1, 2), cl])
def room(T):
    """the bed, the desk and the rest stand on the floor around the mat; never in the south, where they would hide the game"""
    X, Z = T.nx * 24, T.nz * 24; low = -1.3; out = []
    for f, x, z, yaw, k in (('sunny-window-wall', 0, -Z - 205, 0, 1.35), ('bed-with-striped-blanket', -X * .52, -Z - 105, .5, 1.25), ('toy-chest', X * .12, -Z - 62, .12, 1.), ('bookcase', -X - 100, -Z * .35, 0, 1.15), ('desk', X + 105, -Z * .3, math.pi, 1.15), ('soft-ball', X + 62, Z * .5, 0, 1.), ('floor-crayons', -X - 62, Z * .42, .3, 1.)):
        m = merge(read_glb(os.path.join(SRC, 'Bedroom', f + '.glb'))); c, s = math.cos(yaw), math.sin(yaw); R = np.array([[c, 0, -s], [0, 1, 0], [s, 0, c]]); m['P'] = m['P'] @ R * k + [x, low, z]; m['N'] = m['N'] @ R; out.append(m)
    F = fl.Floor(TABLES['ground']); hi = 330   # the side walls: striped wallpaper over a white panel
    for sx in (-1, 1):
        x = sx * (X + 300); z = -Z - 240; n = 0
        while z < Z + 260: F.raw([(x, low, z), (x, low, z + 24), (x, hi, z + 24), (x, hi, z)], [0, 1, 2, 0, 2, 3] if sx < 0 else [0, 2, 1, 0, 3, 2], F.mat('#cfe3f7' if n % 2 else '#dcecfa', 'paper'), (-sx, 0, 0)); z += 24; n += 1
        F.raw([(x - sx, low, -Z - 240), (x - sx, low, Z + 260), (x - sx, 26, Z + 260), (x - sx, 26, -Z - 240)], [0, 1, 2, 0, 2, 3] if sx < 0 else [0, 2, 1, 0, 3, 2], F.mat('#fff8ec', 'plain'), (-sx, 0, 0))
    return out + [F.mesh()]
rooms = {key: merge(room(L[1])) for key, L in layouts.items()}; floors = {key: f.mesh() for key, f in floors.items()}
def fewer(most):
    """no more than `most` ground colours: the two that differ least become one, until they fit"""
    C = np.array(list(MAT), float); k = np.concatenate([np.sqrt(C[:, :3] / 65535) * 100, C[:, 3:4] / 12, C[:, 4:5] * 40, C[:, 5:] / 6], 1); to = np.arange(len(C)); D = ((k[:, None] - k[None]) ** 2).sum(2); np.fill_diagonal(D, 1e9); live = len(C); w = 0
    while live > most: i, j = np.unravel_index(D.argmin(), D.shape); w = max(w, D[i, j] ** .5); a, b = min(i, j), max(i, j); to[to == b] = a; D[b] = 1e9; D[:, b] = 1e9; live -= 1
    keys = list(MAT); MAT.clear(); ix = {n: MAT.setdefault(keys[n], len(MAT)) for n in sorted(set(to.tolist()))}; to = np.array([ix[n] for n in to.tolist()]); print('ground colours', len(keys), 'to', len(MAT), 'largest change %.1f' % w)
    for m in (*rooms.values(), *floors.values()): m['K'] = to[m['K']]
fewer(126)
PT = ['board', 'rainbow', 'piano', 'puzzle', 'ribbon', 'race', 'train']
for key, (S, T, lines, race, train, rows, walk) in layouts.items():
    G = Enc(); recs = []; f = floors[key]; ctr = f['P'][f['I'].reshape(-1, 3)].mean(1); low = ctr[:, 1] < -.5; t = f['I'].reshape(-1, 3)
    pieces(G, dict(f, I=t[~low].ravel()), 0, 96, 256, recs); pieces(G, dict(f, I=t[low].ravel()), 1, 192, 128, recs); pieces(G, rooms[key], 3, 4000, 32, recs)
    sec = G.save(key + '.bin.gz'); ids = sorted({r['id'] for r in rows}); ix = {k: n for n, k in enumerate(ids)}; dis = sorted({r['d'] for r in rows}); dx = {k: n for n, k in enumerate(dis)}; flat = []
    for n, r in enumerate(sorted(rows, key=lambda r: (-A[r['id']]['tier'], r['id'], r['z'], r['x']))): flat += [ix[r['id']], r['x'], 0, r['z'], r['yaw'], r['k'], 0, n + 1, dx[r['d']]]
    reg = T.region().buffer(-3.2, join_style=2); reg = max(reg.geoms, key=lambda g: g.area) if hasattr(reg, 'geoms') else reg; pts = lambda l, e: [round(float(v), 1) for q in l.P[::e] for v in q]
    roads = [dict(w=5.5, s=PT.index(p['t']), c=int(l.c), p=pts(l, 3) if l.c else pts(l, 3) + [round(float(v), 1) for v in l.P[-1]]) for l, p in zip(lines, S['paths'])] + [dict(w=6.3, s=5, c=1, p=pts(l, 3)) for l in race]
    out = dict(name=S['name'], mode=key, waterY=-3, spawns=[dict(position=[round(q[0], 2), 0, round(q[1], 2)], yaw=round(q[2] if len(q) > 2 else math.atan2(-q[0], -q[1]), 4)) for q in S['starts']], shore=[[round(x, 1), round(z, 1)] for x, z in list(reg.exterior.coords)[:-1]],
               roads=roads, plazas=[[round(x, 1), round(z, 1), r] for x, z, r, *_ in S['rugs']], tiles=[[*T.center(*c), DIS[v.upper()], int(v.islower())] for c, v in sorted(T.cell.items())],
               train=dict(ids=TRAIN, sp=7, p=pts(train, 1)), walk=walk, ids=ids, districts=dis, stride=9, rows=flat, gsec=sec, gnd=recs)
    json.dump(out, open(os.path.join(OUT, key + '.json'), 'w'), separators=(',', ':')); print(key, len(rows), 'toys', len(recs), 'ground pieces,', len(TABLES['ground']), 'ground materials')
def table(T): return [[round(c / 65535, 6) for c in k[:3]] + [round(c / 255, 4) for c in k[3:]] for k in T]
assert max(len(TABLES['kit']), len(TABLES['ground'])) <= 128, {k: len(v) for k, v in TABLES.items()}
json.dump(dict(version=1, src='Toybox Town', fmt=2, mats=table(TABLES['kit']), gmats=table(TABLES['ground']), sec=kitsec, geoms=geoms, assets=kit), open(os.path.join(OUT, 'kit.json'), 'w'), separators=(',', ':'))

# ================================================================ loose pieces (as in tools/candy_pack.py)
MAT = TABLES['fx']; blob = bytearray(); fg = []; fx = {}
for a in (a for a in man['assets'] if a['id'].startswith('tt_loose_')):
    m = merge(read_glb(os.path.join(SRC, a['file']))); inv = list(MAT); lo, hi = m['P'].min(0), m['P'].max(0); c = (lo + hi) / 2; hs = float((hi - lo).max() / 2) * 1.0001; rec = dict(n='t_' + a['id'][9:], v=len(m['P']), i=len(m['I']), c=[r5(x) for x in c], s=round(hs, 6), u32=False); col = np.array([inv[k] for k in m['K']])
    for k, arr in (('op', np.round((m['P'] - c) / hs * 32767).astype(np.int16)), ('on', n8of(m['N']).astype(np.int8)), ('oc', col[:, :3].astype(np.uint16)), ('or', col[:, 3:].astype(np.uint8)), ('oi', m['I'].astype(np.uint16))):
        while len(blob) % 4: blob.append(0)
        rec[k] = len(blob); blob.extend(arr.tobytes())
    fg.append(rec); fx[rec['n']] = dict(g=len(fg) - 1, id=a['id'], n=a['name'], db=a['material'], dim=[round(x, 3) for x in a['dimensions']])
open(os.path.join(OUT, 'fx.bin'), 'wb').write(bytes(blob)); json.dump(dict(version=1, geoms=fg, fx=fx), open(os.path.join(OUT, 'fx.json'), 'w'), separators=(',', ':')); print('loose pieces', len(fx), len(blob), 'bytes')
