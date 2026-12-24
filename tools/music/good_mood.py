# 4. Good Mood: light and bouncy, but with warm sounds. 110 beats a minute, E flat. One riff that stays the same while the chords change under it: up a fourth, a step, a jump to the top, and gently down again.
from warm import *
s = Song(110, 24, .555, 44); R = range; A1, B, A2 = [*R(0, 8)], [*R(8, 16)], [*R(16, 24)]; AA = A1 + A2
G4, Ab4, Bb4, C5, D5, Eb5, F5, G5 = 67, 68, 70, 72, 74, 75, 77, 79
Fm, Bb, Eb, Cm, Ab, Gm, Sus = (56, 60, 65, 67), (56, 60, 62, 67), (55, 58, 62, 65), (55, 58, 62, 63), (55, 58, 60, 63), (53, 58, 62, 65), (56, 60, 63, 65)
LA = [[(0, c)] for c in (Fm, Bb, Eb, Cm)]; LB = [[(0, c)] for c in (Ab, Gm, Fm, Eb, Ab, Gm, Fm, Sus)]
r = [(0, G4, 2.7, .88), (3, C5, 2.7, .84), (6, D5, 3.6, .95), (10, G5, 1.9, 1), (12, F5, 1.9, .84), (14, D5, 1.9, .8)]
RF = [r, [(0, C5, 2.7, .9), (3, D5, 2.7, .84), (6, G4, 8, .86)], r, [(0, F5, 2.7, .96), (3, D5, 2.7, .84), (6, C5, 3.6, .88), (10, Bb4, 1.9, .78), (12, C5, 3.8, .86)]]
RD = RF[:2] + [[(0, G4, 2.7, .88), (3, C5, 2.7, .84), (6, D5, 9, .95)], [(0, Bb4, 2.7, .88), (3, G4, 2.7, .8), (6, C5, 9, .9)]]; RF8 = RF + RD
MB = [[(0, Eb5, 2.8, .86), (3, G5, 6.6, 1), (10, F5, 1.9, .8), (12, Eb5, 3.9, .84)], [(0, D5, 2.8, .86), (3, F5, 6.6, .97), (10, D5, 1.9, .78), (12, Bb4, 3.9, .8)], [(0, C5, 2.8, .84), (3, Eb5, 6.6, .95), (10, D5, 1.9, .78), (12, C5, 3.9, .8)], [(0, Bb4, 2.8, .82), (3, D5, 10, .92)],
      [(0, Eb5, 2.8, .86), (3, G5, 6.6, 1), (10, F5, 1.9, .8), (12, Eb5, 3.9, .84)], [(0, D5, 2.8, .86), (3, F5, 6.6, .97), (10, G5, 1.9, .86), (12, F5, 3.9, .84)], [(0, Eb5, 5.7, .92), (6, C5, 1.9, .78), (8, Ab4, 3.9, .8), (12, C5, 3.9, .82)], [(0, Bb4, 9, .88)]]
sour('riff', RF8, LA * 2); sour('middle', MB, LB)

K = thump('bd_haus', -1, 3000, 1.7, .04); kicks(s, K, AA, ['x.....o.x..o....', 'x.....o.x....o..'], .95); kicks(s, K, B, ['x.......x.......'] * 7 + ['x...............'], .85)
sn = [flt(smp('drum_snare_soft', x, 170, 7000, .11), None, 6500) for x in (0, .4)]; cl = [flt(clap(1450, .075), None, 5600) for _ in R(4)]; sp = [flt(smp('perc_snap', x, 400, 9000, .09), None, 7500) for x in (0, .4)]
for b in R(24):
    if b == 15: continue
    for st in (4, 12):
        s.put('snap', sp[engine.rng.integers(2)], b, st + .03, .9 * J())
        if b not in B: s.put('snare', sn[engine.rng.integers(2)], b, st + .03, .8 * J()); s.put('clap', cl[engine.rng.integers(4)], b, st + .02, (.9 if b in A2 else .6) * J())
beat(s, 'ghost', sn, AA, ['.......,.,......', '..........,....,'], .6); hc = [smp('drum_cymbal_closed', x, 5000, 11000, .033) for x in (-1, -.6)]; beat(s, 'hat', hc, AA + B[4:7], ['x,o,x,o,x,o,x,oo', 'x,o,x,o,x,o,x,o,'], .7); beat(s, 'shk', [shaker(1, b) for b in (.8, .9, .85)], A2 + B[:7], '-,o,-,o,-,o,-,o,')

def bl(r, f, n): return [(0, r, 2.6, 1), (3, r, .9, .6), (6, r + 12 if r < 40 else f, 1.7, .72), (8, r, 2.6, .92), (11, f, 1.7, .72), (14, n, 1.7, .66)]
BA = [bl(41, 48, 45), bl(34, 41, 37), bl(39, 46, 38), bl(36, 43, 40)]; BB = [[(0, r, 7, 1), (8, r, 4, .78), (12, f, 1.8, .66), (14, n, 1.8, .6)] for r, f, n in ((44, 51, 45), (43, 50, 42), (41, 48, 40), (39, 46, 43), (44, 51, 45), (43, 50, 42), (41, 48, 36))] + [[(0, 34, 9, 1), (12, 34, 1.8, .7), (14, 40, 1.8, .7)]]
fb = play('fbass', sf2(33, sorted({m for p in BA + BB for _, m, _, _ in p}), 1.5, 94), .06)
for bars, pt in ((AA, BA), (B, BB)): line(s, 'bassg', fb, bars, pt, loose=.02); seq(s, 'sub', bass, bars, pt, h=(1, .3, .1), growl=.4, tau=.18, r=.05)

ep = play('ep', sf2(4, sorted({m for L in LA + LB for _, c in L for m in c} | {m for p in RF8 for _, m, _, _ in p}), 2.4, 74, font=FL), .22, .004)
chords(s, 'ep', ep, AA, LA, [[(0, 5.5, .66), (6, 1.6, .5), (10, 5, .56)], [(0, 5.5, .66), (6, 3, .52), (11, 4.5, .5)]], strum=.08); chords(s, 'ep', ep, B, LB, [[(0, 14.5, .66)]], strum=.14)
gm_ = sf2(28, sorted(set(R(55, 80))), .35, 84); mg = play('mute', gm_, .05); chords(s, 'chop', mg, A1[4:] + A2, LA, [[(2, .7, .7), (5, .5, .45), (6, .7, .75), (10, .7, .65), (13, .5, .45), (14, .7, .75)]], strum=.05, tr=0)

# the riff: electric piano and a soft plucked synth as one sound; the last time the guitar joins, and a second voice below
line(s, 'riff', ep, AA, RF8, loose=.02); seq(s, 'pluck', pluck, AA, RF8, vel=.9); gt = play('gtr', smooth(sf2(26, sorted(set(R(60, 84))), 2.2, 86, font=FL)), .18); line(s, 'gtr', gt, A1[4:] + A2, RF8, loose=.03); g2 = play('gtr2', smooth(sf2(25, sorted(set(R(50, 80))), 2.2, 78), (0, -5, -9, -13, -16)), .2); line(s, 'harm', g2, A2, below(RF8, LA * 2), vel=.8, lag=.05)
pn = play('piano', smooth(grand({m + k for p in MB + RF8 for _, m, _, _ in p for k in (0, 12, -12)}, 7), (0, -7, -12, -17), 8.), .3); line(s, 'piano', pn, B, MB, loose=.05); line(s, 'piano8', pn, B, MB, -12, .6, loose=.05); line(s, 'high', pn, A2, RF8, 12, .45, loose=.05)
AR = [[(i * 2, (lambda c: (c[0], c[2], c[3], c[1], c[2], c[3], c[2], c[1])[i])(at_step(L, i * 2)), 3, (.62, .45, .5, .42, .55, .45, .48, .4)[i]) for i in R(8)] for L in LB[:7]] + [[]]; line(s, 'pick', g2, B, AR, loose=.05)
for b in B: s.put('pad', cloud(LB[b % 8][0][1], s.sec(15), .5, 760), b, 0)
for b in A2: s.put('pad', cloud(LA[b % 4][0][1], s.sec(15), .5, 760), b, 0, .8)
rv = smp('drum_cymbal_open', -2, 900, 8000, None, None, 1., True)
for b in (8, 16, 0): s.put('fx', rv, b, -len(rv) / s.spb * 4, .5)

d = Desk(s); T = s.t; tp = lambda x, w=.06, hi=8000: tape(s, x, w, hi)
d.add('kick', T['kick'], -18); d.add('bassg', s.fx(flt(T['bassg'], 45, 3200), pb.Compressor(-20, 3, 8, 110)), -19.5, room=-20); d.add('sub', flt(T['sub'], None, 300), -23, duck=.35, T=.14)
d.add('snap', T['snap'], -28.5, room=-7, hall=-12); d.add('snare', T['snare'], -27.5, room=-9); d.add('clap', T['clap'], -27.5, room=-8, hall=-12); d.add('ghost', T['ghost'], -37, room=-10); d.add('hat', pan(T['hat'].mean(1), .2), -34); d.add('shk', pan(T['shk'].mean(1), -.3), -35.5)
d.add('ep', s.fx(tp(T['ep'], .08, 5000), pb.HighpassFilter(150), pb.PeakFilter(600, -2.5, .8), pb.Chorus(.8, .16, 8, 0, .3)), -24, room=-13, hall=-13); d.add('chop', pan(flt(T['chop'], 250, 4200).mean(1), -.45), -30, room=-9)
d.add('riff', s.fx(tp(T['riff'], .06, 6500), pb.HighpassFilter(170), pb.PeakFilter(700, -2.5, .8), pb.Chorus(.9, .1, 7, 0, .2)), -19.5, room=-12, hall=-12, echo=-15); d.add('pluck', s.fx(T['pluck'], pb.PeakFilter(700, -3, .8)), -23, hall=-12, echo=-15); d.add('gtr', pan(tp(T['gtr'], .05, 5500).mean(1), .25), -24.5, room=-10, hall=-11); d.add('harm', pan(tp(T['harm'], .05, 5500).mean(1), -.4), -26.5, room=-9, hall=-11)
d.add('piano', s.fx(tp(T['piano'], .05, 7000), pb.HighpassFilter(180)), -17.8, hall=-10, echo=-16); d.add('piano8', tp(T['piano8'], .05, 3500), -26.5, hall=-11); d.add('high', tp(T['high'], .06, 6000), -30, hall=-9); d.add('pick', pan(tp(T['pick'], .05, 5000).mean(1), -.4), -29, room=-10, hall=-11); d.add('pad', flt(T['pad'], 200, 2600), -30.5, hall=-10); d.add('fx', T['fx'], -38, hall=-8)
y = d.mix('w4', rt=1.5, hallg=-3, hallduck=.1, echoduck=.1, fb=.34, ehi=2800, lufs=-15., high=3.5, pres=2.5); picture('w4', y, 24, (8, 16)); stems('w4', d, 'riff', 'piano')
