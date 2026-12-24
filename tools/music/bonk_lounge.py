# 3. Bonk Lounge: quirky and relaxed. 112 beats a minute, F. Plucked strings and vibraphone tiptoe upwards, finger snaps, two soft bonks.
from fun import *
s = Song(112, 24, .61, 33); R = range; A1, B, A2 = [*R(0, 8)], [*R(8, 16)], [*R(16, 24)]; AA = A1 + A2
F4, G4, A4, Bb4, C5, Cs5, D5, Eb5, E5, F5, Fs5, G5, A5, Bb5, C6 = 65, 67, 69, 70, 72, 73, 74, 75, 76, 77, 78, 79, 81, 82, 84
RF = [[(0, C5, 1, .95), (2, Cs5, .8, .8), (3, D5, 2, 1), (6, A4, 1, .8), (8, F4, 2, .9)], [(0, Cs5, 1, .95), (2, D5, .8, .8), (3, E5, 2, 1), (6, A4, 1, .8), (8, G4, 2, .9)], [(0, D5, 1, .95), (2, E5, .8, .8), (3, F5, 2, 1), (6, C5, 1, .8), (8, A4, 2, .9), (11, F5, .8, .8), (12, E5, 1.6, .95), (14, D5, 1.4, .85)], [(0, Eb5, 1, .95), (2, D5, .8, .8), (3, C5, 2, 1), (6, G4, 1, .8), (8, A4, 3, .9)],
      [(0, F5, 1, .95), (2, F5, .8, .8), (3, D5, 2, 1), (6, F5, 1, .8), (8, A5, 3, .95)], [(0, G5, 1, .95), (2, F5, .8, .8), (3, Cs5, 2, 1), (6, Bb4, 1, .8), (8, G4, 3, .9)], [(0, C5, 1, .9), (2, E5, .8, .8), (3, G5, 2, 1), (6, E5, 1, .8), (8, Fs5, 1, .95), (10, E5, .8, .8), (11, C5, 2, .95), (14, A4, 1.4, .8)], [(0, Bb4, 1, .9), (2, D5, .8, .8), (3, F5, 2, 1), (6, E5, 1, .85), (8, C5, 3, .95)]]
BK = [0, 1, 3, 4, 5, 7]
CA = [[(0, 41, (57, 60, 64, 69))], [(0, 45, (55, 61, 64, 67))], [(0, 38, (57, 60, 65, 69))], [(0, 36, (58, 63, 67, 70)), (8, 41, (57, 63, 65, 69))], [(0, 46, (57, 62, 65, 69))], [(0, 46, (55, 61, 65, 70))], [(0, 45, (55, 60, 64, 67)), (8, 38, (54, 60, 64, 69))], [(0, 43, (58, 62, 65, 69)), (8, 36, (58, 62, 64, 67))]]
CB = [[(0, 46, (57, 62, 65, 69))], [(0, 36, (58, 62, 64, 67))], [(0, 45, (55, 60, 64, 67))], [(0, 38, (57, 60, 65, 69))], [(0, 43, (58, 62, 65, 69))], [(0, 36, (58, 62, 64, 69))], [(0, 41, (57, 60, 64, 67))], [(0, 36, (58, 60, 65, 67))]]
MB = [[(0, D5, 3, .85), (3, F5, 3, .85), (6, A5, 5.5, 1), (12, G5, 1.8, .8), (14, F5, 1.8, .8)], [(0, E5, 3, .85), (3, G5, 3, .85), (6, Bb5, 5.5, 1), (12, A5, 1.8, .8), (14, G5, 1.8, .8)], [(0, A5, 3, .95), (3, G5, 3, .85), (6, E5, 5.5, .95), (12, C5, 1.8, .75), (14, E5, 1.8, .8)], [(0, F5, 3, .95), (3, E5, 3, .85), (6, D5, 5.5, .95), (12, A4, 3, .8)],
      [(0, Bb4, 3, .85), (3, D5, 3, .85), (6, F5, 5.5, .95), (12, E5, 1.8, .8), (14, D5, 1.8, .8)], [(0, E5, 3, .9), (3, D5, 3, .8), (6, C5, 5, .95), (12, G4, 3, .8)], [(0, A4, 3, .85), (3, C5, 3, .85), (6, F5, 4, .95), (11, E5, .9, .8), (12, Eb5, 1, .8), (13, D5, .9, .75), (14, Cs5, 1.6, .8)], [(0, C5, 3, .9)]]
sour('riff', RF, [[(a, c) for a, _, c in L] for L in CA]); sour('middle', MB, [[(a, c) for a, _, c in L] for L in CB])

K = thump('bd_haus', -1, 3800, 1.8, .05); kicks(s, K, AA + B[:-1], ['x.....o...x.....', 'x.....o...x....,'], .9); sp = [smp('perc_snap', x, 300, 11000, .08) for x in (0, .4)]; sp2 = [smp('perc_snap2', x, 300, 11000, .08) for x in (0, .5)]
for b in AA: beat(s, 'snap', sp, [b], '....x...........' if b % 8 in BK else '....x.......x...'); beat(s, 'snap', sp2, [b], '....x...........' if b % 8 in BK else '....x.......x...', .6)
beat(s, 'snap', sp, B[:-1], '....x.......x...'); beat(s, 'snap', sp2, B[:-1], '....x.......x...', .6)
beat(s, 'brush', [flt(smp('drum_snare_soft', x, 900, 9000, .05), 900) for x in (2, 2.4)], AA + B[:-1], '....o..-.-..o..-', .8); beat(s, 'shk', [shaker(1, b) for b in (.8, .9, 1)], AA + B[:-1], 'x-xox-xox-xox-xo'); P = gm(0, [76, 77, 75, 81, 80], .3, 90, True)
beat(s, 'rim', P[75], A1[4:] + A2 + B[:-1], ['x..x..x...x.....', '..x...x...x.....'], .8); beat(s, 'tri', P[80], B[:-1] + A2, 'x.......x.......', .5)
h1, h2 = bonk(698 * .75, .7), bonk(349, .7)
for b in AA + [15]:
    if b % 8 in BK: s.put('bonk', pan(h1.mean(1), -.18), b, 12, .9, 0); s.put('bonk', pan(h2.mean(1), .18), b, 14, 1., 0)

# upright bass, walking lightly
def wk(r, f, n=None): return [(0, r, 2.6, 1), (3, r, .7, .5), (6, f, 1.6, .8), (8, r, 2.2, .9)] + ([(11, n, .9, .7)] if n else [])
BA = [wk(41, 48, 43), wk(45, 40, 37), [(0, 38, 2.6, 1), (3, 38, .7, .5), (6, 45, 1.6, .8), (8, 38, 2, .9), (11, 41, .9, .7), (12, 40, 1.6, .85), (14, 38, 1.5, .8)], [(0, 36, 2.6, 1), (3, 36, .7, .5), (6, 43, 1.6, .8), (8, 41, 2.4, .95)], wk(46, 41, 45), wk(46, 41, 49), [(0, 45, 2.6, 1), (3, 45, .7, .5), (6, 40, 1.6, .8), (8, 38, 2, .95), (11, 38, .9, .6), (12, 42, 1.6, .8), (14, 44, 1.5, .8)], [(0, 43, 2.6, 1), (3, 43, .7, .5), (6, 38, 1.6, .8), (8, 36, 2.4, .95)]]
BB = [[(0, r, 2.8, 1), (4, f, 1.4, .7), (6, r, 1.6, .75), (8, r, 2.4, .9), (11, f, .9, .65), (12, f, 1.6, .75), (14, n, 1.6, .8)] for r, f, n in ((46, 41, 47), (36, 43, 40), (45, 40, 43), (38, 45, 42), (43, 38, 40), (36, 43, 40))] + [[(0, 41, 2.8, 1), (4, 48, 1.4, .7), (6, 41, 1.6, .75), (8, 45, 2, .85), (11, 40, .9, .7), (12, 39, 1, .7), (13, 38, .9, .7), (14, 37, 1.6, .8)], [(0, 36, 3, 1)]]
ub = bankfn('upr', 32, sorted({m for p in BA + BB for _, m, _, _ in p}), 1., .07, 108)
for bars, pt in ((AA, BA), (B, BB)): seq(s, 'upr', ub, bars, pt); seq(s, 'sub', bass, bars, pt, h=(1, .4, .2, .1), growl=.4, tau=.1, r=.05)

# electric piano chords on the light beats
for b in AA + B[:-1]:
    L = (CB if 8 <= b < 16 else CA)[b % 8]
    for st, ln, v in ((2, 1.4, .62), (5, 1., .5), (10, 1.6, .6)):
        c = [x for x in L if x[0] <= st][-1][2]
        for i, m in enumerate(c): s.note('rh', rhodes, b, st + i * .05, m, ln, v)
for b in B: [s.note('pad', saws, b, 0, m, 15, .5, n=5, det=.14, c0=1100, c1=800, tau=.8, q=.6, a=.12, d=1., su=.9, r=.3) for m in CB[b % 8][0][2]] if b != 15 else None

# the riff: plucked strings, vibraphone and a small rubber knock; the second time a clarinet joins below
N1 = sorted({m for p in RF for _, m, _, _ in p}); pz = bankfn('pizz', 45, N1 + [m + 12 for m in N1], .6, .25, 112); vb = bankfn('vibe', 11, sorted(set(N1 + [m + 12 for m in N1] + [m for p in MB for _, m, _, _ in p])), 1.2, .35, 96); seq(s, 'pizz', pz, AA, RF); seq(s, 'vibe', vb, AA, RF, vel=.9); seq(s, 'rub', rubber, AA, RF, gate=.7, scoop=2.5, idx=2.2, tau=.05, d=.16, su=.1); seq(s, 'pizz8', pz, A1[4:] + A2, RF, 12, .6)
cn = bankfn('clar', 71, sorted({m - 12 for m in N1} | {m for p in MB for _, m, _, _ in p} | {m - 12 for p in MB for _, m, _, _ in p}), 1.4, .07, 98, .012); seq(s, 'clar', cn, A2, RF, -12, .9, .8)
nt = [((b - 8) * 16 + st, ln * .97, m, v) for b in B for st, m, ln, v in MB[b % 8]]; s.put('tune', whistle(nt, int(32 * s.spb), s.spb, harm=(1, .22, .1, .04), breath=.09, glide=.03, vibr=.24), 8, 0); seq(s, 'clar', cn, B, MB, -12, .75, .92)
glk = bankfn('glk', 9, [84, 86, 88, 89, 91, 93, 94, 96], .6, .4, 90)
for b, ns in ((3, (89, 93, 96)), (7, (88, 91, 94)), (19, (89, 93, 96)), (11, (88, 91, 96)), (13, (88, 91, 94))): [s.put('glk', glk(m, .3, .8), b, 9.5 + i * .75) for i, m in enumerate(ns)]
s.put('slide', slidewh(84, 65, s.sec(3), .6, ease=1.2), 6, 13, .8); s.put('slide', slidewh(65, 89, s.sec(5), .7), 15, 4.5, .9)
for b, st in ((0, 15), (4, 15), (9, 15), (13, 7), (16, 15), (20, 15)): s.put('pops', pop(540), b, st, 1.); s.put('pops', pop(740), b, st + .5, .7)
cr = smp('drum_splash_soft', 0, 700, 12000, .6); rv = smp('drum_cymbal_open', 0, 1200, 11000, None, None, 1., True)
for b in (0, 8, 16): s.put('fx', cr, b, 0, .8); s.put('fx', rv, b, -len(rv) / s.spb * 4, .35)

d = Desk(s); T = s.t
d.add('kick', T['kick'], -20); d.add('upr', s.fx(flt(T['upr'], 60), pb.Compressor(-20, 3, 8, 110), pb.HighShelfFilter(1800, 3, .7)), -18.5, room=-15); d.add('sub', flt(T['sub'], None, 500), -23, duck=.35, T=.14)
d.add('snap', T['snap'], -23, room=-7, hall=-10); d.add('brush', T['brush'], -31, room=-9); d.add('shk', pan(T['shk'].mean(1), -.35), -33); d.add('rim', pan(T['rim'].mean(1), .4), -31, room=-8); d.add('tri', pan(T['tri'].mean(1), -.5), -37, hall=-9)
d.add('bonk', T['bonk'], -20.5, room=-8, hall=-15); d.add('rh', s.fx(T['rh'], pb.HighpassFilter(150), pb.PeakFilter(400, -2, .8), pb.Chorus(.9, .18, 8, 0, .3)), -23.5, hall=-12, room=-11); d.add('pad', flt(T['pad'], 180, 2600), -30, hall=-9)
d.add('pizz', s.fx(T['pizz'], pb.HighpassFilter(160), pb.HighShelfFilter(2500, 4, .7)), -20.5, room=-9, hall=-12); d.add('vibe', s.fx(T['vibe'], pb.Chorus(4.6, .1, 6, 0, .2)), -22.5, hall=-10, echo=-14); d.add('rub', flt(T['rub'], 200), -25.5, room=-10); d.add('pizz8', pan(T['pizz8'].mean(1), .35), -28, room=-8, hall=-10); d.add('clar', pan(T['clar'].mean(1), -.3), -24.5, room=-8, hall=-11)
d.add('tune', s.fx(T['tune'], pb.Chorus(1.1, .12, 8, 0, .25)), -20.5, hall=-9, echo=-13); d.add('glk', pan(T['glk'].mean(1), .45), -32, hall=-7); d.add('slide', T['slide'], -27, hall=-8, room=-9); d.add('pops', pan(T['pops'].mean(1), .5), -32, room=-9); d.add('fx', T['fx'], -33, hall=-9)
y = d.mix('f3', rt=1.5, hallg=-3, hallduck=.15, lufs=-15., high=3.5, pres=3.5); picture('f3', y, 24, (4, 8, 16))
