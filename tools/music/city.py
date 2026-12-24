# Suburban City: a sunny drive through town. 118 beats a minute, F major, 32 bars: a soft house beat with a round disco bass, clean guitar and electric piano.
# The riff climbs three notes and comes back down, one step lower every time; bars 17-24 open up (D flat, E flat, F) before it returns with strings on top.
from warm import *
s = Song(118, 32, .55, 21); R = range; S1, S2, S3, S4 = [*R(0, 8)], [*R(8, 16)], [*R(16, 24)], [*R(24, 32)]; RR = S1 + S2 + S4
Bb4, C5, D5, Eb5, E5, F5, G5, Ab5, A5, Bb5, C6, D6 = 70, 72, 74, 75, 76, 77, 79, 80, 81, 82, 84, 86
BbM, C9, Am, Dm, Gm, C13, FM, Cm, F13 = (57, 60, 62, 65), (58, 62, 64, 67), (57, 60, 64, 67), (53, 57, 60, 64), (58, 62, 65, 69), (58, 62, 64, 69), (57, 60, 64, 67), (58, 62, 63, 67), (57, 62, 63, 67)
DbM, Eb6, C11, C7 = (56, 60, 63, 65), (58, 60, 65, 67), (58, 62, 65, 67), (58, 60, 64, 67)
LA = [[(0, BbM)], [(0, C9)], [(0, Am)], [(0, Dm)], [(0, Gm)], [(0, C13)], [(0, FM)], [(0, Cm), (8, F13)]]; LB = [[(0, c)] for c in (DbM, Eb6, FM, FM, DbM, Eb6, C11, C7)]
up = lambda a, b, c, d, e: [(0, a, 2.7, .86), (3, b, 2.7, .84), (6, c, 3.7, 1), (10, d, 1.9, .82), (12, e, 3.7, .86)]
RF = [up(D5, F5, A5, G5, F5), [(0, G5, 5.7, .95), (6, E5, 3.7, .84), (10, C5, 5.6, .84)], up(C5, E5, G5, F5, E5), [(0, F5, 5.7, .95), (6, D5, 9, .86)],
      up(Bb4, D5, F5, E5, D5), [(0, E5, 2.7, .86), (3, G5, 2.7, .84), (6, Bb5, 9, .96)], [(0, A5, 5.7, .95), (6, G5, 3.7, .84), (10, F5, 5.6, .84)], [(10, Eb5, 1.9, .74), (12, D5, 1.9, .76), (14, C5, 1.9, .78)]]
MB = [[(0, C5, 5.7, .84), (6, F5, 3.7, .88), (10, Ab5, 5.7, 1)], [(0, G5, 7.6, .96), (8, F5, 3.8, .84), (12, Eb5, 3.8, .8)], [(0, A5, 11, .98)], [(0, G5, 3.8, .84), (4, F5, 3.8, .8), (8, C5, 7.6, .84)],
      [(0, C5, 5.7, .84), (6, F5, 3.7, .88), (10, Ab5, 5.7, 1)], [(0, Bb5, 7.6, 1), (8, Ab5, 3.8, .86), (12, G5, 3.8, .84)], [(0, F5, 7.6, .94), (8, D5, 3.8, .82), (12, F5, 3.8, .88)], [(0, G5, 11, .96)]]
ST = [[(0, D6, 15, .8)], [(0, C6, 15, .8)], [(0, C6, 15, .8)], [(0, A5, 15, .78)], [(0, Bb5, 15, .8)], [(0, D6, 15, .84)], [(0, C6, 15, .84)], [(0, Bb5, 7.6, .8), (8, A5, 7.6, .8)]]
sour('riff', RF, LA); sour('middle', MB, LB)

K = thump('bd_haus', -1, 3400, 1.8, .05); kicks(s, K, S1[:7] + S2[:7] + S4[:7]); kicks(s, K, [7, 15], 'x...x...x..x....'); kicks(s, K, [31], 'x...x...x.......')
kicks(s, K, S3[:4], ['x.........x.....'], .85); kicks(s, K, S3[4:6], 'x...x...x...x...', .92); kicks(s, K, [22], 'x...x...x...x.x.', .9); kicks(s, K, [23], 'x...............', .9)
sn = [flt(smp('drum_snare_soft', x, 170, 7000, .10), None, 6500) for x in (0, .4)]; cl = [flt(clap(1500, .08), None, 6200) for _ in R(4)]; sp = [flt(smp('perc_snap', x, 400, 9000, .09), None, 7500) for x in (0, .4)]
for b in R(32):
    if b == 23: continue
    for st in (4, 12):
        if b in (31,) and st == 12: continue
        s.put('snap', sp[engine.rng.integers(2)], b, st + .03, .9 * J())
        if b not in S3[:4]: s.put('clap', cl[engine.rng.integers(4)], b, st + .02, (1 if b in S2 + S4 else .8) * J()); s.put('snare', sn[engine.rng.integers(2)], b, st + .03, .7 * J())
for i in R(8): s.put('snare', sn[i % 2], 22, 8 + i, (.25 + .07 * i) * J())
oh = [flt(smp('drum_cymbal_pedal', x, 3500, 11000, .06), None, 9500) for x in (0, .5)]; hc = [smp('drum_cymbal_closed', x, 5000, 11000, .03) for x in (-1, -.6)]
beat(s, 'open', oh, RR + S3[4:7], '..x...x...x...x.', .9); beat(s, 'hat', hc, RR + S3[2:7], ['x-o-x-o,x-o-x-oo', 'x-o-x-o,x-oox-o-'], .6); beat(s, 'shk', [shaker(1, b) for b in (.8, .9, .85)], S2 + S3[:7] + S4, 'o,x,o,x,o,x,o,x,')
cg = [flt(smp('drum_tom_hi_soft', x, 180, 4200, .09), None, 4000) for x in (5, 5.3)]; cl_ = [flt(smp('drum_tom_hi_soft', x, 130, 3000, .15), None, 3000) for x in (0, .2)]
beat(s, 'conga', cg, S2 + S4 + S3[4:7], ['..o....o..o.....', '..o....o..o..-o.'], .8); beat(s, 'conga', cl_, S2 + S4 + S3[4:7], ['......x........x', '......x.......x.'], .8)

def bl(r, f, n): hi = r + 12 if r < 39 else r; return [(0, r, 2.4, 1), (3, r, .9, .62), (6, hi, 1.6, .78), (8, r, 1.7, .9), (10, hi, .9, .6), (11, f, 1.7, .72), (14, n, 1.7, .68)]
BA = [bl(34, 41, 35), bl(36, 43, 35), bl(33, 40, 36), bl(38, 45, 33), bl(31, 38, 34), bl(36, 43, 40), bl(41, 36, 38), [(0, 36, 2.4, 1), (3, 36, .9, .62), (6, 48, 1.6, .78), (8, 41, 1.7, .92), (10, 53, .9, .6), (11, 41, 1.7, .74), (14, 33, 1.7, .7)]]
BB = [[(0, r, 5.6, 1), (6, r, 2.6, .7), (10, f, 3.6, .8), (14, n, 1.8, .7)] for r, f, n in ((37, 44, 38), (39, 46, 40), (41, 48, 45), (41, 36, 38))] + [bl(37, 44, 38), bl(39, 46, 38), bl(36, 43, 34), [(0, 36, 11, 1)]]
fb = play('fbass', sf2(33, sorted({m for p in BA + BB for _, m, _, _ in p}), 1.3, 96), .05)
for bars, pt in ((RR, BA), (S3, BB)): line(s, 'bassg', fb, bars, pt, loose=.015); seq(s, 'sub', bass, bars, pt, h=(1, .34, .14, .06), growl=.4, tau=.16, r=.045)

ep = play('ep', sf2(4, sorted({m for L in LA + LB for _, c in L for m in c} | {m for p in RF for _, m, _, _ in p}), 2.4, 78, font=FL), .2, .003)
chords(s, 'ep', ep, RR, LA, [[(0, 2.6, .7), (3, 2.6, .5), (6, 1.6, .56), (8, 2.4, .62), (11, 4.4, .56)], [(0, 5.4, .7), (6, 1.6, .5), (8, 2.4, .6), (11, 4.4, .55)]], strum=.06); chords(s, 'ep', ep, S3, LB, [[(0, 9.5, .66), (10, 5.5, .5)]], strum=.1)
cg2 = play('clean', smooth(sf2(27, sorted(set(R(55, 82))), .5, 92, font=FL)), .035); chords(s, 'chop', cg2, S1[2:] + S2 + S4 + S3[4:7], LA, [[(2, .6, .7), (4, .4, .4), (6, .7, .8), (9, .4, .4), (10, .6, .72), (14, .7, .78), (15, .4, .42)]], strum=.04, tr=12)
# the riff: clean guitar and a round synth pluck as one sound; from the second time on the electric piano too, the last time also an octave up and with a second voice
gt = play('gtr', smooth(sf2(27, sorted({m for p in RF for _, m, _, _ in p} | set(R(60, 80))), 2.2, 88, font=FL)), .16, slide=.25); line(s, 'riff', gt, RR, RF, loose=.02); seq(s, 'pluck', pluck, RR, RF, vel=.9); line(s, 'riffep', ep, S2 + S4, RF, vel=.9, loose=.02)
g2 = play('gtr2', smooth(sf2(25, sorted(set(R(50, 80))), 2.2, 78), (0, -5, -9, -13, -16)), .18); line(s, 'harm', g2, S4 + S2[4:], below(RF, LA), vel=.8, lag=.04)
pn = play('piano', smooth(grand({m + k for p in MB + RF for _, m, _, _ in p for k in (0, 12, -12)}, 7), (0, -7, -12, -17), 8.), .28); line(s, 'piano', pn, S3, MB, loose=.04); line(s, 'piano8', pn, S3, MB, -12, .6, loose=.04); line(s, 'high', pn, S4, RF, 12, .5, loose=.04)
sg = play('str', smooth(sf2(50, [m for p in ST for _, m, _, _ in p], 2.4, 88)), .35, .12); line(s, 'str', sg, S4, ST, loose=.0); line(s, 'str', sg, S3[4:], [[(0, Ab5 + 4, 15, .8)], [(0, Bb5, 15, .84)], [(0, Bb5, 15, .84)], [(0, C6, 15, .9)]], loose=.0)
AR = [[(i * 2, (lambda c: (c[0], c[2], c[3], c[1], c[2], c[3], c[2], c[1])[i])(at_step(L, i * 2)) + 12, 2.6, (.6, .42, .5, .4, .55, .44, .48, .4)[i]) for i in R(8)] for L in LB]; seq(s, 'arp', pluck, S3, AR, vel=.7, c0=1500, c1=300)
for b in S3: s.put('pad', cloud(LB[b % 8][0][1], s.sec(15), .5, 900), b, 0)
for b in S2 + S4: [s.put('pad', cloud(c, s.sec((7 if len(LA[b % 8]) > 1 else 15)), .5, 800), b, st, .8) for st, c in LA[b % 8]]
rv = smp('drum_cymbal_open', -2, 900, 8000, None, None, 1., True); cr = smp('drum_cymbal_soft', -1, 700, 8500, .9)
for b in (8, 16, 24, 0): s.put('fx', rv, b, -len(rv) / s.spb * 4, .5); s.put('fx', cr, b, 0, .55)
ri = riser(s.sec(28), 300, 6000, .5); s.put('rise', ri, 22, 4)

d = Desk(s); T = s.t; tp = lambda x, w=.06, hi=8000: tape(s, x, w, hi)
d.add('kick', T['kick'], -16.8); d.add('bassg', s.fx(flt(T['bassg'], 45, 3400), pb.Compressor(-20, 3, 8, 110)), -18.3, room=-22, duck=.35, T=.16); d.add('sub', flt(T['sub'], None, 420), -21.5, duck=.6, T=.18)
d.add('snap', T['snap'], -28, room=-8, hall=-13); d.add('snare', T['snare'], -27.5, room=-9); d.add('clap', T['clap'], -27, room=-8, hall=-13); d.add('open', pan(T['open'].mean(1), .15), -33, room=-14); d.add('hat', pan(T['hat'].mean(1), .25), -34.5); d.add('shk', pan(T['shk'].mean(1), -.3), -35.5); d.add('conga', pan(T['conga'].mean(1), -.25), -29.5, room=-9)
d.add('ep', s.fx(tp(T['ep'], .07, 5200), pb.HighpassFilter(150), pb.PeakFilter(600, -2.5, .8), pb.Chorus(.8, .16, 8, 0, .3)), -23, room=-13, hall=-14, duck=.4); d.add('chop', pan(flt(T['chop'], 300, 3800).mean(1), -.5), -30.5, room=-10)
d.add('riff', s.fx(tp(T['riff'], .05, 4800), pb.HighpassFilter(170), pb.PeakFilter(700, -2, .8), pb.PeakFilter(2800, -2.5, .8), pb.Chorus(.9, .1, 7, 0, .2)), -18.2, room=-12, hall=-13, echo=-16); d.add('pluck', s.fx(flt(T['pluck'], None, 5000), pb.PeakFilter(700, -2, .8)), -21, hall=-13, echo=-16); d.add('riffep', tp(T['riffep'], .06, 5500), -23.5, hall=-13)
d.add('harm', pan(tp(T['harm'], .05, 5500).mean(1), .4), -26, room=-9, hall=-12); d.add('piano', s.fx(tp(T['piano'], .05, 7500), pb.HighpassFilter(180)), -17.6, hall=-11, echo=-17); d.add('piano8', tp(T['piano8'], .05, 3500), -26, hall=-12); d.add('high', tp(T['high'], .06, 6500), -28.5, hall=-10)
d.add('str', s.fx(flt(T['str'], 350, 5500), pb.Chorus(.6, .2, 9, 0, .4)), -28.5, hall=-9, duck=.3); d.add('arp', pan(T['arp'].mean(1), -.35), -29.5, hall=-11, echo=-14, duck=.3); d.add('pad', flt(T['pad'], 200, 3000), -28.5, hall=-12, duck=.55); d.add('fx', T['fx'], -37, hall=-9); d.add('rise', T['rise'], -38, hall=-12)
y = d.mix('city', rt=1.4, hallg=-3.5, hallduck=.25, echoduck=.2, fb=.34, ehi=3000, lufs=-14.5, high=1.5, pres=-.5); picture('city', y, 32, (8, 16, 24)); stems('city', d, 'riff', 'piano')
