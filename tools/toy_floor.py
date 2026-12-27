"""Toybox Town's floor: a playroom floor drawn with flat coloured shapes (no pictures, so it stays sharp at every size of player).

A puzzle mat of soft foam tiles that lock into each other, some with a letter, a number or a shape in them; a warm plank floor around it and
in the openings; fluffy round rugs, children's drawings and playing cards; and the paths: a board game, a crayon rainbow, piano keys, puzzle
pieces and a ribbon. Every layer lies at a height of its own, 12 mm or more apart, so nothing flickers. The number that a material's metal
channel holds is what it is made of (KIND): the game draws foam, wood grain, wool and paper from it.
"""
import math, random
import numpy as np
import shapely, mapbox_earcut
from shapely.geometry import Polygon, MultiPolygon, LineString, Point, box
from shapely.ops import unary_union
from shapely import affinity

TILE = 48
KIND = dict(plain=0, foam=1, wood=2, wool=3, paper=4, wax=5)
Y = dict(base=0., seam=.013, a=.026, b=.039, c=.052, t=.066, u=.08)
def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]; return tuple(round(65535 * (x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4)) for x in c)

class Floor:
    def __init__(F, table): F.T = table; F.P = []; F.N = []; F.K = []; F.I = []; F.n = 0
    def mat(F, col, kind='plain', rough=.82): return F.T.setdefault(lin(col) + (round(rough * 255), KIND[kind], 0), len(F.T))
    def raw(F, P, I, k, N=(0, 1, 0)):
        P = np.asarray(P, float); F.P.append(P); F.N.append(np.broadcast_to(np.asarray(N, float), P.shape).copy()); F.K.append(np.full(len(P), k)); F.I.append(np.asarray(I, np.int64) + F.n); F.n += len(P)
    def add(F, g, col, y, kind='plain', rough=.82):
        """a flat shape (x, z) at height y"""
        if isinstance(g, list): g = unary_union(g)
        if g.is_empty: return
        k = F.mat(col, kind, rough)
        for p in (g.geoms if hasattr(g, 'geoms') else [g]):
            if p.geom_type != 'Polygon' or p.area < .02: continue
            a, b, c, d = p.bounds
            if max(c - a, d - b) > 100:   # long shapes in squares, so that each can be left out of the picture by itself
                for i in range(math.floor(a / 96 + .5), math.floor(c / 96 + .5) + 1):
                    for j in range(math.floor(b / 96 + .5), math.floor(d / 96 + .5) + 1): F.add(p.intersection(box(i * 96 - 48, j * 96 - 48, i * 96 + 48, j * 96 + 48)), col, y, kind, rough)
                continue
            R = [np.array(r.coords)[:-1] for r in [p.exterior, *p.interiors]]; V = np.concatenate(R); I = mapbox_earcut.triangulate_float64(V, np.cumsum([len(r) for r in R]).astype(np.uint32)).astype(np.int64)
            T = I.reshape(-1, 3); a, b, c = V[T[:, 0]], V[T[:, 1]], V[T[:, 2]]; s = (b[:, 0] - a[:, 0]) * (c[:, 1] - a[:, 1]) - (b[:, 1] - a[:, 1]) * (c[:, 0] - a[:, 0])
            T = np.where((s > 0)[:, None], T[:, ::-1], T)   # seen from above
            F.raw(np.stack([V[:, 0], np.full(len(V), y), V[:, 1]], 1), T.ravel(), k)
    def mesh(F): return dict(P=np.concatenate(F.P), N=np.concatenate(F.N), K=np.concatenate(F.K), I=np.concatenate(F.I))

# ---- the foam tiles: one wavy line between two tiles, used by both
def knob(n=9):
    """a jigsaw knob: from (0,0) to (1,0), out to the side and back, rounded like the real mats"""
    c, r, w = .30, .235, .155; a0 = math.pi + math.asin(w / r) - math.pi / 2; a = [(-math.pi / 2 - math.asin(w / r)) - (2 * math.pi - 2 * math.asin(w / r)) * i / (n - 1) for i in range(n)]
    return [(.5 - w, 0)] + [(.5 + r * math.cos(t), c + r * math.sin(t)) for t in a] + [(.5 + w, 0)]
KNOB = knob()
def edge(ax, az, bx, bz, seed, n=3):
    rr = random.Random(seed); L = math.hypot(bx - ax, bz - az); ux, uz = (bx - ax) / L, (bz - az) / L; p = L / n; out = [(ax, az)]; s0 = rr.choice((-1, 1))
    for i in range(n):
        s = s0 if i % 2 == 0 else -s0
        out += [(ax + ux * (i + u) * p - uz * v * s * p * .62, az + uz * (i + u) * p + ux * v * s * p * .62) for u, v in KNOB]
    return out + [(bx, bz)]
class Tiles:
    """the map's tiles from a drawing: one letter a tile (its district), '.' none, a small letter: an opening with the wooden floor in it"""
    def __init__(o, rows):
        o.rows = rows; o.nx, o.nz = max(map(len, rows)), len(rows); o.x0, o.z0 = -o.nx * TILE / 2, -o.nz * TILE / 2
        o.cell = {(i, j): c for j, r in enumerate(rows) for i, c in enumerate(r) if c != '.'}
    def center(o, i, j): return o.x0 + (i + .5) * TILE, o.z0 + (j + .5) * TILE
    def at(o, x, z): return o.cell.get((int((x - o.x0) // TILE), int((z - o.z0) // TILE)))
    def poly(o, i, j):
        x, z = o.x0 + i * TILE, o.z0 + j * TILE; e = lambda a, b, h: edge(a[0], a[1], b[0], b[1], f'{h}{a[0]:.0f},{a[1]:.0f}')
        p, q, r, s = (x, z), (x + TILE, z), (x + TILE, z + TILE), (x, z + TILE)
        return Polygon(e(p, q, 'h')[:-1] + e(q, r, 'v')[:-1] + e(s, r, 'h')[::-1][:-1] + e(p, s, 'v')[::-1][:-1])
    def region(o): return unary_union([box(o.x0 + i * TILE, o.z0 + j * TILE, o.x0 + (i + 1) * TILE, o.z0 + (j + 1) * TILE) for i, j in o.cell])

# ---- letters and shapes
def glyphs(font):
    from fontTools.ttLib import TTFont
    from fontTools.pens.recordingPen import DecomposingRecordingPen
    f = TTFont(font); gs = f.getGlyphSet(); cm = f.getBestCmap()
    def q(p0, p1, p2, n=5): return [((1 - t) ** 2 * p0[0] + 2 * t * (1 - t) * p1[0] + t * t * p2[0], (1 - t) ** 2 * p0[1] + 2 * t * (1 - t) * p1[1] + t * t * p2[1]) for t in (i / n for i in range(1, n + 1))]
    def cu(p0, p1, p2, p3, n=6): return [tuple((1 - t) ** 3 * p0[k] + 3 * t * (1 - t) ** 2 * p1[k] + 3 * t * t * (1 - t) * p2[k] + t ** 3 * p3[k] for k in (0, 1)) for t in (i / n for i in range(1, n + 1))]
    def g(ch, h):
        pen = DecomposingRecordingPen(gs); gs[cm[ord(ch)]].draw(pen); R = []; c = []
        for op, a in pen.value:
            if op == 'moveTo': c = [a[0]]
            elif op == 'lineTo': c.append(a[0])
            elif op == 'qCurveTo':
                P = list(a)
                if P[-1] is None: P = P[:-1]; e = ((P[0][0] + P[-1][0]) / 2, (P[0][1] + P[-1][1]) / 2); c = [e]; P.append(e)
                for i in range(len(P) - 1):
                    e = P[-1] if i == len(P) - 2 else ((P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2); c += q(c[-1], P[i], e)
            elif op == 'curveTo': c += cu(c[-1], *a)
            elif op in ('closePath', 'endPath') and len(c) > 2: R.append(Polygon(c).buffer(0))
        out = Polygon()
        for r in R: out = out.symmetric_difference(r)
        a, b, c, d = out.bounds; k = h / (d - b); return affinity.scale(affinity.translate(out, -(a + c) / 2, -(b + d) / 2), k, -k, origin=(0, 0)).simplify(.05)
    return g
def star(r, n=5, q=.5, rot=0): return Polygon([((r if i % 2 == 0 else r * q) * math.sin(rot + i * math.pi / n), -(r if i % 2 == 0 else r * q) * math.cos(rot + i * math.pi / n)) for i in range(2 * n)]).buffer(r * .08, 3).buffer(-r * .02, 3)
def heart(r): return unary_union([Point(-r * .48, -r * .3).buffer(r * .54, 7), Point(r * .48, -r * .3).buffer(r * .54, 7), Polygon([(-r * .97, -r * .06), (r * .97, -r * .06), (0, r)])]).buffer(r * .04, 2)
def moon(r): return Point(0, 0).buffer(r, 8).difference(Point(r * .5, -r * .12).buffer(r * .82, 8))
def flower(r): return unary_union([Point(r * .55 * math.cos(a), r * .55 * math.sin(a)).buffer(r * .42, 5) for a in (i * math.tau / 6 for i in range(6))] + [Point(0, 0).buffer(r * .4)])
def cloud(r): return unary_union([Point(x * r, y * r).buffer(s * r, 6) for x, y, s in ((-.6, .15, .38), (-.1, -.12, .52), (.45, .08, .42))] + [box(-.6 * r, .1 * r, .5 * r, .52 * r)])
def put(g, x, z, a=0): return affinity.translate(affinity.rotate(g, math.degrees(a), origin=(0, 0)), x, z)

# ---- lines
def spline(P, closed=False, step=2.):
    """a smooth line through the points, at even steps"""
    P = [np.array(p, float) for p in P]; n = len(P); out = []
    g = (lambda i: P[i % n]) if closed else (lambda i: P[min(max(i, 0), n - 1)])
    for i in range(n if closed else n - 1):
        a, b, c, d = g(i - 1), g(i), g(i + 1), g(i + 2)
        t = np.linspace(0, 1, 40, endpoint=False)[:, None]; out.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3))
    Q = np.concatenate(out + ([P[0][None]] if closed else [P[-1][None]])); s = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(Q, axis=0).T))]); m = max(3, round(s[-1] / step)); u = np.linspace(0, s[-1], m + 1)
    return np.stack([np.interp(u, s, Q[:, 0]), np.interp(u, s, Q[:, 1])], 1)
class Line:
    def __init__(o, P, closed=False): o.P = np.asarray(P, float); o.c = closed; d = np.diff(o.P, axis=0); o.s = np.concatenate([[0], np.cumsum(np.hypot(d[:, 0], d[:, 1]))]); o.L = float(o.s[-1])
    def at(o, s, off=0.):
        """the place s along the line, off to its right side, and the direction there"""
        s = s % o.L if o.c else min(max(s, 0), o.L); f = lambda q: np.array([np.interp(q, o.s, o.P[:, 0]), np.interp(q, o.s, o.P[:, 1])])
        a = (s - .6) % o.L if o.c else max(s - .6, 0); b = (s + .6) % o.L if o.c else min(s + .6, o.L); t = f(b) - f(a)
        if o.c and np.hypot(*t) > 5: t = f((s + .3) % o.L) - f(s)
        t = t / (np.hypot(*t) or 1); p = f(s); return p[0] - t[1] * off, p[1] + t[0] * off, t[0], t[1]
    def quad(o, a, b, l, r, n=None):
        """the piece from a to b along the line, between two offsets"""
        n = n or max(1, math.ceil((b - a) / 3)); u = [a + (b - a) * i / n for i in range(n + 1)]
        return Polygon([o.at(s, l)[:2] for s in u] + [o.at(s, r)[:2] for s in reversed(u)]).buffer(0)
    def band(o, w, step=2.):
        n = max(3, int(o.L / step)); u = [o.L * i / n for i in range(n if o.c else n + 1)]
        if o.c: return Polygon([o.at(s, w)[:2] for s in u]).buffer(0).symmetric_difference(Polygon([o.at(s, -w)[:2] for s in u]).buffer(0))
        return Polygon([o.at(s, w)[:2] for s in u] + [o.at(s, -w)[:2] for s in reversed(u)]).buffer(0)
    def cells(o, step):
        n = max(1, round(o.L / step)); return [(o.L * i / n, o.L * (i + 1) / n) for i in range(n)]

PASTEL = ['#b79cf0', '#82dcb4', '#ffb184', '#ffd968', '#8ac6fa', '#ffa2c2']
BRIGHT = ['#ff6f7f', '#ffb02e', '#ffe04d', '#5fd08a', '#4fb6f0', '#a07bea']
WOOD = ['#c98d55', '#d2985f', '#c1834b', '#d8a26a', '#cb925c']

def lay(F, T, spec, font, seed):
    """the whole floor of a map. Returns the lines of the paths and the tracks"""
    rr = random.Random(seed); G = glyphs(font); reg = T.region(); holes = [(i, j) for (i, j), c in T.cell.items() if c.islower()]
    # the mat. No two tiles that touch have the same colour
    col = {}
    for (i, j) in sorted(T.cell):
        if (i, j) in holes: continue
        near = {col.get((i + a, j + b)) for a in (-1, 0, 1) for b in (-1, 0, 1)}; use = [c for c in range(len(PASTEL)) if c not in near] or [c for c in range(len(PASTEL)) if c not in {col.get((i - 1, j)), col.get((i, j - 1))}]
        col[i, j] = rr.choice(use)
    polys = {c: T.poly(*c) for c in col}; seams = []
    for c, p in polys.items():
        F.add(p, PASTEL[col[c]], Y['base'], 'foam', .88); seams.append(LineString(p.exterior.coords))
    F.add(unary_union(seams).buffer(.16, 1, cap_style=2, join_style=2), '#8e7fb4', Y['seam'], 'foam', .9)
    matp = unary_union(list(polys.values()))
    # the wooden floor in the openings lies level, with the shade of the mat's edge on it; around the mat it lies lower and the edge of the foam shows
    inner = unary_union([T.poly(*h) for h in holes]) if holes else Polygon(); x0, z0, x1, z1 = -T.nx * 24 - 330, -T.nz * 24 - 190, T.nx * 24 + 330, T.nz * 24 + 250
    def planks(area, y, x0, z0, x1, z1, shade=False):
        z = z0; n = 0; W = 14.4
        while z < z1:
            x = x0 - rr.uniform(0, 80); last = -1
            while x < x1:
                l = rr.uniform(66, 112); c = rr.choice([q for q in range(5) if q != last]); last = c; g = box(max(x, x0) + .14, z + .14, min(x + l, x1) - .14, z + W - .14)
                if area is not None: g = g.intersection(area)
                if not g.is_empty: F.add(g, WOOD[c], y, 'wood', .55)
                x += l
            z += W
    if holes:
        F.add(inner, '#7a4a2a', Y['base'] - .015, 'wood', .7)
        for h in holes: b = T.poly(*h).bounds; planks(T.poly(*h), Y['base'], *b)
        for d, c in ((1.5, '#a86f40'), (.7, '#7f4f2c')): F.add(inner.difference(inner.buffer(-d, 3)), c, Y['seam'] if d > 1 else Y['a'], 'wood', .7)
    LOW = -1.3
    nx = int((x1 - x0) // 90) + 1; nz = int((z1 - z0) // 90) + 1
    for i in range(nx):
        for j in range(nz): F.add(box(x0 + i * 90, z0 + j * 90, x0 + i * 90 + 90, z0 + j * 90 + 90), '#7a4a2a', LOW - .06, 'wood', .7)
    planks(None, LOW, x0, z0, x1, z1)
    out = matp.union(inner)
    for d, c in ((5.5, '#a56c3e'), (2.4, '#80502d')):
        ring = out.buffer(d, 4).difference(out.buffer(-2)); F.add(ring, c, LOW + (.03 if d > 4 else .06), 'wood', .7)
    kw = F.mat('#b5a3dc', 'foam', .9)
    for p in (out.geoms if hasattr(out, 'geoms') else [out]):
        c = np.array(shapely.geometry.polygon.orient(p).exterior.coords)
        for a, b in zip(c, c[1:]):
            d = b - a; l = np.hypot(*d)
            if l < 1e-3: continue
            F.raw([(a[0], 0, a[1]), (b[0], 0, b[1]), (b[0], LOW, b[1]), (a[0], LOW, a[1])], [0, 1, 2, 0, 2, 3], kw, (d[1] / l, 0, -d[0] / l))
    # paths and tracks
    lines = []; cover = []
    for p in spec['paths']: l = Line(spline(p['p'], p.get('c', False)), p.get('c', False)); lines.append(l)
    race = [Line(spline(p, True), True) for p in spec.get('race', [])]; train = Line(spline(spec['train'], True), True)
    bands = [l.band(p.get('w', 5.5) + .5) for l, p in zip(lines, spec['paths'])]; taken = unary_union(bands + [l.band(7.4) for l in race] + [train.band(3)])
    plz = [Point(x, z).buffer(r, 24) for x, z, r, *_ in spec['rugs']]; busy = unary_union([taken] + [p.buffer(1.5) for p in plz])
    # letters, numbers and shapes in the tiles: cut-outs of another colour, as in a real one
    marks = list('ABCDEFGHJKMNPQRSTUVWXYZ23456789'); rr.shuffle(marks); shapes = [lambda: star(13), lambda: heart(12), lambda: moon(12), lambda: flower(12), lambda: cloud(14)]
    for c in sorted(col):
        if rr.random() > .62: continue
        x, z = T.center(*c); g = rr.choice(shapes)() if rr.random() < .3 or not marks else G(marks.pop(), 25); g = put(g, x + rr.uniform(-5, 5), z + rr.uniform(-5, 5), rr.uniform(-.35, .35)); hid = g.intersection(busy).area / g.area
        if hid > .12: continue
        k = rr.choice([q for q in range(6) if q != col[c]]); tone = {'#b79cf0': '#9576e0', '#82dcb4': '#4fc493', '#ffb184': '#ff8a4d', '#ffd968': '#ffbd2e', '#8ac6fa': '#55a6f2', '#ffa2c2': '#ff74a3'}[PASTEL[k]]
        g = g.difference(busy); F.add(g, tone, Y['a'], 'foam', .88); F.add(g.exterior.buffer(.17, 1) if g.geom_type == 'Polygon' else Polygon(), '#8e7fb4', Y['b'], 'foam', .9); cover.append(g.buffer(2))
    over = Polygon()   # later paths lie on the ones before: the first of the list is on top
    for l, p, b in zip(lines, spec['paths'], bands):
        top = over.union(unary_union([q.buffer(.2) for q in plz])); path(F, l, p, rr, top, reg.buffer(-.6)); over = over.union(b)
    for q, r in zip(spec['rugs'], plz): rug(F, *q, rr=rr)
    for l in race: racetrack(F, l, train.band(3.2))
    traintrack(F, train)
    # drawings, cards and hopscotch in the free places
    busy = unary_union([busy, *cover]); region = reg.buffer(-5); n = 0
    for _ in range(4000):
        if n >= spec['papers']: break
        x, z = rr.uniform(T.x0, -T.x0), rr.uniform(T.z0, -T.z0); a = rr.uniform(-.5, .5); kind = rr.choice(['draw', 'draw', 'card', 'cards', 'hop', 'cray', 'cray'])
        w, h = dict(draw=(25, 19), card=(13, 18), cards=(24, 19), hop=(10, 40), cray=(24, 14))[kind]; o = put(box(-w / 2, -h / 2, w / 2, h / 2), x, z, a)
        if not region.contains(o) or o.buffer(1.5).intersects(busy): continue
        n += 1; busy = busy.union(o); paper(F, kind, x, z, a, w, h, rr, n)
    return lines, race, train

def path(F, l, p, rr, top, reg):
    t = p['t']; w = p.get('w', 5.5); cut = lambda g: g.intersection(reg).difference(top)
    add = lambda gs, c, y, k='plain', r=.8: F.add(cut(unary_union(gs) if isinstance(gs, list) else gs), c, Y[y], k, r)
    if t == 'board':   # the squares of a board game
        add(l.band(w + .5), '#fff8ea', 'a', 'paper'); by = {}
        for i, (a, b) in enumerate(l.cells(10.4)): by.setdefault(i % 6, []).append(l.quad(a + .28, b - .28, -w + .1, w - .1))
        for k, g in by.items(): add(g, BRIGHT[k], 'b', 'paper')
        S = []; C = []
        for i, (a, b) in enumerate(l.cells(10.4)):
            x, z, tx, tz = l.at((a + b) / 2)
            if i % 5 == 2: S.append(put(star(3.3), x, z))
            elif i % 5 == 4: C.append(Point(x, z).buffer(2.6, 8).difference(Point(x, z).buffer(1.7, 8)))
        add(S + C, '#fff8ea', 'c', 'paper')
    elif t == 'rainbow':   # five thick crayon strokes side by side
        s = 2 * w / 5
        for k, c in enumerate(['#ff7d86', '#ffb14a', '#ffe264', '#6fd596', '#63b9f2']):
            n = int(l.L / 2.6); u = [l.L * i / n for i in range(n + 1)]; e = lambda q, f: [l.at(v, q + .22 * math.sin(v * 1.7 + f) + .16 * math.sin(v * .63 + 2 * f))[:2] for v in (u[:-1] if l.c else u)]
            L_, R_ = e(-w + s * k + .1, k), e(-w + s * (k + 1) - .1, k + 4)
            g = Polygon(L_).buffer(0).symmetric_difference(Polygon(R_).buffer(0)) if l.c else Polygon(L_ + R_[::-1]).buffer(0)
            add(g, c, 'a', 'wax', .7)
    elif t == 'piano':
        add(l.band(w + .5), '#6a4fb3', 'a'); W, B = [], []
        for i, (a, b) in enumerate(l.cells(3.6)):
            W.append(l.quad(a + .13, b - .13, -w + .2, w - .2, 1))
            if i % 7 not in (2, 6): B.append(l.quad(b - .85, b + .85, -w + .2, .8, 1))
        add(W, '#fffaf0', 'b', 'plain', .4); add(B, '#3a3560', 'c', 'plain', .35)
    elif t == 'puzzle':   # big jigsaw pieces in a row
        cs = l.cells(11.5); n = len(cs); C = ['#ff9fb8', '#8fdcb5', '#ffd36b', '#9cc6f7', '#c3a5f0']; by = {}
        prof = [(-w, 0)] + [(-w * .36, 0), (-w * .42, 1.3), (-w * .28, 2.6), (0, 3), (w * .28, 2.6), (w * .42, 1.3), (w * .36, 0)] + [(w, 0)]
        for i, (a, b) in enumerate(cs):
            A = [l.at(a + d + .13, o)[:2] for o, d in prof] if (l.c or i) else [l.at(a, -w)[:2], l.at(a, w)[:2]]; B = [l.at(b + d - .13, o)[:2] for o, d in prof] if (l.c or i < n - 1) else [l.at(b, -w)[:2], l.at(b, w)[:2]]
            by.setdefault(i % 5 if i < n - 1 or n % 5 != 1 else 2, []).append(Polygon(A + B[::-1]).buffer(0))
        add(l.band(w + .3), '#7d6aa8', 'a', 'paper')
        for k, g in by.items(): add(g, C[k], 'b', 'paper')
        add([Point(*l.at((a + b) / 2)[:2]).buffer(1.25, 6) for i, (a, b) in enumerate(cs) if i % 2], '#fff8ea', 'c', 'paper')
    else:   # a satin ribbon with stitches and hearts
        c1, c2, c3 = p.get('cols', ('#f4688e', '#ff9db6', '#fff4ec')); add(l.band(w + .3), c1, 'a', 'wool', .6); add(l.band(w * .62), c2, 'b', 'wool', .5); D = []
        for a, b in l.cells(2.6): m = (a + b) / 2; D += [l.quad(m - .75, m + .75, s * w * .82 - .22, s * w * .82 + .22, 1) for s in (-1, 1)]
        for i, (a, b) in enumerate(l.cells(13)): x, z, *_ = l.at((a + b) / 2); D.append(put(heart(2.1) if i % 2 else star(2.2), x, z))
        add(D, c3, 'c', 'wool', .6)

RUGS = [('#7f8fe8', '#fff3dc', '#ffc94d', '#ff8fa8'), ('#ff8e9e', '#fff3dc', '#8fe0d0', '#ffd45e'), ('#58c5b4', '#fff3dc', '#ffb35c', '#ff8fb2'), ('#b48aee', '#fff3dc', '#ffd45e', '#7fd8ea'), ('#ffab5e', '#fff3dc', '#7cc4f5', '#ff7f93')]
def rug(F, x, z, r, k, rr=None):
    a, b, c, d = RUGS[k % 5]; at = lambda q, t: (x + q * math.cos(t), z + q * math.sin(t)); D = lambda q, n=28: Point(x, z).buffer(q, n); n = round(r * 3.2); fr = []
    for i in range(n):
        t = i / n * math.tau + rr.uniform(-.01, .01); h = .5 * math.tau / n * .72; q = r + rr.uniform(1., 1.7); fr.append(Polygon([at(r - .3, t - h * .55), at(q - .3, t - h), at(q, t), at(q - .3, t + h), at(r - .3, t + h * .55)]))
    F.add(fr, b, Y['a'], 'wool', .95); F.add(D(r), a, Y['a'] + .002, 'wool', .95); F.add(D(r * .93).difference(D(r * .87)), b, Y['b'], 'wool', .95)
    S = []; m = max(8, round(r * .75)); q = r * .73
    for i in range(m):
        t = i / m * math.tau
        if i % 2: S.append(put(star(r * .085, rot=.3 * i), *at(q, t)))
        else: S.append(put(box(-r * .09, -r * .028, r * .09, r * .028).buffer(r * .015, 2), *at(q, t), t + math.pi / 2))
    F.add(S, c, Y['b'], 'wool', .95); F.add(D(r * .58), d, Y['b'], 'wool', .95); F.add(D(r * .53).difference(D(r * .47)), b, Y['c'], 'wool', .95); F.add(put(star(r * .36), x, z), b, Y['c'], 'wool', .95)

def racetrack(F, l, rail):
    """the orange race track: two lanes between raised edges, arrows and a chequered line"""
    add = lambda g, c, y, r=.45: F.add((unary_union(g) if isinstance(g, list) else g).difference(rail), c, Y[y], 'plain', r)
    F.add(l.band(7.2).difference(rail), '#d9531c', Y['c'] + .002, 'plain', .5); add(l.band(6.3), '#ff8a2b', 't')
    m = [l.quad(a + 1.6, b - 1.6, -.28, .28) for a, b in l.cells(8.4)]; e = [l.quad(a, b, s * 5.55 - .22, s * 5.55 + .22) for a, b in l.cells(12) for s in (-1, 1)]
    for i, (a, b) in enumerate(l.cells(33)):
        for s in (-1, 1):
            o = s * 2.9; f = lambda u, v: l.at((a + b) / 2 + u, o + v)[:2]; m.append(Polygon([f(2, 0), f(-.6, 1.5), f(-1.9, 1.5), f(.6, 0), f(-1.9, -1.5), f(-.6, -1.5)]).buffer(0))
    add(m + e, '#fff4d8', 'u'); q = 1.05
    ch = [l.quad(6 + i * q, 6 + (i + 1) * q, -6.3 + j * q, -6.3 + (j + 1) * q, 1) for i in range(4) for j in range(12) if (i + j) % 2]
    F.add(l.quad(6, 6 + 4 * q, -6.3, 6.3).difference(rail), '#fffaf0', Y['u'] + .003, 'plain', .5); F.add(ch, '#3a3560', Y['u'] + .016, 'plain', .5)
def traintrack(F, l):
    """wooden toy rails: pieces of beech with two grooves"""
    F.add(l.band(2.75), '#b98149', Y['c'] + .004, 'wood', .6); by = {}
    for i, (a, b) in enumerate(l.cells(15)): by.setdefault(i % 2, []).append(l.quad(a + .12, b - .12, -2.6, 2.6))
    F.add(by[0], '#ecc48c', Y['t'] + .002, 'wood', .55); F.add(by.get(1, []), '#e6b97d', Y['t'] + .002, 'wood', .55)
    F.add([l.quad(a, b, s * 1.45 - .3, s * 1.45 + .3) for a, b in l.cells(12) for s in (-1, 1)], '#a06a3a', Y['u'], 'wood', .7)

def paper(F, kind, x, z, a, w, h, rr, n):
    A = lambda g, c, y, k='paper', r=.85: F.add(put(unary_union(g) if isinstance(g, list) else g, x, z, a), c, Y[y], k, r); R = lambda w, h, r=0: box(-w / 2 + r, -h / 2 + r, w / 2 - r, h / 2 - r).buffer(r, 4)
    if kind == 'draw':
        A(R(w, h), '#fffdf4', 'a'); m = n % 3; sun = affinity.translate(Point(0, 0).buffer(2, 8), -w * .34, -h * .3); rays = [put(box(2.6, -.22, 4, .22), -w * .34, -h * .3, i * math.tau / 9) for i in range(9)]
        clip = R(w - .9, h - .9)
        if m == 0:
            for i, c in enumerate(['#ff6f7f', '#ffa53a', '#ffdf4a', '#5fd08a', '#4fb6f0', '#a07bea']): A(Point(1.5, h * .36).buffer(10.6 - i * 1.25, 14).difference(Point(1.5, h * .36).buffer(10.6 - (i + 1) * 1.25, 14)).intersection(box(-w, -h, w, h * .36)).intersection(clip), c, 'b', 'wax')
            A([affinity.translate(cloud(3.4), -8.6, h * .3), affinity.translate(cloud(3.4), 10, h * .3)], '#bfe4fb', 'c', 'wax')
        elif m == 1:
            A(box(-w / 2 + .5, h * .26, w / 2 - .5, h / 2 - .5), '#7fd48a', 'b', 'wax'); A(affinity.translate(R(8, 6.4), 3, h * .12), '#ff9fb8', 'c', 'wax'); A(Polygon([(-2.4, -1), (8.4, -1), (3, -6.4)]), '#ef5f6f', 'c', 'wax'); F.add(put(affinity.translate(R(2, 3.4), 3, h * .2), x, z, a), '#8a5fd0', Y['c'] + .012, 'wax')
            A([sun] + rays, '#ffc93a', 'c', 'wax')
        else:
            for i, c in enumerate(['#ff7f9f', '#8f7bea', '#ffa53a']): A(affinity.translate(flower(2.7), -7 + i * 7, -2 + (i % 2) * 2), c, 'b', 'wax'); A(affinity.translate(Point(0, 0).buffer(.95, 6), -7 + i * 7, -2 + (i % 2) * 2), '#ffe264', 'c', 'wax'); A(affinity.translate(box(-.35, 2.9, .35, 9.5 - (i % 2) * 2), -7 + i * 7, -2 + (i % 2) * 2), '#5cc07a', 'b', 'wax')
            A([affinity.scale(sun, .7, .7)], '#ffc93a', 'c', 'wax')
    elif kind in ('card', 'cards'):
        for i in range(1 if kind == 'card' else 2):
            t = 0 if kind == 'card' else (-.22 if i == 0 else .2); dx = 0 if kind == 'card' else (-5.4 if i == 0 else 5.4); P = lambda g: affinity.translate(affinity.rotate(g, math.degrees(t), origin=(0, 0)), dx, 0); up = 0
            r = rr.random() < .5; c = '#ef4f66' if r else '#4a4f9e'; s = rr.choice((0, 1)); sym = lambda q: heart(q) if r and s else Polygon([(0, -q * 1.15), (q * .85, 0), (0, q * 1.15), (-q * .85, 0)]) if r else star(q) if s else flower(q)
            A(P(R(11, 16.4, 1.1)).difference(P(R(10.4, 15.8, .9)) if False else Polygon()), '#fffdf6', 'a'); A(P(R(10, 15.4, .8).difference(R(9.5, 14.9, .6))), c, 'b'); A([P(sym(3.3)), P(affinity.translate(sym(1), -3.5, -5.9)), P(affinity.translate(sym(1), 3.5, 5.9))], c, 'c')
    elif kind == 'hop':
        rows = [1, 1, 2, 1, 2, 1, 1]; y = 16; C = ['#ff7d86', '#ffb14a', '#ffe264', '#6fd596', '#63b9f2', '#9576e0', '#ff92b6']
        for i, q in enumerate(rows):
            for s in ((0,) if q == 1 else (-2.45, 2.45)): g = affinity.translate(R(4.6, 4.6, .5), s, y); A(g, '#fffaf0', 'a', 'wax'); A(affinity.translate(R(3.7, 3.7, .4), s, y), C[i], 'b', 'wax')
            y -= 5.1
    else:   # a loose scribble
        k = n % 6; P = [(-w * .45 + w * .9 * i / 60, h * .36 * math.sin(i * .52) * (.5 + .5 * math.sin(i * .11 + n))) for i in range(61)]; A(LineString(P).buffer(.55, 2), ['#ff6f7f', '#ffa53a', '#8f7bea', '#4fb6f0', '#5fc98a', '#ff7fb0'][k], 'a', 'wax', .7)
