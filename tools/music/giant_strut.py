# 2. Giant Strut: cheeky funk. 104 beats a minute, G. A quacking synth struts, trips, and bonks its head twice.
from fun import *
s = Song(104, 24, .60, 32); R = range; A1, B, A2 = [*R(0, 8)], [*R(8, 16)], [*R(16, 24)]; AA = A1 + A2
E4, G4, Gs4, A4, Bb4, B4, C5, Cs5, D5, E5, F5, Fs5, G5, Gs5, A5, B5 = 64, 67, 68, 69, 70, 71, 72, 73, 74, 76, 77, 78, 79, 80, 81, 83
b1_ = [(0, D5, 1, 1), (2, D5, .9, .8), (3, E5, 2, 1), (6, D5, .9, .8), (7, B4, 2, .95), (10, G4, 1.6, .9)]
RF = [b1_, [(0, A4, 1, 1), (2, A4, .9, .8), (3, B4, 3, 1), (7, G4, 3, .95)], [(0, D5, 1, .95), (2, E5, .9, .8), (3, G5, 2, 1), (6, E5, .9, .8), (7, D5, 2, .95), (10, Bb4, 1.6, .9), (12, C5, 1, .85), (14, D5, 1, .85)], [(0, E5, 1, 1), (2, D5, .9, .8), (3, C5, 3, 1), (7, A4, 3, .95)],
      b1_, [(0, Gs4, 1, 1), (2, B4, .9, .8), (3, D5, 2, 1), (6, B4, .9, .8), (7, Gs4, 2, .95), (10, E4, 1.6, .9)], [(0, Cs5, 1, .95), (2, E5, .9, .8), (3, G5, 2, 1), (6, E5, .9, .8), (8, Fs5, 1, .95), (10, E5, .9, .8), (11, C5, 2, .95), (14, A4, 1.4, .85)], [(0, G4, 1, .95), (2, B4, .9, .85), (3, D5, .9, .95), (4, G5, 4, 1)]]
BK = [0, 1, 3, 4, 5, 7]
G7, C9, E7, A7, D7 = (43, (65, 71, 74)), (36, (64, 70, 74)), (40, (62, 68, 71)), (45, (61, 67, 69)), (38, (60, 66, 69))
CA = [G7, G7, C9, C9, G7, E7, A7, G7]; LA = [[(0, c)] for _, c in CA]; LA[6] = [(0, A7[1]), (8, D7[1])]; sour('riff', RF, LA); CB = [C9, (37, (64, 67, 70)), (38, (62, 67, 71)), E7, A7, D7, G7, D7]
MB = [[(0, E5, 3, .95), (3, G5, 3, .9), (6, E5, 2, .8), (8, C5, 3, .9), (11, D5, 1, .7), (12, E5, 3, .9)], [(0, E5, 3, .9), (3, G5, 3, .9), (6, E5, 2, .8), (8, Cs5, 4, .95), (12, Bb4, 3, .85)], [(0, D5, 3, .9), (3, G5, 3, .9), (6, B5, 5, 1), (12, A5, 1.6, .85), (14, G5, 1.6, .8)], [(0, Gs5, 3, .95), (3, E5, 3, .85), (6, D5, 5, .95), (12, B4, 3, .85)],
      [(0, Cs5, 3, .9), (3, E5, 3, .9), (6, G5, 5, 1), (12, Fs5, 1.6, .85), (14, E5, 1.6, .8)], [(0, Fs5, 3, .95), (3, D5, 3, .85), (6, C5, 5, .95), (12, A4, 3, .85)], [(0, B4, 1, .9), (2, D5, .9, .8), (3, G5, 3, 1), (8, G4, 1, .8), (10, A4, .9, .8), (11, B4, .9, .85), (12, C5, 1, .85), (13, Cs5, .9, .85), (14, D5, 1.4, .95)], [(0, Fs5, 1, 1), (2, D5, .9, .85), (3, C5, .9, .9), (4, A4, 3, 1)]]
sour('middle', MB, [[(0, c)] for _, c in CB])

K = thump('bd_haus', 0, 6000, 2.6, .12); kicks(s, K, AA, ['x..x....x.x.....'] * 2 + ['x..x....x.x....o', 'x..x....x.x.....'] * 1); kicks(s, K, B[:-1], 'x..x....x.x..o..'); kicks(s, K, [15], 'x.oxx...........')
sn = [smp('drum_snare_hard', x, 140, 10000, .16) for x in (0, .3)]; s2 = smp('sn_dolf', 0, 200, 9000, .12); cl = [clap(1550, .09) for _ in R(4)]; gh = [smp('drum_snare_soft', x, 250, 9000, .055) for x in (1, 1.5)]
for b in AA: p = '....x...........' if b % 8 in BK else '....x.......x...'; beat(s, 'snare', sn, [b], p); beat(s, 'snare', s2, [b], p, .5); beat(s, 'clap', cl, [b], p, .8)
beat(s, 'snare', sn, B[:-1], '....x.......x...'); beat(s, 'clap', cl, B[:-1], '....x.......x...', .7); beat(s, 'ghost', gh, AA + B[:-1], '.......-.-.....-', 1.)
hc = [smp('drum_cymbal_closed', x, 6000, 15000, .04) for x in (0, .4)]; ho = smp('drum_cymbal_open', 2, 5000, 14000, .11, .24); beat(s, 'hat', hc, AA + B[:-1], 'x-xox-xox-xox-x.', .75); beat(s, 'hat', ho, AA + B[:-1], ['...............x', '................'], .5)
beat(s, 'cow', smp('drum_cowbell', 0, 400, 9000, .09), A2, 'x...x...x.......', .9); P = gm(0, [54, 60, 61, 69, 70, 73, 74], .3, 100, True); beat(s, 'tamb', P[54], A2 + B[:-1], '....x.......x...', .8); beat(s, 'guiro', P[73], AA, '..............x.', 0.)
h1, h2 = bonk(587), bonk(392)
for b in AA:
    if b % 8 in BK: s.put('bonk', pan(h1.mean(1), -.18), b, 12, 1., 0); s.put('bonk', pan(h2.mean(1), .18), b, 14, 1.1, 0)

def bl(r): return [(0, r, 1.7, 1), (3, r, .8, .7), (4, r + 12, .6, .95), (6, r + 10, .9, .7), (7, r + 12, .7, .85), (8, r, 1.6, .95), (10, r + 3, .9, .8), (11, r + 4, .9, .95)]
BA = [bl(43 - 12), bl(43 - 12), bl(36)[:-2] + [(10, 39, .9, .8), (11, 40, .9, .9), (13, 43, .8, .8), (14, 45, 1.4, .9)], bl(36), bl(43 - 12), bl(40), [(0, 45, 1.7, 1), (3, 45, .8, .7), (4, 57, .6, .95), (6, 43, 1.2, .8), (8, 38, 1.6, 1), (10, 38, .8, .75), (11, 50, .7, .95), (13, 41, .8, .8), (14, 42, 1.4, .9)], [(0, 43, 1, 1), (2, 47, .9, .85), (3, 50, .9, .95), (4, 55, 2, 1), (8, 31, 2.4, 1)]]
BB = [[(0, r, 2.4, 1), (3, r, .8, .65), (4, r + 12, .7, .9), (7, r + 12, .7, .75), (8, r, 1.6, .95), (11, f, .9, .8), (12, f, 1.4, .85), (15, n, .8, .75)] for r, f, n in ((36, 43, 36), (37, 43, 37), (38, 43, 39), (40, 47, 44), (45, 40, 41), (38, 45, 42))] + [[(0, 43, 1, 1), (2, 47, .9, .85), (3, 50, 2, .95), (8, 43, 1, .85), (10, 45, .9, .8), (11, 47, .9, .85), (12, 48, 1, .85), (13, 49, .9, .85), (14, 50, 1.4, .95)], [(0, 50, 1, 1), (2, 48, .9, .85), (3, 45, .9, .9), (4, 38, 3, 1)]]
sb = bankfn('slapb', 36, sorted({m for p in BA + BB for _, m, _, _ in p}), .7, .05, 112)
for bars, pt in ((AA, BA), (B, BB)): seq(s, 'sub', bass, bars, pt, growl=.4, tau=.12, r=.04); seq(s, 'slap', sb, bars, pt); seq(s, 'mb', saws, bars, pt, n=1, det=0, c0=2600, c1=380, tau=.06, q=1.8, a=.002, d=.14, su=.3, r=.04, width=0, key=.2, drive=.9)

# the riff: quack, with a muted-guitar knock under it; in the last part brass and a saxophone join
seq(s, 'lead', quack, AA, RF, vel=1., gate=.92, body=1.5); seq(s, 'lead8', quack, A2, RF, 12, .6, .8, pw=.5, f=(700, 1500, 1000)); seq(s, 'knock', rubber, AA, RF, gate=.8, scoop=3, idx=3.2, tau=.06, d=.14, su=.15)
br = brassfn(sorted(set(R(52, 84)))); sx = bankfn('bari', 67, sorted({m - 12 for p in RF for _, m, _, _ in p}), .8, .05, 110); seq(s, 'sax', sx, A2, RF, -12, .9, .85)
TH = {D5: B4, E5: C5, B4: G4, G4: 62, A4: 65, G5: D5, Bb4: G4, C5: A4, Gs4: 62, E4: 59, Cs5: G4, Fs5: C5}; H = [[(st, TH[m], ln, v) for st, m, ln, v in p] for p in RF]; seq(s, 'brass', br, A2, H, gate=.8, vel=.8)
for b, st, ch, f in ((1, 11, G7, 0), (3, 11, C9, 0), (5, 11, E7, 0), (7, 8, G7, 7), (17, 11, G7, 0), (19, 11, C9, 0), (21, 11, E7, 0), (23, 8, G7, 7)): [s.put('stab', br(m, s.sec(2.4 if f else .8), .95, fall=f), b, st) for m in ch[1]]
for b in B[:-2]: [s.note('stab', br, b, st, m, .8, v) for st, v in ((2, .7), (10, .8)) for m in CB[b % 8][1]]

# clavinet through a wah pedal, scratching along; the whistled tune in the middle
cv = bankfn('clav', 7, sorted({m for _, c in CA + CB for m in c}), .4, .04, 110); comp2(s, 'clav', cv, AA, LA, [[(0, .7, .9), (2, .4, .5), (3, .6, .8), (6, .5, .7), (7, .5, .6), (9, .4, .5), (10, .7, .9)], [(0, .7, .9), (3, .6, .8), (4, .4, .5), (6, .6, .8), (9, .5, .6), (10, .5, .7)]]); comp(s, 'clav', cv, B[:-2], CB, [(0, .7, .9), (2, .5, .7), (3, .6, .8), (6, .5, .8), (7, .4, .5), (9, .5, .7), (10, .6, .9), (12, .5, .6), (14, .6, .8)])
nt = [((b - 8) * 16 + st, ln * .96, m, v) for b in B for st, m, ln, v in MB[b % 8]]; s.put('tune', whistle(nt, int(32 * s.spb), s.spb, harm=(1, .32, .14, .07), breath=.08, glide=.024, vibr=.24), 8, 0)
xy = bankfn('xyl', 13, sorted({m + 12 for p in MB for _, m, _, _ in p}), .5, .3, 105); seq(s, 'xyl', xy, B, MB, 12, .8); org = bankfn('org', 17, sorted({m for _, c in CA + CB for m in c}), 2.4, .08)
for b in B[:-2]: [s.note('org', org, b, 0, m, 14, .7) for m in CB[b % 8][1]]
tumble(s, 'toms', 15, 8, 7, 1, 1.); s.put('slide', slidewh(62, 86, s.sec(5.5), .8), 15, 8.5); s.put('bonk', h2, 15, 15, .9); s.put('slide', slidewh(86, 60, s.sec(3.4), .7, ease=1.2), 6, 12.2, .7)
for b, st in ((1, 15), (3, 15), (9, 7), (11, 15), (17, 15), (19, 15)): s.put('pops', pop(540), b, st, 1.); s.put('pops', pop(760), b, st + .5, .7)
cr = smp('drum_splash_hard', 0, 500, 13000, .5); rv = smp('drum_cymbal_open', 0, 900, 12000, None, None, 1., True)
for b in (0, 8, 16): s.put('fx', cr, b, 0, .9); s.put('fx', rv, b, -len(rv) / s.spb * 4, .45)

d = Desk(s); T = s.t
d.add('kick', T['kick'], -17); d.add('sub', s.fx(T['sub'], pb.LowpassFilter(900), pb.Compressor(-18, 3, 8, 110)), -19.5, duck=.4, T=.14); d.add('mb', flt(T['mb'], 110, 2800), -25, duck=.25, T=.14); d.add('slap', s.fx(flt(T['slap'], 80), pb.Compressor(-20, 4, 4, 90), pb.HighShelfFilter(2500, 5, .7)), -21.5, room=-16)
d.add('snare', T['snare'], -21.5, room=-9); d.add('clap', T['clap'], -25, room=-8, hall=-13); d.add('ghost', T['ghost'], -32, room=-10); d.add('hat', T['hat'], -30); d.add('cow', pan(T['cow'].mean(1), .35), -31, room=-10); d.add('tamb', pan(T['tamb'].mean(1), .4), -31, room=-10)
d.add('bonk', T['bonk'], -18.5, room=-9, hall=-18)
d.add('lead', s.fx(T['lead'], pb.HighpassFilter(200), pb.PeakFilter(1500, 1.5, .7), pb.Chorus(1.1, .06, 6, 0, .15)), -18., room=-11, hall=-16, echo=-17); d.add('lead8', pan(T['lead8'].mean(1), .3), -28.5, room=-9, hall=-12); d.add('knock', flt(T['knock'], 200), -22, room=-11)
d.add('sax', pan(T['sax'].mean(1), -.25), -25.5, room=-8); d.add('brass', s.fx(T['brass'], pb.HighpassFilter(180), pb.HighShelfFilter(3000, 2.5, .7)), -28, room=-7, hall=-13); d.add('stab', s.fx(flt(T['stab'], 200), pb.Compressor(-20, 3, 3, 90), pb.HighShelfFilter(3000, 2.5, .7)), -23.5, room=-7, hall=-11)
d.add('clav', pan(wah(flt(T['clav'], 150), 420, 2900).mean(1), -.35), -27.5, room=-11); d.add('tune', s.fx(T['tune'], pb.Chorus(1.1, .12, 8, 0, .25)), -20.5, hall=-10, echo=-13); d.add('xyl', pan(T['xyl'].mean(1), .25), -27.5, hall=-11, room=-9); d.add('org', s.fx(T['org'], pb.HighpassFilter(220), pb.Chorus(5.2, .15, 6, 0, .35)), -29, room=-9)
d.add('toms', T['toms'], -21, room=-9); d.add('slide', T['slide'], -25, hall=-9, room=-9); d.add('pops', pan(T['pops'].mean(1), .5), -31, room=-9); d.add('fx', T['fx'], -31, hall=-10)
y = d.mix('f2', rt=1.1, hallg=-4, hallduck=.2, high=2.5, pres=3.0); picture('f2', y, 24, (4, 8, 16))
