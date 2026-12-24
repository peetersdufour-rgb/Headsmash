# 1. Rooftop: a warm guitar riff over soft keys, round bass and an easy beat. 98 beats a minute, D major. The riff climbs through the chord and one note bends the mood: A, then A sharp.
from warm import *
s = Song(98, 24, .56, 41); R = range; A1, B, A2 = [*R(0, 8)], [*R(8, 16)], [*R(16, 24)]; AA = A1 + A2
E4, Fs4, G4, A4, As4, B4, C5, Cs5, D5, E5, Fs5, G5, A5 = 64, 66, 67, 69, 70, 71, 72, 73, 74, 76, 78, 79, 81
G, F7, Bm, Am, D7, Em, A7, DM = (54, 57, 59, 62), (52, 54, 58, 61), (54, 57, 61, 62), (55, 59, 60, 64), (54, 59, 60, 64), (55, 59, 62, 66), (55, 59, 61, 66), (54, 57, 61, 64)
LA = [[(0, G)], [(0, F7)], [(0, Bm)], [(0, Am), (8, D7)], [(0, G)], [(0, F7)], [(0, Bm)], [(0, Em), (8, A7)]]; LB = [[(0, Em)], [(0, A7)], [(0, (54, 57, 62, 64))], [(0, Bm)], [(0, Em)], [(0, (52, 57, 59, 61))], [(0, G), (8, DM)], [(0, Am), (8, D7)]]
r1, r2 = [(0, Fs4, 1.9, .78), (2, A4, 1.9, .82), (4, D5, 2.9, 1), (7, B4, 6.5, .95)], [(0, Fs4, 1.9, .78), (2, As4, 1.9, .88), (4, Cs5, 2.9, 1), (7, As4, 6.5, .9)]
RF = [r1, r2, [(0, Fs4, 1.9, .78), (2, A4, 1.9, .82), (4, D5, 2.9, .95), (7, Fs5, 2.9, 1), (10, E5, 1.9, .85), (12, D5, 3.8, .88)], [(0, E5, 2.9, .92), (3, C5, 2.9, .85), (6, B4, 1.9, .82), (8, A4, 6.5, .9)],
      r1, r2, [(0, Fs4, 1.9, .78), (2, A4, 1.9, .82), (4, D5, 2.9, .95), (7, Fs5, 2.9, 1), (10, E5, 1.9, .82), (12, Fs5, 3.8, .92)], [(0, D5, 2.9, .92), (3, B4, 2.9, .82), (6, G4, 1.9, .78), (8, Fs4, 3.8, .85), (12, E4, 3.8, .78)]]
MB = [[(2, B4, 1.9, .72), (4, D5, 1.9, .78), (6, Fs5, 5.7, 1), (12, E5, 3.9, .82)], [(0, Cs5, 5.7, .9), (6, D5, 1.9, .72), (8, E5, 6.5, .88)], [(2, A4, 1.9, .72), (4, Cs5, 1.9, .78), (6, E5, 5.7, .98), (12, D5, 3.9, .82)], [(0, Cs5, 2.9, .88), (3, B4, 2.9, .78), (6, A4, 8.5, .85)],
      [(2, B4, 1.9, .72), (4, D5, 1.9, .78), (6, Fs5, 5.7, 1), (12, G5, 3.9, .88)], [(0, A5, 5.7, 1), (6, Fs5, 1.9, .76), (8, E5, 6.5, .85)], [(0, D5, 2.9, .88), (3, B4, 2.9, .78), (6, D5, 1.9, .78), (8, E5, 2.9, .9), (11, Cs5, 5, .82)], [(0, C5, 2.9, .88), (3, B4, 2.9, .78), (6, A4, 8, .85)]]
sour('riff', RF, LA); sour('middle', MB, LB)

# an easy beat: soft kick, a brushed snare with finger snaps, quiet hats
K = thump('bd_haus', -1, 2600, 1.7, .03); kicks(s, K, A1, ['x......o..x.....', 'x......o..x..,..'], .95); kicks(s, K, B, ['x.........o.....'] * 4 + ['x......o..o.....'] * 4, .9); kicks(s, K, A2, ['x......o..x.....', 'x......o..x..o..'])
sn = [flt(smp('drum_snare_soft', x, 170, 6500, .12), None, 6000) for x in (-1, -.6)]; sp = [flt(smp('perc_snap', x, 400, 8000, .09), None, 7000) for x in (-1, -.5)]; cl = [flt(clap(1350, .07), None, 5200) for _ in R(4)]
for b in R(24):
    for st in (4, 12):
        s.put('snap', sp[engine.rng.integers(2)], b, st + .06, .9 * J()); s.put('snare', sn[engine.rng.integers(2)], b, st + .05, (.8 if b in AA else .5) * J())
        if b in A2: s.put('clap', cl[engine.rng.integers(4)], b, st + .04, .8 * J())
beat(s, 'ghost', sn, AA, ['.......,.,......', '.......,......,.'], .6); hc = [smp('drum_cymbal_closed', x, 5000, 10500, .035) for x in (-1, -.6)]; beat(s, 'hat', hc, AA, ['x.o.x.o.x.o.x.o,', 'x.o.x.o.x,o.x.o.'], .8); beat(s, 'hat', hc, B[4:], 'o...o...o...o.,.', .7); beat(s, 'shk', [shaker(1, b) for b in (.75, .85, .8)], A2, '-,o,-,o,-,o,-,o,')

# round bass guitar
BA = [[(0, 43, 5.5, 1), (7, 43, 1.8, .72), (10, 50, 2.8, .78), (14, 41, 1.7, .58)], [(0, 42, 5.5, 1), (7, 42, 1.8, .72), (10, 37, 2.8, .8), (14, 34, 1.7, .62)], [(0, 35, 5.5, 1), (7, 35, 1.8, .72), (10, 42, 2.8, .78), (14, 34, 1.7, .58)], [(0, 33, 5, 1), (6, 33, 1.5, .58), (8, 38, 4.5, .95), (14, 42, 1.7, .62)],
      [(0, 43, 5.5, 1), (7, 43, 1.8, .72), (10, 50, 2.8, .78), (14, 41, 1.7, .58)], [(0, 42, 5.5, 1), (7, 42, 1.8, .72), (10, 37, 2.8, .8), (14, 34, 1.7, .62)], [(0, 35, 5.5, 1), (7, 35, 1.8, .72), (10, 42, 2.8, .78), (14, 39, 1.7, .58)], [(0, 40, 5, 1), (6, 40, 1.5, .58), (8, 33, 3.7, .95), (12, 40, 1.7, .68), (14, 42, 1.7, .62)]]
BB = [[(0, r, 6.5, 1), (7, r, 1.5, .55), (10, f, 3.5, .7), *([(14, n, 1.7, .55)] if n else [])] for r, f, n in ((40, 47, 0), (33, 40, 0), (38, 45, 37), (35, 42, 39), (40, 47, 41), (42, 49, 0))] + [[(0, 43, 7, 1), (8, 45, 6.5, .92)], [(0, 33, 7, 1), (8, 38, 5, .92), (14, 42, 1.7, .6)]]
fb = play('fbass', sf2(33, sorted({m for p in BA + BB for _, m, _, _ in p}), 1.5, 92), .07)
for bars, pt in ((AA, BA), (B, BB)): line(s, 'bassg', fb, bars, pt, loose=.02); seq(s, 'sub', bass, bars, pt, h=(1, .3, .1), growl=.4, tau=.2, r=.06)

# soft electric piano chords
ep = play('ep', sf2(4, sorted({m for L in LA + LB for _, c in L for m in c} | {m + 12 for L in LA + LB for _, c in L for m in c}), 2.4, 72, font=FL), .25, .004); h1, h2 = [(0, 7.5, .66), (10, 5, .5)], [(0, 7.2, .66), (8, 7, .58)]
chords(s, 'ep', ep, AA, LA, [h1, h1, h1, h2] * 2, strum=.09); chords(s, 'ep', ep, B, LB, [[(0, 14, .68)]] * 6 + [h2] * 2, strum=.16)

# the riff: guitar, with the electric piano softly in unison; the last time a second guitar sings along below
epm = play('epm', sf2(4, sorted({m for p in RF for _, m, _, _ in p}), 2.4, 78, font=FL), .25, .004); gB = smooth(sf2(26, sorted({m for p in RF for _, m, _, _ in p}), 2.2, 88, font=FL)); gt = play('gtr', gB, .18); g2 = play('gtr2', smooth(sf2(25, sorted(set(R(52, 80))), 2.2, 80), (0, -5, -9, -13, -16)), .2)
for b in AA:
    for st, m, ln, v in RF[b % 8]: k = dict(sl=2.) if (st == 4 and b % 4 < 2) else {}; s.note('gtr', gt, b, st + abs(engine.rng.normal()) * .03, m, ln, np.clip(v * J(.05), .1, 1), **k)
line(s, 'gtrb', g2, AA, RF, loose=.02); line(s, 'epr', epm, AA, RF, vel=.8, loose=.02)
line(s, 'harm', g2, A2, below(RF, LA), vel=.8, lag=.06)

# the middle: the piano sings, the guitar picks softly
pn = play('piano', smooth(grand({m for p in MB for _, m, _, _ in p} | {m - 12 for p in MB for _, m, _, _ in p}, 7), (0, -7, -12, -17), 8.), .3); line(s, 'piano', pn, B, MB, loose=.05); line(s, 'piano8', pn, B, MB, -12, .6, loose=.05)
AR = [[(i * 2, (lambda c: (c[0], c[2], c[3], c[1], c[2], c[3], c[2], c[1])[i])(at_step(L, i * 2)), 3, (.62, .45, .5, .42, .55, .45, .48, .4)[i]) for i in R(8)] for L in LB]; line(s, 'pick', g2, B, AR, loose=.05)
for b in B: s.put('pad', cloud(at_step(LB[b % 8], 0), s.sec(15 if b % 8 < 6 else 7.5), .5), b, 0); s.put('pad', cloud(at_step(LB[b % 8], 8), s.sec(7.5), .5), b, 8) if b % 8 >= 6 else None
for b in A2: s.put('pad', cloud(at_step(LA[b % 8], 0), s.sec(7.5 if b % 4 == 3 else 15), .5), b, 0, .8); s.put('pad', cloud(at_step(LA[b % 8], 8), s.sec(7.5), .5), b, 8, .8) if b % 4 == 3 else None

rv = smp('drum_cymbal_open', -2, 900, 8000, None, None, 1., True)
for b in (8, 16, 0): s.put('fx', rv, b, -len(rv) / s.spb * 4, .5)

d = Desk(s); T = s.t; tp = lambda x, w=.08, hi=8000: tape(s, x, w, hi)
d.add('kick', T['kick'], -18.5); d.add('bassg', s.fx(flt(T['bassg'], 45, 3000), pb.Compressor(-20, 3, 10, 120)), -19.5, room=-20); d.add('sub', flt(T['sub'], None, 300), -23, duck=.3, T=.14)
d.add('snap', T['snap'], -28, room=-7, hall=-12); d.add('snare', T['snare'], -27, room=-9); d.add('clap', T['clap'], -29.5, room=-8, hall=-12); d.add('ghost', T['ghost'], -37, room=-10); d.add('hat', pan(T['hat'].mean(1), .2), -35.5); d.add('shk', pan(T['shk'].mean(1), -.3), -37)
d.add('ep', s.fx(tp(T['ep'], .1, 5200), pb.HighpassFilter(140), pb.Chorus(.8, .16, 8, 0, .3)), -24, room=-13, hall=-13)
d.add('gtr', s.fx(tp(T['gtr'], .05, 5500), pb.HighpassFilter(160), pb.PeakFilter(2600, -2, .8)), -18.3, room=-10, hall=-11, echo=-15); d.add('gtrb', pan(tp(T['gtrb'], .05, 6000).mean(1), -.25), -23.5, room=-10, hall=-12); d.add('epr', pan(tp(T['epr'], .1, 4500).mean(1), .25), -25.5, hall=-11); d.add('harm', pan(tp(T['harm'], .05, 5500).mean(1), .45), -29.5, room=-9, hall=-11)
d.add('piano', s.fx(tp(T['piano'], .06, 6500), pb.HighpassFilter(180)), -17.8, hall=-9, echo=-15); d.add('piano8', tp(T['piano8'], .06, 3500), -26.5, hall=-10); d.add('pick', pan(tp(T['pick'], .05, 5000).mean(1), -.4), -29, room=-10, hall=-11); d.add('pad', flt(T['pad'], 200, 2600), -30.5, hall=-10); d.add('fx', T['fx'], -38, hall=-8)
y = d.mix('w1', rt=1.7, hallg=-3, hallduck=.1, echoduck=.1, fb=.36, ehi=2800, lufs=-15., high=3.5, pres=1.); picture('w1', y, 24, (8, 16)); stems('w1', d, 'gtr', 'piano', 'ep', 'bassg')
