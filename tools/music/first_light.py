# 3. First Light: floating, electronic and soft, in the spirit of the opening of the owner's own song, but a new piece. 116 beats a minute, A major. Dark chords slowly open up, a piano repeats a small riff that floats over them.
from warm import *
s = Song(116, 32, .53, 43); R = range; A, B, C, D = [*R(0, 8)], [*R(8, 16)], [*R(16, 24)], [*R(24, 32)]
Fs4, G4s, A4, B4, Cs5, D5, E5, Fs5, Gs5, A5 = 66, 68, 69, 71, 73, 74, 76, 78, 80, 81
CH = [(42, (57, 61, 64, 68)), (38, (57, 61, 64, 66)), (45, (56, 59, 61, 64)), (40, (56, 59, 61, 66))]; L = [[(0, c)] for _, c in CH]
RF = [[(0, E5, 1.9, 1), (2, Cs5, 1.9, .82), (4, B4, 1.9, .85), (6, Cs5, 7, .95), (14, A4, 1.9, .75)], [(0, B4, 2.9, .92), (3, Cs5, 2.9, .85), (6, E5, 8, 1)], [(0, E5, 1.9, 1), (2, Cs5, 1.9, .82), (4, B4, 1.9, .85), (6, Cs5, 7, .95), (14, A4, 1.9, .75)], [(0, B4, 2.9, .92), (3, G4s, 2.9, .8), (6, Fs4, 8, .9)]]
RD = [RF[0], RF[1], [(0, E5, 1.9, 1), (2, Cs5, 1.9, .82), (4, B4, 1.9, .85), (6, E5, 7, .98), (14, Cs5, 1.9, .8)], [(0, Fs5, 2.9, 1), (3, E5, 2.9, .85), (6, B4, 8, .9)]]
MB = [[(0, A4, 5.7, .85), (6, Cs5, 5.7, .92), (12, E5, 3.8, .9)], [(0, Fs5, 5.7, 1), (6, E5, 1.9, .8), (8, Cs5, 7, .88)], [(0, B4, 5.7, .88), (6, E5, 5.7, .95), (12, Cs5, 3.8, .85)], [(0, B4, 11, .9)]]; RF8 = RF + RD
sour('riff', RF, L); sour('riff 2', RD, L); sour('middle', MB, L)

K = thump('bd_haus', -1, 2400, 1.6, .03); kicks(s, K, A[4:] + B + D, 'x...x...x...x...', .9); s.kicks += [int(s.at(b, st)) for b in A[:4] + C for st in (0, 4, 8, 12)]   # the breathing goes on where the kick rests
hc = [smp('drum_cymbal_closed', x, 5000, 10000, .03) for x in (-1, -.6)]; ho = smp('drum_cymbal_open', -1, 4500, 9500, .07, .14); beat(s, 'hat', ho, B + D, '..x...x...x...x.', .7); beat(s, 'hat', hc, A[4:] + B + D, 'o.,,o.,,o.,,o.,,', .6); beat(s, 'shk', [shaker(1, b) for b in (.75, .85, .8)], B + D, '-,o,-,o,-,o,-,o,')
sp = [flt(smp('perc_snap', x, 400, 8000, .09), None, 6500) for x in (-1, -.5)]; cl = [flt(clap(1300, .08), None, 4800) for _ in R(4)]; beat(s, 'snap', sp, A[4:] + B + C[4:] + D, '....x.......x...', .9); beat(s, 'clap', cl, B + D, '....x.......x...', .8); beat(s, 'rim', smp('elec_wood', -5, 300, 4500, .06), B + D, ['.......x..x.....', '...x......x..,..'], .6)

# the chords: soft and dark at first, then the filter opens, like the sun coming up
HT = [[(0, 2.4, .9), (3, 2.4, .72), (6, 3.4, .85), (10, 2.4, .72), (13, 2.6, .62)], [(0, 2.4, .88), (3, 2.4, .7), (6, 3.4, .85), (10, 3.4, .75), (14, 1.8, .6)]]
def stab(m, d, v): return saws(m, d, v, 5, .12, 5200, 2600, .35, .6, .012, .5, .7, .16, .8)
chords(s, 'stab', stab, A + B + C + D, L, HT); ep = play('ep', sf2(4, sorted({m for _, c in CH for m in c}), 2., 72, font=FL), .2, .004); chords(s, 'ep', ep, A + B + C + D, L, HT, strum=.05)
cut = s.curve([(0, 420), (4, 620), (8, 1150), (12, 1500), (15.8, 1700), (16, 700), (20, 620), (23.8, 1400), (24, 1500), (30, 1900), (31.3, 1500), (32, 420)]); cut = np.convolve(np.pad(cut, 4000, mode='wrap'), np.ones(4001) / 4001, 'same')[4000:-4000]; s.t['stab'] = lp(s.t['stab'], cut, .8, True)
for b in R(32): s.put('pad', cloud(CH[b % 4][1], s.sec(15.5), .55, 760), b, 0)

BL = [[(0, r, 5.6, 1), (6, r, 3.6, .8), (10, r, 2.6, .8), (14, f, 1.8, .7)] for r, f in ((42, 40), (38, 40), (33, 35), (40, 41))]; seq(s, 'sub', bass, A[4:] + B + D, BL, h=(1, .4, .16, .08), growl=.4, tau=.25, r=.06); fb = play('fb', sf2(33, sorted({m for p in BL for _, m, _, _ in p}), 1.2, 88), .07); line(s, 'bassg', fb, B + D, BL, loose=.02); seq(s, 'sub', bass, C, [[(0, r, 14, .8)] for r in (42, 38, 33, 40)], h=(1, .3, .1), growl=.4, tau=.3, r=.1)

pn = play('piano', smooth(grand(set(R(54, 94)), 7), (0, -7, -12, -17), 8.), .35); line(s, 'piano', pn, A + B, RF, loose=.05); line(s, 'piano', pn, D, RF8, loose=.05); line(s, 'piano', pn, C, MB, loose=.05); seq(s, 'pluck', pluck, B, RF, vel=.8); seq(s, 'pluck', pluck, D, RF8, vel=.8); line(s, 'high', pn, D, RF8, 12, .42, loose=.07)
gt = play('gtr', smooth(sf2(26, sorted(set(R(52, 80))), 2.2, 84, font=FL)), .2); line(s, 'gtr', gt, D, below(RF8, L * 2), vel=.8, loose=.04)
rv = smp('drum_cymbal_open', -2, 900, 8000, None, None, 1., True)
for b in (8, 24, 0): s.put('fx', rv, b, -len(rv) / s.spb * 4, .5)
s.put('fx', riser(s.sec(28), 300, 3800, .12), 22, 4)

d = Desk(s); T = s.t; tp = lambda x, w=.07, hi=8000: tape(s, x, w, hi); hu = s.curve([(0, .72), (4, .85), (8, 1), (16, 1), (16.05, .8), (23.9, 1), (31, 1), (32, .72)])
d.add('kick', T['kick'], -18.5); d.add('sub', flt(T['sub'], None, 700), -20, duck=.55, T=.24); d.add('bassg', flt(T['bassg'], 60, 2500), -24, duck=.35, T=.2, room=-20)
d.add('hat', pan(T['hat'].mean(1), .15), -33); d.add('shk', pan(T['shk'].mean(1), -.3), -35); d.add('snap', T['snap'], -29, room=-7, hall=-11); d.add('clap', T['clap'], -29, room=-8, hall=-11); d.add('rim', pan(T['rim'].mean(1), -.4), -36, room=-7)
d.add('stab', s.fx(tp(T['stab'], .08, 7000), pb.HighpassFilter(170), pb.Chorus(.5, .2, 8, 0, .3)), -22, hall=-11, echo=-17, duck=.35, T=.28, auto=hu); d.add('ep', s.fx(tp(T['ep'], .1, 3600), pb.HighpassFilter(150)), -26.5, hall=-12, duck=.25, T=.26); d.add('pad', flt(T['pad'], 180, 2400), -28.5, hall=-10, duck=.35, T=.28)
d.add('piano', s.fx(tp(T['piano'], .06, 7000), pb.HighpassFilter(180)), -17, hall=-8, echo=-12); d.add('pluck', T['pluck'], -26, hall=-10, echo=-12); d.add('high', tp(T['high'], .08, 5000), -31, hall=-7, echo=-12); d.add('gtr', pan(tp(T['gtr'], .06, 4500).mean(1), .4), -27, room=-10, hall=-10); d.add('fx', T['fx'], -36, hall=-8)
y = d.mix('w3', rt=2.6, hallg=-2, hallduck=.25, echoduck=.2, steps=3, fb=.45, ehi=2600, lufs=-15., high=4.5, pres=3.); picture('w3', y, 32, (8, 16, 24)); stems('w3', d, 'piano', 'stab', 'ep')
