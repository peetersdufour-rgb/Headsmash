# 2. Daydream: a soft piano and a dusty, lazy beat. 82 beats a minute, F major. The riff: a note that falls in two small steps, each time a little deeper.
from warm import *
s = Song(82, 24, .59, 42); R = range; A1, B, A2 = [*R(0, 8)], [*R(8, 16)], [*R(16, 24)]; AA = A1 + A2
D4, Eb4, E4, F4, Fs4, G4, A4, Bb4, B4, C5, Cs5, D5, Eb5, E5, F5 = 62, 63, 64, 65, 66, 67, 69, 70, 71, 72, 73, 74, 75, 76, 77
LA = [[(0, (52, 55, 57, 60))], [(0, (50, 55, 58)), (8, (49, 55, 58))], [(0, (52, 53, 57, 60))], [(0, (51, 55, 58, 62)), (8, (51, 55, 57, 62))], [(0, (50, 53, 57, 60))], [(0, (48, 52, 55, 59)), (8, (48, 51, 54, 57))], [(0, (53, 57, 58, 62))], [(0, (53, 57, 58, 62)), (8, (52, 55, 58, 61))]]
LB = [[(0, (50, 53, 57, 60))], [(0, (49, 53, 55, 60))], [(0, (48, 52, 55, 59))], [(0, (48, 51, 54, 57))], [(0, (53, 57, 58, 62))], [(0, (52, 57, 58, 62))], [(0, (52, 55, 57, 60))], [(0, (53, 58, 62)), (8, (52, 55, 58, 61))]]
RF = [[(0, C5, 2.9, 1), (3, A4, 1, .72), (4, G4, 7, .88), (12, A4, 1.9, .7), (14, C5, 1.9, .78)], [(0, D5, 2.9, 1), (3, Bb4, 1, .72), (4, G4, 3.9, .85), (8, Cs5, 2.9, .95), (11, Bb4, 1, .7), (12, G4, 3.9, .82)], [(0, A4, 2.9, .95), (3, F4, 1, .7), (4, E4, 7, .85), (12, F4, 1.9, .68), (14, A4, 1.9, .76)], [(0, Bb4, 2.9, .98), (3, G4, 1, .7), (4, Eb4, 3.9, .82), (8, A4, 2.9, .92), (11, G4, 1, .7), (12, D4, 3.9, .8)],
      [(0, C5, 2.9, 1), (3, A4, 1, .72), (4, F4, 7, .85), (12, A4, 1.9, .7), (14, C5, 1.9, .8)], [(0, E5, 2.9, 1), (3, C5, 1, .75), (4, G4, 3.9, .85), (8, Fs4, 1.9, .75), (10, A4, 1.9, .8), (12, C5, 1.9, .86), (14, Eb5, 1.9, .92)], [(0, D5, 5.7, 1), (6, Bb4, 1.9, .75), (8, A4, 7, .86)], [(0, G4, 2.9, .86), (3, A4, 1, .7), (4, G4, 3.9, .8), (8, E4, 6, .78)]]
MB = [[(0, D5, 5.7, 1), (6, C5, 1.9, .74), (8, A4, 7, .86)], [(0, Cs5, 5.7, .96), (6, C5, 1.9, .74), (8, G4, 7, .82)], [(0, C5, 5.7, .95), (6, B4, 1.9, .74), (8, G4, 2.9, .82), (11, E4, 4.5, .78)], [(0, Fs4, 2.9, .82), (3, A4, 2.9, .82), (6, C5, 5.7, .95), (12, Eb5, 3.8, .88)], [(0, D5, 2.9, .92), (3, Bb4, 2.9, .8), (6, F5, 5.7, 1), (12, D5, 3.8, .82)], [(0, E5, 5.7, .98), (6, D5, 1.9, .76), (8, A4, 7, .86)], [(0, G4, 3.9, .85), (4, A4, 9, .9)], [(12, G4, 1.9, .66), (14, A4, 1.9, .72)]]
sour('riff', RF, LA); sour('middle', MB, LB)

# the dusty beat: everything soft and a little late, like an old record
K = flt(thump('bd_fat', 0, 1700, 1.6, .02), 35); kicks(s, K, AA, ['x......o..x.....', 'x.....o...x..,..'], .95); kicks(s, K, B[:7], 'x.........o.....', .85); sn = [flt(smp('drum_snare_soft', x, 150, 5000, .15), None, 4500) for x in (-2, -1.6)]; rm = sf2(40, [37, 38, 40], .4, 85, drum=True); rim = [flt(rm[k], 200, 5000) for k in (37,)]; sp = [flt(smp('perc_snap', x, 400, 6000, .1), None, 5000) for x in (-2, -1.6)]
for b in R(24):
    if b == 15: continue
    for st in (4, 12): s.put('snare', sn[engine.rng.integers(2)], b, st + .1, (.95 if b in AA else .55) * J()); s.put('snap', sp[engine.rng.integers(2)], b, st + .12, .8 * J())
beat(s, 'ghost', sn, AA, ['.......,......,.', '.......,.,......'], .6); hc = [smp('drum_cymbal_closed', x, 4000, 8500, .04) for x in (-2, -1.5)]; beat(s, 'hat', hc, AA + B[4:7], ['x.o.x.o.x.o,x.o.', 'x.o,x.o.x.o.x.o,'], .8, .004)
n = s.N; nz = engine.rng.standard_normal(n); cr = np.zeros(n); k = engine.rng.integers(0, n, int(n / SR * 7)); cr[k] = engine.rng.normal(0, 1, len(k)) * engine.rng.random(len(k)) ** 3; s.t['dust'] = pan(flt(cr, 900, 5200) * 9 + flt(nz, 500, 4200, 1) * .012, .1)   # the crackle of a record, very quiet

BA = [[(0, 41, 6.5, 1), (8, 41, 3, .7), (12, 36, 3.5, .72)], [(0, 40, 6.5, 1), (8, 45, 5, .9), (14, 40, 1.8, .6)], [(0, 38, 6.5, 1), (8, 38, 3, .7), (12, 45, 3.5, .7)], [(0, 36, 6.5, 1), (8, 41, 5, .92), (14, 36, 1.8, .62)], [(0, 34, 6.5, 1), (8, 34, 3, .7), (12, 41, 3.5, .7)], [(0, 33, 6.5, 1), (8, 38, 5, .92), (14, 33, 1.8, .6)], [(0, 31, 6.5, 1), (8, 31, 3, .7), (12, 38, 3.5, .72)], [(0, 36, 7, 1), (8, 36, 4, .8), (13, 40, 2.6, .65)]]
BB = [[(0, 34, 10, 1), (12, 41, 3.5, .66)], [(0, 34, 10, 1), (12, 34, 3.5, .6)], [(0, 33, 10, 1), (12, 40, 3.5, .66)], [(0, 38, 10, 1), (12, 33, 3.5, .66)], [(0, 31, 10, 1), (12, 38, 3.5, .66)], [(0, 36, 10, 1), (12, 43, 3.5, .66)], [(0, 41, 10, 1), (12, 36, 3.5, .66)], [(0, 31, 7.5, .9), (8, 36, 7, .85)]]
ub = play('fret', sf2(35, sorted({m for p in BA + BB for _, m, _, _ in p}), 2.4, 88), .1)
for bars, pt in ((AA, BA), (B, BB)): line(s, 'bassg', ub, bars, pt, loose=.04); seq(s, 'sub', bass, bars, pt, h=(1, .3, .1), growl=.4, tau=.2, r=.08)

# the piano plays both hands; in the middle a mellow guitar takes the tune
P1 = play('pl', smooth(grand({m for L in LA + LB for _, c in L for m in c}, 4), (0, -3, -7, -12), 8.), .35); P2 = play('pr', smooth(grand({m for p in RF for _, m, _, _ in p} | {m + 12 for p in RF for _, m, _, _ in p}, 7), (0, -7, -12, -17), 8.), .35)
h1, h2 = [(0, 9.5, .74), (10, 5.5, .52)], [(0, 7.6, .72), (8, 7.6, .64)]; two = [1, 3, 5, 7]; chords(s, 'pl', P1, AA, LA, [h2 if i in two else h1 for i in R(8)], strum=.13); chords(s, 'pl', P1, B, LB, [[(0, 15, .5)]] * 7 + [[(0, 7.6, .5), (8, 7.6, .48)]], strum=.2)
line(s, 'pr', P2, AA, RF, loose=.07); line(s, 'pr8', P2, A2, RF, 12, .42, loose=.09); gt = play('gtr', smooth(sf2(26, sorted({m for p in MB for _, m, _, _ in p}), 2.6, 84, font=FL)), .22); line(s, 'gtr', gt, B, MB, loose=.05)
ep = play('ep', sf2(4, sorted({m for L in LA + LB for _, c in L for m in c}), 3., 66, font=FL), .3, .006); chords(s, 'ep', ep, B + A2, LB + LA, [[(0, 15, .6)]] * 7 + [[(0, 7.6, .55), (8, 7.6, .55)]] + [h2 if i in two else [(0, 15, .55)] for i in R(8)], strum=.1) if False else None
for b in B: chords(s, 'ep', ep, [b], LB, [(0, 7.5, .6), (8, 7.5, .52)], strum=.1)
for b in A2: s.put('pad', cloud(at_step(LA[b % 8], 0), s.sec(7.5 if b % 8 in two else 15), .5, 620), b, 0, .8); s.put('pad', cloud(at_step(LA[b % 8], 8), s.sec(7.5), .5, 620), b, 8, .8) if b % 8 in two else None

d = Desk(s); T = s.t; tp = lambda x, w=.2, hi=6500: tape(s, x, w, hi)
d.add('kick', T['kick'], -19); d.add('bassg', s.fx(flt(T['bassg'], 42, 2200), pb.Compressor(-20, 3, 10, 120)), -20, room=-22); d.add('sub', flt(T['sub'], None, 260), -23.5, duck=.25, T=.14)
d.add('snare', T['snare'], -26, room=-9, hall=-17); d.add('snap', T['snap'], -30, room=-8, hall=-12); d.add('ghost', T['ghost'], -38, room=-10); d.add('hat', pan(T['hat'].mean(1), .2), -36.5); d.add('dust', T['dust'], -50)
d.add('pl', s.fx(tp(T['pl'], .14, 3400), pb.HighpassFilter(110)), -21.5, room=-13, hall=-13); d.add('pr', s.fx(tp(T['pr'], .12, 6500), pb.HighpassFilter(150)), -18.5, room=-13, hall=-10, echo=-17); d.add('pr8', tp(T['pr8'], .14, 5000), -30, hall=-8)
d.add('gtr', s.fx(tp(T['gtr'], .1, 4200), pb.HighpassFilter(150)), -17, room=-10, hall=-10, echo=-15); d.add('ep', s.fx(tp(T['ep'], .14, 3800), pb.HighpassFilter(150), pb.Chorus(.7, .2, 8, 0, .35)), -28.5, hall=-11); d.add('pad', flt(T['pad'], 200, 2200), -31, hall=-10)
y = d.mix('w2', rt=1.9, hallg=-3, hallduck=.1, echoduck=.1, fb=.34, ehi=2400, lufs=-15.5, high=5., pres=2.5); picture('w2', y, 24, (8, 16)); stems('w2', d, 'pr', 'gtr', 'pl', 'bassg')
