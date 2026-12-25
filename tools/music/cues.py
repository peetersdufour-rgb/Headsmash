# Two short build-ups that fit every match theme (no notes that could clash with a key):
#   intro  Battle Royale: a rising wind, a drum roll and a reversed cymbal for 3.28 s, then one big soft hit on SMASH (the map's theme starts on it)
#   rise   the last seconds of a Classic match: a snare roll that gets closer and louder for 7 s
from kit import *
engine.rng = np.random.default_rng(5); HIT = 3.28; N = lambda t: int(t * SR)


def lay(n, *P):   # (sound, start, level)
    y = np.zeros((n, 2))
    for x, t, g in P: i = N(t); k = min(len(x), n - i); y[i:i + k] += x[:k] * g
    return y


def roll(T, step0, step1, g0, g1, S):   # a drum roll that gets faster and louder
    y = np.zeros((N(T + .4), 2)); t = 0.; i = 0
    while t < T - .02: k = t / T; x = S[i % len(S)]; j = N(t); y[j:j + len(x)][:len(y) - j] += x[:len(y) - j] * (g0 + (g1 - g0) * k ** 1.6) * (1 + .06 * engine.rng.normal()); t += step0 + (step1 - step0) * k; i += 1
    return y[:N(T)]


sn = [flt(smp('drum_snare_soft', x, 200, 7000, .10), None, 6500) for x in (0, .3, -.3)]; tm = [flt(smp('drum_tom_lo_soft', x, 60, 2500, .22), None, 2600) for x in (-2, -1.6)]; rv = smp('drum_cymbal_open', -1, 700, 8000, None, None, 1., True); cr = smp('drum_cymbal_soft', -1, 500, 8000, 1.1)
bo = smp('bd_boom', 0, None, 900, .5); kk = thump('bd_haus', -2, 3000, 2., .06); cl = flt(clap(1400, .13), None, 6000)
def sub(T, f0, f1): t = np.arange(N(T)) / SR; y = np.sin(2 * np.pi * np.cumsum(f1 + (f0 - f1) * np.exp(-t / .07)) / SR) * np.exp(-t / .42); return np.stack([y, y], 1)
wind = riser(HIT, 260, 5200, .5)
a = lay(N(HIT + 2.6), (wind, 0, .75), (roll(HIT, .16, .085, .10, .62, tm), 0, .9), (roll(HIT - .3, .125, .0625, .04, .5, sn), .3, .55), (rv, max(0., HIT - len(rv) / SR), .55),
        (sub(1.6, 130, 46), HIT, .85), (kk, HIT, .9), (bo, HIT, .5), (cl, HIT, .55), (cr, HIT, .6))
b = lay(N(7.4), (riser(7., 240, 5200, .5), 0, .62), (roll(7., .25, .0625, .06, .62, sn), 0, .8), (rv, max(0., 7. - len(rv) / SR), .4))


def air(x, wet=-15., rt=1.1):   # a room around it
    r = np.random.default_rng(3); n = N(rt); t = np.arange(n) / SR; ir = flt(r.standard_normal((n, 2)), 300, 5200) * np.exp(-6.9 * t / rt)[:, None]; ir /= np.sqrt((ir ** 2).sum() / 2); y = np.concatenate([x, np.zeros((n, 2))]); M = sfft.next_fast_len(len(y) + n, True)
    w = sfft.irfft(sfft.rfft(y, M, axis=0) * sfft.rfft(ir, M, axis=0), M, axis=0)[:len(y)]; return y + w * 10 ** (wet / 20) * 3


C = {'intro': air(a)[:N(HIT + 2.6)], 'rise': air(b, -18.)[:N(7.4)]}; S_ = S + 'music/out/'
for k, L in (('intro', -14.5), ('rise', -17.)):
    x = C[k]; x[-N(.5):] *= np.linspace(1, 0, N(.5))[:, None] ** 1.5; x = pb.Pedalboard([pb.HighpassFilter(38), pb.PeakFilter(3300, -2, .7)])(x.astype(np.float32).T, SR, reset=True).T.astype(float); x = x * 10 ** ((L - lufs_of(x)) / 20); x = pb.Pedalboard([pb.Limiter(-1.5, 120)])(x.astype(np.float32).T, SR, reset=True).T.astype(float)
    x = np.clip(x, -.93, .93); C[k] = x; sf.write(S_ + 'cue_' + k + '.wav', x.astype(np.float32), SR); e = [20 * np.log10(np.sqrt((x[N(t):N(t + .25)] ** 2).mean()) + 1e-6) for t in np.arange(0, len(x) / SR - .25, .5)]; print(k, f'{len(x)/SR:.2f} s, {lufs_of(x):.1f} LUFS, peak {np.abs(x).max():.2f}; level every half second', ' '.join(f'{v:.0f}' for v in e))
