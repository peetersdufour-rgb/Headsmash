# Candy Kingdom: sweet and dreamy. 108 beats a minute, G major, 28 bars: warm breathing chords, a round skipping beat, a soft plucked tune with a little celesta sparkle.
# The fourth chord turns minor (C to C minor), which gives the sweet, slightly wistful colour. Bars 9-16 float (piano and harp-like plucks), bars 17-24 bring the tune back wide, 25-28 lead home.
from warm import *
s = Song(108, 28, .56, 33); R = range; A1, B, A2, E = [*R(0, 8)], [*R(8, 16)], [*R(16, 24)], [*R(24, 28)]; AA = A1 + A2
B4, C5, D5, Eb5, E5, Fs5, G5, A5, B5, C6, D6, E6 = 71, 72, 74, 75, 76, 78, 79, 81, 83, 84, 86, 88
G9, Bm, CM, Cm6, Em, Am9, D9s, D9 = (59, 62, 66, 69), (57, 62, 66, 69), (59, 62, 64, 67), (57, 60, 63, 67), (59, 62, 64, 67), (60, 64, 67, 71), (60, 64, 67, 69), (60, 64, 66, 69)
EbM, F69, Gs = (58, 62, 65, 67), (57, 60, 62, 67), (59, 62, 66, 69)
LA = [[(0, c)] for c in (G9, Bm, CM, Cm6, G9, Em, Am9)] + [[(0, D9s), (8, D9)]]; LB = [[(0, c)] for c in (CM, D9, Bm, Em, CM, D9, EbM, F69)]; LE = [[(0, c)] for c in (G9, CM, G9, D9s)]
sk = lambda a, b, c, d, e: [(0, a, 1.8, .8), (2, b, 1.8, .8), (4, c, 5.6, 1), (10, d, 1.8, .84), (12, e, 3.8, .86)]
RF = [sk(G5, A5, B5, D6, B5), sk(A5, G5, Fs5, D5, Fs5), sk(E5, G5, B5, D6, B5), [(0, A5, 1.8, .84), (2, G5, 1.8, .8), (4, Eb5, 9, .94)],
      sk(G5, A5, B5, D6, B5), sk(A5, G5, E5, D5, E5), sk(C5, E5, G5, B5, A5), [(0, A5, 5.6, .9), (6, G5, 1.8, .74), (8, Fs5, 7, .84)]]
MB = [[(0, G5, 5.6, .84), (6, E5, 1.8, .74), (8, B5, 7.6, .98)], [(0, A5, 7.6, .92), (8, Fs5, 3.8, .8), (12, A5, 3.8, .84)], [(0, D6, 7.6, 1), (8, A5, 7.6, .86)], [(0, B5, 5.6, .92), (6, A5, 1.8, .78), (8, G5, 7.6, .84)],
      [(0, G5, 5.6, .84), (6, E5, 1.8, .74), (8, B5, 7.6, .98)], [(0, A5, 5.6, .9), (6, B5, 1.8, .84), (8, D6, 7.6, 1)], [(0, D6, 7.6, .98), (8, 82, 7.6, .9)], [(0, C6, 7.6, .94), (8, A5, 7.6, .9)]]
RE = [[(4, B5, 5.6, .84), (10, A5, 1.8, .74), (12, Fs5, 3.8, .8)], [(4, B5, 3.8, .84), (8, G5, 7, .8)], [(4, D6, 5.6, .9), (10, B5, 1.8, .78), (12, A5, 3.8, .8)], [(4, G5, 3.8, .82), (8, A5, 7.4, .86)]]
sour('riff', RF, LA); sour('middle', MB, LB); sour('end', RE, LE)

K = thump('bd_haus', 0, 3000, 1.7, .04); kicks(s, K, AA + E, ['x.....x...x.....', 'x.....x...x...o.'], .95); kicks(s, K, B[4:7], 'x.......x.......', .85); kicks(s, K, B[:4], 'x...............', .8)
sn = [flt(smp('sn_dolf', x, 200, 6000, .09), None, 6000) for x in (0, .4)]; cl = [flt(clap(1600, .075), None, 6200) for _ in R(4)]; sp = [flt(smp('perc_snap', x, 400, 9000, .09), None, 7800) for x in (.5, .9)]
for b in R(28):
    if b in (8, 9, 15): continue
    for st in (4, 12):
        s.put('snap', sp[engine.rng.integers(2)], b, st + .03, .9 * J())
        if b not in B: s.put('clap', cl[engine.rng.integers(4)], b, st + .02, (.95 if b in A2 else .7) * J()); s.put('snare', sn[engine.rng.integers(2)], b, st + .03, .5 * J())
hc = [smp('drum_cymbal_closed', x, 5200, 11000, .028) for x in (-.5, 0)]; beat(s, 'hat', hc, AA + E + B[4:7], ['x-o-x-o-x-o-x-oo', 'x-o-x-o-x-o,x-o-'], .6); beat(s, 'shk', [shaker(1, b) for b in (.85, .95, .9)], A1[4:] + A2 + E + B[2:7], '-,o,-,o,-,o,-,o,')
pc = [flt(smp('elec_blip2', x, 300, 5000, .05), None, 4500) for x in (-5, -3)]; beat(s, 'tick', pc, A2 + E, ['......o....o....', '...o......o.....'], .7)

def bl(r, f, n): return [(0, r, 4.6, 1), (6, r, 2.6, .8), (10, f, 2.8, .84), (14, n, 1.7, .66)]
BA = [bl(31, 38, 35), bl(35, 42, 36), bl(36, 43, 38), bl(36, 43, 33), bl(31, 38, 33), bl(28, 35, 31), bl(33, 40, 36), [(0, 38, 4.6, 1), (6, 38, 2.6, .8), (10, 33, 2.8, .84), (14, 30, 1.7, .66)]]
BB = [[(0, r, 9.5, 1), (10, f, 5, .76)] for r, f in ((36, 43), (38, 45), (35, 42), (40, 35), (36, 43), (38, 45), (39, 46), (41, 36))]; BE = [bl(31, 38, 35), bl(36, 43, 38), bl(31, 38, 35), [(0, 38, 7, 1), (8, 38, 7, .8)]]
fb = play('fbass', sf2(35, sorted({m for p in BA + BB + BE for _, m, _, _ in p}), 1.8, 90), .08)
for bars, pt in ((AA, BA), (B, BB), (E, BE)): line(s, 'bassg', fb, bars, pt, loose=.015); seq(s, 'sub', bass, bars, pt, h=(1, .36, .14, .05), growl=.35, tau=.2, r=.06)

# the breathing chords: a soft wide synth that swells after every kick
def wide(m, dur, vel): return saws(m, dur, vel, 7, .15, 1900, 1300, .5, .6, .012, .8, .85, .12, 1.)
for bars, L, rh in ((AA, LA, [[(0, 5.6, .8), (6, 3.6, .7), (10, 5.6, .8)]]), (E, LE, [[(0, 5.6, .7), (6, 9.6, .7)]])): chords(s, 'wide', wide, bars, L, rh, strum=0.)
ep = play('ep', sf2(4, sorted({m for L in LA + LB + LE for _, c in L for m in c}), 2.6, 72, font=FL), .25, .004)
chords(s, 'ep', ep, AA, LA, [[(0, 9.5, .62), (10, 5.5, .5)]], strum=.1); chords(s, 'ep', ep, B, LB, [[(0, 15, .66)]], strum=.2); chords(s, 'ep', ep, E, LE, [[(0, 15, .6)]], strum=.15)
# the tune: a round pluck and an electric piano as one sound, a celesta one octave up as a sparkle
allr = {m for p in RF + MB + RE for _, m, _, _ in p}; e2 = play('ep2', sf2(5, sorted(allr | set(R(60, 88))), 2., 74), .2, .003); ce = play('cel', smooth(sf2(8, sorted({m + 12 for m in allr} | {m for m in R(72, 100)}), 1.6, 70), (0, -9, -14, -18, -22)), .3)
for bars, pt in ((AA, RF), (E, RE)): seq(s, 'riff', pluck, bars, pt, c0=2000, c1=420, tau=.11, sub=.45); line(s, 'riffep', e2, bars, pt, loose=.015)
line(s, 'cel', ce, A1[4:] + A2, RF, 12, .55, loose=.03); line(s, 'cel', ce, E, RE, 12, .5, loose=.03); line(s, 'harm', e2, A2, below(RF, LA), vel=.7, lag=.04)
pn = play('piano', smooth(grand({m + k for m in allr for k in (0, -12)}, 7), (0, -7, -12, -17), 8.), .35); line(s, 'piano', pn, B, MB, loose=.05); line(s, 'piano8', pn, B, MB, -12, .55, loose=.05)
hp = play('harp', smooth(sf2(46, sorted(set(R(55, 92))), 1.6, 78), (0, -7, -13, -18)), .3)
AR = [[(i * 2, (lambda c: (c[0], c[1], c[2], c[3], c[1] + 12, c[3], c[2], c[1])[i])(at_step(L, i * 2)) + 12, 3.5, (.66, .46, .52, .46, .6, .46, .5, .42)[i]) for i in R(8)] for L in LB]; line(s, 'harp', hp, B, AR, loose=.04)
sg = play('str', smooth(sf2(51, [C6, B5, D6, A5, G5, E6, 82, 77, 79], 2.4, 84)), .4, .15); line(s, 'str', sg, B[4:], [[(0, B5, 15, .7)], [(0, A5, 15, .75)], [(0, 82, 15, .8)], [(0, C6, 15, .85)]], loose=0.); line(s, 'str', sg, A2, [[(0, D6, 15, .7)], [(0, D6, 15, .7)], [(0, B5, 15, .72)], [(0, A5, 15, .72)], [(0, D6, 15, .72)], [(0, B5, 15, .72)], [(0, C6, 15, .74)], [(0, A5, 15, .74)]], loose=0.)
for b in B: s.put('pad', cloud(LB[b % 8][0][1], s.sec(15), .5, 850), b, 0)
rv = smp('drum_cymbal_open', -1, 900, 8500, None, None, 1., True); cr = smp('drum_cymbal_soft', 0, 800, 9000, .8); ch = [flt(smp('elec_chime', x, 600, 7000, .5), None, 6500) for x in (-5,)]
for b in (8, 16, 24, 0): s.put('fx', rv, b, -len(rv) / s.spb * 4, .45); s.put('fx', cr, b, 0, .5)

d = Desk(s); T = s.t; tp = lambda x, w=.06, hi=8000: tape(s, x, w, hi)
d.add('kick', T['kick'], -17.5); d.add('bassg', s.fx(flt(T['bassg'], 45, 2800), pb.Compressor(-20, 3, 8, 120)), -19.5, room=-22, duck=.3, T=.16); d.add('sub', flt(T['sub'], None, 420), -21, duck=.55, T=.2)
d.add('snap', T['snap'], -27.5, room=-8, hall=-11); d.add('snare', T['snare'], -29, room=-9); d.add('clap', T['clap'], -26.5, room=-8, hall=-11); d.add('hat', pan(T['hat'].mean(1), .2), -34.5); d.add('shk', pan(T['shk'].mean(1), -.3), -36); d.add('tick', pan(T['tick'].mean(1), .45), -34, hall=-8, echo=-9)
d.add('wide', s.fx(flt(T['wide'], 220, 4200), pb.PeakFilter(500, -2, .8), pb.Chorus(.5, .2, 9, 0, .35)), -22, hall=-12, duck=.72, T=.4); d.add('ep', s.fx(tp(T['ep'], .08, 5200), pb.HighpassFilter(150), pb.PeakFilter(600, -2.5, .8), pb.Chorus(.7, .18, 8, 0, .3)), -24.5, room=-14, hall=-12, duck=.35)
d.add('riff', s.fx(tp(T['riff'], .05, 7000), pb.HighpassFilter(200), pb.PeakFilter(700, -2.5, .8)), -18.5, hall=-10, echo=-13); d.add('riffep', tp(T['riffep'], .05, 6000), -22.5, hall=-11, echo=-15); d.add('cel', tp(T['cel'], .05, 9000), -27, hall=-8, echo=-12); d.add('harm', pan(tp(T['harm'], .05, 5000).mean(1), .35), -27.5, hall=-11)
d.add('piano', s.fx(tp(T['piano'], .06, 7000), pb.HighpassFilter(180)), -16.8, hall=-8.5, echo=-15); d.add('piano8', tp(T['piano8'], .05, 3500), -26, hall=-10); d.add('harp', pan(tp(T['harp'], .05, 6500).mean(1), -.35), -26, hall=-9, echo=-15); d.add('str', s.fx(flt(T['str'], 350, 5200), pb.Chorus(.6, .2, 9, 0, .4)), -28.5, hall=-8, duck=.3)
d.add('pad', flt(T['pad'], 200, 2800), -27, hall=-9, duck=.4); d.add('fx', T['fx'], -37, hall=-8)
y = d.mix('sweet', rt=1.9, hallg=-3, hallduck=.2, echoduck=.15, fb=.38, ehi=3400, lufs=-14.8, high=3.5, pres=2.5); picture('sweet', y, 28, (8, 16, 24)); stems('sweet', d, 'riff', 'piano')
