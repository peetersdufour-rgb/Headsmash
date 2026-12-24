# 1. Bonk Parade: a bouncy party tune. 122 beats a minute, C major with a cheeky D7. The riff: three steps up, one long note, bonk bonk.
from fun import *
s = Song(122, 24, .535, 31); R = range; A1, B, A2 = [*R(0, 8)], [*R(8, 16)], [*R(16, 24)]; AA = A1 + A2
G4, Gs4, A4, B4, C5, D5, E5, F5, Fs5, G5, Ab5, A5, B5, C6 = 67, 68, 69, 71, 72, 74, 76, 77, 78, 79, 80, 81, 83, 84
RF = [[(0, G4, 2, 1), (3, G4, 1.5, .8), (5, A4, 1.5, .85), (7, C5, 4, 1)], [(0, Fs5, 2, 1), (3, E5, 1.5, .8), (5, D5, 1.5, .85), (7, A4, 4, 1)],
      [(0, A4, 2, 1), (3, A4, 1.5, .8), (5, C5, 1.5, .85), (7, F5, 2.4, 1), (10, E5, 1.4, .85), (12, D5, 1.4, .9), (14, C5, 1.4, .8)], [(0, D5, 2, 1), (3, B4, 1.5, .8), (5, G4, 1.5, .85), (7, C5, 4, 1)],
      [(0, G4, 2, 1), (3, G4, 1.5, .8), (5, A4, 1.5, .85), (7, C5, 4, 1)], [(0, Fs5, 2, 1), (3, E5, 1.5, .8), (5, D5, 1.5, .85), (7, A4, 4, 1)],
      [(0, A5, 2, 1), (3, G5, 1.5, .8), (5, F5, 1.5, .85), (7, Ab5, 4, 1), (12, G5, 1.4, .8), (14, F5, 1.4, .8)], [(0, G5, 2, 1), (3, E5, 1.5, .8), (5, D5, 1.5, .85), (7, C5, 4, 1)]]
BK = [0, 1, 3, 4, 5, 7]   # the bars of the riff that end in a bonk bonk
CA = [(36, (64, 67, 72)), (38, (66, 69, 72)), (41, (65, 69, 72)), (43, (65, 67, 71)), (36, (64, 67, 72)), (38, (66, 69, 72)), (41, (65, 69, 72)), (43, (65, 67, 71))]
CB = [(45, (60, 64, 67, 69)), (38, (60, 62, 66, 69)), (43, (59, 62, 66, 67)), (40, (59, 62, 64, 68)), (45, (60, 64, 67, 69)), (38, (60, 62, 66, 69)), (41, (60, 64, 65, 69)), (43, (59, 62, 65, 67))]
MB = [[(0, E5, 3, .95), (3, D5, 3, .8), (6, C5, 4, 1), (11, A4, 2, .75), (14, C5, 2, .8)], [(0, D5, 3, .95), (3, C5, 3, .8), (6, A4, 7, 1), (14, A4, 1.6, .75)], [(0, B4, 3, .9), (3, D5, 3, .85), (6, G5, 5, 1), (12, Fs5, 1.8, .8), (14, E5, 1.8, .8)], [(0, D5, 3, .95), (3, B4, 3, .8), (6, Gs4, 8, 1)],
      [(0, A4, 3, .9), (3, C5, 3, .85), (6, E5, 4, 1), (11, G5, 2, .85), (14, E5, 1.8, .8)], [(0, Fs5, 3, .95), (3, A5, 3, .9), (6, Fs5, 5, 1), (12, E5, 1.8, .8), (14, D5, 1.8, .8)], [(0, C5, 3, .9), (3, F5, 3, .9), (6, A5, 5, 1), (12, G5, 1.8, .85), (14, F5, 1.8, .85)], [(0, G5, 1.8, 1), (2, F5, 1.8, .85), (4, D5, 1.8, .85), (6, B4, 2, .9)]]
C_, Fm = (64, 67, 72), (65, 68, 72); LA = [[(0, c)] for _, c in CA]; LA[3] = [(0, CA[3][1]), (7, C_)]; LA[7] = [(0, CA[7][1]), (7, C_)]; LA[6] = [(0, CA[6][1]), (7, Fm)]; LB = [[(0, c)] for _, c in CB]
sour('riff', RF, LA); sour('middle', MB, LB)

# drums: a funky kick, claps, and on the last beat the two bonks in place of the clap
K = thump('bd_haus', 1, 6500, 2.4, .12); kicks(s, K, A1, ['x......o..x.....'] * 2 + ['x......o..x...o.', 'x......o..x.....']); kicks(s, K, B, 'x.....o.x..o..o.'); kicks(s, K, A2, ['x..o...x..x.o...'] * 2 + ['x..o...x..x...o.', 'x..o...x..x.o...'])
sn = [smp('sn_generic', x, 160, 9000, .13) for x in (1, 1.3)]; cl = [clap(1650, .08) for _ in R(4)]; gh = [smp('drum_snare_soft', 2, 250, 9000, .06)]
for b in AA: p = '....x...........' if b % 8 in BK else '....x.......x...'; beat(s, 'clap', cl, [b], p, .9); beat(s, 'snare', sn, [b], p, .8)
beat(s, 'clap', cl, B[:-1], '....x.......x...', .8); beat(s, 'snare', sn, B[:-1], '....x.......x..-', .7); beat(s, 'snare', gh, AA + B[:-1], '.......-.-.....,', .7)
hc = [smp('drum_cymbal_closed', x, 6000, 15000, .035) for x in (0, .5)]; ho = smp('drum_cymbal_open', 3, 5000, 14000, .08, .18); beat(s, 'hat', hc, AA + B[:-1], 'x-o-x-o-x-o-x-oo', .7); beat(s, 'hat', ho, A2, '..x...x...x...x.', .45)
P = gm(0, [54, 56, 60, 61, 67, 68, 70, 73, 74, 76, 77], .3, 100, True); beat(s, 'tamb', P[54], A1[4:] + A2, '..x...x...x...x.', .8); beat(s, 'bongo', P[60], B[:-1], '..x..x....x..x..', .8); beat(s, 'bongo', P[61], B[:-1], 'x......x.......x', .8); beat(s, 'shk', [shaker(1, b) for b in (.9, 1)], AA + B[:-1], 'o-x-o-x-o-x-o-x-')
b1, b2 = bonk(784 * .75), bonk(392 * 1.02)
for b in AA:
    if b % 8 in BK: s.put('bonk', pan(b1.mean(1), -.18), b, 12, 1., 0); s.put('bonk', pan(b2.mean(1), .18), b, 14, 1.1, 0)
bc = [clap(1500, .11), clap(1750, .1)]   # hands clap along with the bonks
for b in A2:
    if b % 8 in BK: s.put('crowd', bc[0], b, 12, 1., .001); s.put('crowd', bc[1], b, 14, .9, .001)

# bass: bounces between the octaves, and is quiet while it bonks
def bl(r, f, x=()): return [(0, r, 1.6, 1), (2, r + 12, .7, .55), (3, r, 1, .85), (5, f, 1.2, .85), (7, r, 2.2, 1), (10, r + 12, .8, .6), *x]
BA = [bl(36, 43, [(11, 46, .8, .5)]), bl(38, 45, [(11, 48, .8, .5)]), [(0, 41, 1.6, 1), (2, 53, .7, .55), (3, 41, 1, .85), (5, 48, 1.2, .85), (7, 41, 1.6, 1), (9, 53, .7, .55), (10, 41, 1.2, .85), (12, 42, 1.4, .9), (14, 43, 1.4, .95)], [(0, 43, 1.6, 1), (2, 55, .7, .55), (3, 43, 1, .85), (5, 47, 1.2, .85), (7, 48, 2.4, 1), (10, 43, .9, .6), (11, 36, .9, .8)],
      bl(36, 43, [(11, 46, .8, .5)]), bl(38, 45, [(11, 48, .8, .5)]), [(0, 41, 1.6, 1), (2, 53, .7, .55), (3, 41, 1, .85), (5, 48, 1.2, .85), (7, 44, 2.4, 1), (10, 56, .8, .6), (12, 44, 1.4, .9), (14, 43, 1.4, .9)], [(0, 43, 1.6, 1), (2, 55, .7, .55), (3, 43, 1, .85), (5, 47, 1.2, .85), (7, 48, 2.4, 1), (10, 36, 1.6, .9)]]
BB = [[(0, r, 2.4, 1), (4, r + 12, .8, .6), (6, r + 7 if r < 43 else r - 5, 1.4, .8), (8, r, 2, .95), (11, r, 1, .7), (12, r + 12, .8, .6), (14, r + 7 if r < 43 else r - 5, 1.4, .8)] for r, _ in CB]; BB[7] = [(0, 43, 1.6, 1), (2, 41, 1.6, .9), (4, 38, 1.6, .9), (6, 35, 1.8, 1)]
sb = bankfn('slapb', 36, sorted({m for p in BA + BB for _, m, _, _ in p}), .7, .05, 105)
for nm, bars, pt in (('A', AA, BA), ('B', B, BB)): seq(s, 'sub', bass, bars, pt, growl=.4, tau=.14, r=.04); seq(s, 'slap', sb, bars, pt); seq(s, 'mb', saws, bars, pt, n=1, det=0, c0=2200, c1=420, tau=.07, q=1.4, a=.002, d=.16, su=.35, r=.04, width=0, key=.2, drive=.8)

# the riff: a rubbery whistle with a knock on every note, then a xylophone on top, then the brass
def lead(bars, M, tr=0, **k): nt = [((b - bars[0]) * 16 + st, ln * .96, m + tr, v) for b in bars for st, m, ln, v in M[b % 8]]; return whistle(nt, int(len(bars) * 4 * s.spb), s.spb, **k)
W = dict(harm=(1, .42, .2, .1, .05, .03), breath=.05, glide=.016, vibr=.16)
s.put('lead', lead(A1, RF, **W), 0, 0); s.put('lead', lead(A2, RF, **W), 16, 0); seq(s, 'knock', rubber, AA, RF, gate=.8, scoop=4, idx=3., tau=.07, d=.16, su=.2); seq(s, 'knock', quack, AA, RF, gate=.75, vel=.55, scoop=-1.5)
xy = bankfn('xyl', 13, sorted({m + 12 for p in RF + MB for _, m, _, _ in p}), .5, .3, 110); seq(s, 'xyl', xy, A1[4:] + A2, RF, 12); br = brassfn(sorted({m for p in RF for _, m, _, _ in p} | {m for _, c in CA for m in c} | {m + 12 for m in (55, 57, 59)} | set(R(52, 75))))
seq(s, 'brass', br, A2, RF, gate=.8, vel=.9); TH = {G4: 64, A4: 65, C5: G4, Fs5: C5, E5: C5, D5: B4, F5: C5, B4: G4, A5: F5, G5: D5, Ab5: F5}; H = [[(st, TH[m], ln, v) for st, m, ln, v in p] for p in RF]; seq(s, 'brass2', br, A2, H, gate=.8, vel=.75)
for b in A1[4:]:   # the brass answers in the first part
    if b % 8 != 7: [s.note('stab', br, b, 10, m, 1.1, .85) for m in at_step(LA[b % 8], 10)]
for b, f in ((3, 0), (7, 0)): [s.put('stab', br(m, s.sec(3), .95, fall=9), b, 7) for m in (60, 64, 67, 72)] if b == 7 else None

# the middle: a whistled tune over a rolling marimba
s.put('tune', lead(B, MB, harm=(1, .3, .12, .06), breath=.08, glide=.028, vibr=.22), 8, 0); seq(s, 'tune2', quack, B, MB, -12, .55, .9, f=(420, 1100, 800), scoop=-1.)
mar = bankfn('mar', 12, sorted({m + k for _, c in CB for m in c for k in (0, 12)}), .5, .3)
AR = [[(i, (sorted(c) * 2)[(0, 2, 1, 3, 2, 1, 3, 2)[i % 8]] + (12 if i % 8 in (3, 6) else 0), 1, .95 if i % 4 == 0 else .65) for i in R(16)] for _, c in CB]; AR[7] = AR[7][:8]; seq(s, 'mar', mar, B, AR)
org = bankfn('org', 17, sorted({m for L in LA + LB for _, c in L for m in c}), 1.6, .06); comp2(s, 'org', org, A1[4:] + A2, LA, [(2, .8, .8), (6, .8, .8), (10, .8, .7)]); comp(s, 'org', org, B[:-1], CB, [(2, .9, .9), (6, .9, .9), (10, .9, .9), (14, .9, .9)])
gu = bankfn('mute', 28, sorted({m for L in LA + LB for _, c in L for m in c}), .3, .05, 100); comp2(s, 'gtr', gu, AA, LA, [(0, .6, .8), (3, .5, .6), (4, .5, .9), (6, .5, .6), (8, .5, .8), (9, .5, .5), (11, .5, .8)], strum=.04)

# the stumble at the end of the middle part, and the little things
tumble(s, 'toms', 15, 8, 6, 1, 1.); s.put('slide', slidewh(67, 91, s.sec(6), .8), 15, 8.5); s.put('bonk', b1, 15, 14, 1.); tumble(s, 'toms', 23, 8, 4, 1, .8); s.put('slide', slidewh(84, 62, s.sec(3.6), .6, ease=1.2), 3, 11.5, .6)
for b, st in ((2, 15), (6, 15), (18, 15), (10, 15), (12, 7)): s.put('pops', pop(560), b, st, 1.); s.put('pops', pop(760), b, st + .5, .7)
cr = smp('drum_splash_hard', 0, 500, 13000, .5); rv = smp('drum_cymbal_open', 0, 900, 12000, None, None, 1., True)
for b in (0, 8, 16): s.put('fx', cr, b, 0, .9)
for b in (8, 16, 24): s.put('fx', rv, b % 24, -len(rv) / s.spb * 4, .5)

d = Desk(s); T = s.t
d.add('kick', T['kick'], -16.5); d.add('sub', s.fx(T['sub'], pb.LowpassFilter(900), pb.Compressor(-18, 3, 8, 110)), -19, duck=.45, T=.16); d.add('mb', flt(T['mb'], 110, 2600), -24.5, duck=.3, T=.16); d.add('slap', s.fx(flt(T['slap'], 80), pb.Compressor(-20, 4, 4, 90), pb.HighShelfFilter(2500, 4, .7)), -23, room=-16)
d.add('clap', T['clap'], -23, hall=-12, room=-7); d.add('snare', T['snare'], -24, room=-9); d.add('hat', T['hat'], -31.5); d.add('shk', pan(T['shk'].mean(1), -.35), -32); d.add('tamb', pan(T['tamb'].mean(1), .4), -31, room=-10); d.add('bongo', pan(T['bongo'].mean(1), .3), -27, room=-8)
d.add('bonk', T['bonk'], -18.5, room=-9, hall=-18); d.add('crowd', T['crowd'], -23.5, room=-7, hall=-9)
d.add('lead', s.fx(T['lead'], pb.PeakFilter(1800, 2, .7), pb.Chorus(1.3, .1, 7, 0, .22)), -20.5, hall=-13, echo=-15); d.add('knock', flt(T['knock'], 220), -22.5, room=-10, hall=-14); d.add('xyl', pan(T['xyl'].mean(1), .22), -27.5, hall=-11, room=-9)
d.add('brass', s.fx(T['brass'], pb.HighpassFilter(180), pb.Compressor(-20, 3, 5, 90), pb.HighShelfFilter(3000, 2.5, .7)), -22.5, room=-7, hall=-13); d.add('brass2', pan(flt(T['brass2'], 180).mean(1), -.4), -26, room=-7, hall=-13); d.add('stab', s.fx(flt(T['stab'], 200), pb.HighShelfFilter(3000, 2, .7)), -25, room=-7, hall=-11)
d.add('tune', s.fx(T['tune'], pb.Chorus(1.1, .12, 8, 0, .25)), -21, hall=-9, echo=-12); d.add('tune2', pan(T['tune2'].mean(1), -.25), -26.5, room=-9, hall=-12); d.add('mar', s.fx(T['mar'], pb.HighpassFilter(200), pb.HighShelfFilter(2500, 2, .7)), -24.5, hall=-11, room=-10)
d.add('org', s.fx(T['org'], pb.HighpassFilter(220), pb.PeakFilter(500, -2, .8), pb.Chorus(4.5, .12, 6, 0, .3)), -28, room=-9); d.add('gtr', wah(flt(T['gtr'], 200), 500, 2600), -28.5, room=-10); d.add('toms', T['toms'], -21, room=-9); d.add('slide', T['slide'], -25, hall=-9, room=-9); d.add('pops', pan(T['pops'].mean(1), .5), -31, room=-9); d.add('fx', T['fx'], -31, hall=-10)
y = d.mix('f1', rt=1.3, hallg=-4, hallduck=.2, high=2.5, pres=3.0); picture('f1', y, 24, (4, 8, 16))
