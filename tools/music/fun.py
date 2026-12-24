# Goofy sounds for a party game: a quacking lead, head bonks, a slide whistle, brass that falls off, a crowd, a rubber bass, tumbling toms.
from kit import *


def quack(m, dur, vel=.8, scoop=-2.2, f=(520, 1750, 950), q=3.2, pw=.28, a=.005, r=.05, drive=1.6, body=.5, vib=.16):   # a nasal, cheeky lead: a pulse wave through a mouth that opens and closes
    e = env(dur, a, .22, .72, r); n = len(e); t = np.arange(n) / SR; fr = hz(m) * 2 ** ((scoop * np.exp(-t / .024) + vib * np.sin(2 * np.pi * 5.7 * t) * np.clip((t - .14) / .2, 0, 1)) / 12); p = engine.rng.random() * .5
    x = _saw_(fr, p) - _saw_(fr, p + pw); k = np.clip(t / .055, 0, 1); k = k * k * (3 - 2 * k); d = np.exp(-np.maximum(0, t - .055) / .13); fc = (f[0] + (f[1] - f[0]) * k) * d + f[2] * (1 - d); fc = fc * 2 ** ((m - 69) / 12 * .45)
    y = engine._svf(x, fc, q, 1) + .45 * engine._svf(x, np.minimum(fc * 2.6, 9000), q, 1) + body * flt(x, None, 900, 1) * .5; y = np.tanh(y * drive) / np.tanh(drive) * e * (.35 + .65 * vel); return np.stack([y, y], 1) * .42


def _saw_(f, p): return engine._saw(f, p % 1.)


def rubber(m, dur, vel=.8, idx=2.6, tau=.09, scoop=5., a=.002, d=.22, su=.25, r=.06, wob=0.):   # a rubber band: it snaps down onto its note and wobbles
    e = env(dur, a, d, su, r); n = len(e); t = np.arange(n) / SR; fr = hz(m) * 2 ** ((scoop * np.exp(-t / .011) + wob * np.exp(-t / .16) * np.sin(2 * np.pi * 11 * t)) / 12); ph = 2 * np.pi * np.cumsum(fr) / SR
    y = np.sin(ph + (idx * vel * np.exp(-t / tau) + .35) * np.sin(ph)) + .3 * np.exp(-t / .05) * np.sin(3 * ph); return pan(np.tanh(y * 1.2) * e * (.3 + .7 * vel), 0, .5)


def bonk(f0=430., power=1., hollow=1., g=1.):   # a knock on a big hollow head: a wooden "tok" that dips in pitch, a dull thump under it, a tiny echo of the skull
    n = int(.42 * SR); t = np.arange(n) / SR; r = np.random.default_rng(int(f0)); y = np.zeros(n)
    for k, a, T in ((1, 1., .062), (1.52, .55 * hollow, .04), (2.47, .42 * hollow, .024), (3.9, .22, .012), (5.6, .12, .007)): y += a * np.sin(2 * np.pi * f0 * k * (t + .10 * .012 * (1 - np.exp(-t / .012)))) * np.exp(-t / T)
    th = np.sin(2 * np.pi * np.cumsum(72 + 120 * np.exp(-t / .018)) / SR) * np.exp(-t / .085) * power; c = flt(r.standard_normal(n), 900, 5200) * np.exp(-t / .0022) * .9; y = y * .8 + th * .9 + c; y *= np.minimum(1, t / .0006)
    y = np.tanh(y * 1.3); d = int(.011 * SR); z = np.stack([y + .22 * np.concatenate([np.zeros(d), y[:-d]]), y + .22 * np.concatenate([np.zeros(d + 170), y[:-d - 170]])], 1); return z / np.abs(z).max() * g


def slidewh(m0, m1, dur, vel=.7, vib=.35, ease=1.6, r=.05):   # a slide whistle from one note to another
    n = int((dur + r) * SR); t = np.arange(n) / SR; k = np.clip(t / dur, 0, 1) ** ease; m = m0 + (m1 - m0) * k + vib * np.sin(2 * np.pi * 7.5 * t) * np.clip(k * 2, 0, 1); f = hz(m); ph = 2 * np.pi * np.cumsum(f) / SR
    e = np.minimum(1, t / .025) * np.clip((dur + r - t) / r, 0, 1); y = np.sin(ph) + .16 * np.sin(2 * ph) + .07 * np.sin(3 * ph); nz = engine._svf(engine.rng.standard_normal(n), np.minimum(f * 1.4, 9000), 3., 1) * .16; return pan((y + nz) * e, 0, .45 * vel)


def crowd(syl='hey', g=1., n=14, seed=5, up=0.):   # a small crowd that shouts one syllable
    r = np.random.default_rng(seed); L = int(.62 * SR); t = np.arange(L) / SR; o = np.zeros((L, 2)); V = {'hey': (((560, 1), (1750, .6), (2550, .4), (3400, .2)), ((400, 1), (2050, .6), (2700, .4), (3500, .2))), 'ho': (((560, 1), (950, .6), (2500, .2), (3300, .1)), ((400, 1), (780, .5), (2400, .15), (3200, .08))), 'oh': (((640, 1), (1050, .7), (2550, .25), (3400, .12)), ((450, 1), (850, .5), (2450, .15), (3200, .08)))}[syl]
    for i in range(n):
        hi = i % 3; f0 = (118, 185, 250)[hi] * 2 ** ((r.normal() * 1.6 + up) / 12); d = int(abs(r.normal()) * .013 * SR); k = np.clip((t - .06) / .22, 0, 1); f = f0 * 2 ** ((2.6 * np.exp(-((t - .07) / .07) ** 2) - 5 * np.clip((t - .16) / .3, 0, 1)) / 12); sh = (1., 1.13, 1.22)[hi] * (1 + r.normal() * .03)
        src = flt(engine._saw(f, r.random()), None, 2800, 1) * np.clip((t - .025) / .03, 0, 1) + r.standard_normal(L) * (.30 * np.exp(-t / .035) + .03); y = np.zeros(L)
        for (fa, ga), (fb, gb) in zip(*V): y += (ga + (gb - ga) * k) * engine._svf(src, (fa + (fb - fa) * k) * sh, 6., 1)
        y *= np.minimum(1, t / .012) * np.exp(-np.maximum(0, t - (.15 + .05 * r.random())) / .075); y = np.concatenate([np.zeros(d), y[:L - d]]); o += pan(y, r.uniform(-.85, .85), 1.)
    o = np.tanh(flt(o, 180) / np.abs(o).max() * 2.2); return o / np.abs(o).max() * g


def brassfn(notes, dur=.9, vel=112, mix=.8, fall=0.):   # a brass section with a synthesizer behind it; fall: it drops off at the end of the note
    B = bankfn('brs', 61, notes, dur, .07, vel)

    def brass(m, d, v, fall=0.):
        x = B(m, d, v); s = saws(m, d, v, 5, .11, 5600, 1500, .1, .9, .010, .22, .6, .06, .7, 0, .3); n = max(len(x), len(s)); x = fit(x, n) + fit(s, n) * mix
        if fall: t = np.arange(n) / SR; p = np.cumsum(2 ** (np.where(t > d * .45, -fall * ((t - d * .45) / .16) ** 1.5, 0) / 12)); p = np.clip(p, 0, n - 2); i = p.astype(int); w = (p - i)[:, None]; x = (x[i] * (1 - w) + x[i + 1] * w) * np.clip((d * .45 + .2 - t) / .1, 0, 1)[:, None]
        return x
    return brass


def wah(x, lo=350, hi=2600, q=2.6, dry=.25, a=.004, r=.09):   # an automatic wah: the harder it is played, the wider the filter opens
    e = np.abs(x).max(1); ca, cr = np.exp(-1 / (a * SR)), np.exp(-1 / (r * SR)); e = _follow(e, ca, cr); e = np.clip(e / (np.percentile(e, 99) + 1e-9), 0, 1) ** .8; fc = lo * (hi / lo) ** e
    return np.stack([engine._svf(x[:, c].astype(float).copy(), fc, q, 1) for c in range(2)], 1) * 1.6 + x * dry


@njit(cache=True)
def _follow(e, ca, cr):
    y = np.empty(len(e)); v = 0.
    for i in range(len(e)): c = ca if e[i] > v else cr; v = e[i] + (v - e[i]) * c; y[i] = v
    return y


def tumble(s, name, bar, step, n=8, dt=1., g=1.):   # toms falling down the stairs
    T = [smp('drum_tom_hi_hard', x, 60, 9000, .28) for x in (5, 2, 0)] + [smp('drum_tom_mid_hard', x, 50, 9000, .3) for x in (2, 0, -2)] + [smp('drum_tom_lo_hard', x, 45, 9000, .34) for x in (1, -1, -3)]
    for i in range(n): x = T[int(i * (len(T) - 1) / max(1, n - 1))]; s.put(name, pan(x.mean(1), -.7 + 1.4 * i / max(1, n - 1)), bar, step + i * dt, g * (.75 + .25 * (i % 2 == 0)), .001)


def pop(f=520, g=1.):   # a mouth pop
    n = int(.09 * SR); t = np.arange(n) / SR; ph = 2 * np.pi * np.cumsum(f * (1 + 1.6 * np.clip(t / .028, 0, 1) ** 2)) / SR; y = np.sin(ph) * np.minimum(1, t / .002) * np.exp(-np.maximum(0, t - .012) / .011); return np.stack([y, y], 1) * g


def bars_of(P, k): return P[k % len(P)]


def at_step(L, st):   # the chord that sounds at this moment, when a bar has more than one: [(from step, notes)]
    return [x for x in L if x[0] <= st + .01][-1][1]


def comp2(s, name, fn, bars, L, rhythm, vel=1., strum=0., **kw):
    for b in bars:
        R = rhythm[b % len(rhythm)] if isinstance(rhythm[0], list) else rhythm
        for st, ln, v in R:
            for i, m in enumerate(at_step(L[b % len(L)], st)): s.note(name, fn, b, st + i * strum, m, ln, np.clip(v * vel * J(.05), .05, 1.), **kw)


def sour(name, lead, chords, warn=2):   # moments where a tune and the chord under it rub
    for b, p in enumerate(lead):
        for st, m, ln, v in p:
            c = {x % 12 for x in at_step(chords[b % len(chords)], st)}
            if m % 12 not in c and ln >= warn and any((m - q) % 12 in (1, 11) for q in c): print(f'   {name}: bar {b+1} step {st}: note {m} against {sorted(c)}')
