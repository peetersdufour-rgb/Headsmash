# Helpers for writing the songs: patterns, chopped voices, guitar strums, and a desk where every part gets a loudness instead of a guess.
import engine
from engine import *

VEL = {'X': 1.15, 'x': 1., 'o': .72, '-': .45, ',': .28, '.': 0}


def J(sd=.05): return 1 + sd * engine.rng.normal()


def beat(s, name, x, bars, pat, g=1., hum=.0022):   # drum patterns as text, one character for every sixteenth
    for i, b in enumerate(bars):
        p = pat if isinstance(pat, str) else pat[b % len(pat)]
        for st, c in enumerate(p):
            if VEL[c]: s.put(name, x[engine.rng.integers(len(x))] if isinstance(x, list) else x, b, st, g * VEL[c] * J(), hum)


def kicks(s, x, bars, pat='x...x...x...x...', g=1.):
    for b in bars:
        p = pat if isinstance(pat, str) else pat[b % len(pat)]
        for st, c in enumerate(p):
            if VEL[c]: s.kick(x, b, st, g * VEL[c])


def seq(s, name, fn, bars, pats, tr=0, vel=1., gate=1., **kw):   # pats: one list for every bar of (step, midi, steps long, strength)
    for b in bars:
        for st, m, ln, v in pats[b % len(pats)]:
            for mm in (m if isinstance(m, tuple) else (m,)): s.note(name, fn, b, st, mm + tr, ln * gate, np.clip(v * vel * J(.04), .05, 1.), **kw)


def comp(s, name, fn, bars, chords, rhythm, tr=0, vel=1., gate=1., strum=0., pick=None, **kw):   # chords in a rhythm of (step, steps long, strength)
    for b in bars:
        ch = chords[b % len(chords)][1]; ch = ch if pick is None else [ch[i] for i in pick]; R = rhythm[b % len(rhythm)] if isinstance(rhythm[0], list) else rhythm
        for st, ln, v in R:
            for i, m in enumerate(ch): s.note(name, fn, b, st + i * strum, m + tr, ln * gate, np.clip(v * vel * J(.05), .05, 1.), **kw)


def low(s, name, fn, bars, chords, rhythm, vel=1., gate=.92, **kw):   # bass: rhythm of (step, interval above the root, steps long, strength)
    for b in bars:
        R = rhythm[b % len(rhythm)] if isinstance(rhythm[0], list) else rhythm
        for st, iv, ln, v in R: s.note(name, fn, b, st, chords[b % len(chords)][0] + iv, ln * gate, np.clip(v * vel, .05, 1.), **kw)


def chop(x, dur, off=.12, a=.007, r=.035, scoop=-1.2, tau=.028, fall=0.):   # a piece cut out of a longer sung note, with a little slide into it
    n = int((dur + r) * SR); t = np.arange(n) / SR; p = off * SR + np.cumsum(2 ** ((scoop * np.exp(-t / tau) + fall * np.clip((t - dur * .6) / max(dur * .4, .02), 0, 1)) / 12)); p = p[p < len(x) - 2]; t = t[:len(p)]
    i = p.astype(int); w = (p - i)[:, None]; return (x[i] * (1 - w) + x[i + 1] * w) * (np.clip(t / a, 0, 1) * np.clip((dur + r - t) / r, 0, 1))[:, None]


def sung(s, name, bank, bars, pats, tr=0, g=1., layer=.35, gate=.86, vow=('a', 'o'), **kw):   # voice chops: the sampled choir, with the synthetic voice under it for a clear edge
    for b in bars:
        for st, m, ln, v in pats[b % len(pats)]:
            d = s.sec(ln * gate); x = chop(bank[m + tr], d, **kw); x = x / (np.sqrt((x ** 2).mean()) + 1e-6) * .13
            if layer: y = fit(voice(m + tr, d, .8, *vow, up=-1.2), len(x)); x = x + y / (np.sqrt((y ** 2).mean()) + 1e-6) * .13 * layer
            s.put(name, x, b, st, g * v, .002)


def pump(s, depth=.75, T=.32, p=1.6):
    g = np.ones(s.N); n = int(T * SR); x = np.linspace(0, 1, n); shp = 1 - depth * (1 - x) ** p; a = int(.004 * SR); pre = np.linspace(1, shp[0], a)
    for i in s.kicks:
        j = (np.arange(n) + i) % s.N; g[j] = np.minimum(g[j], shp); j = (np.arange(a) + i - a) % s.N; g[j] = np.minimum(g[j], pre)
    return g[:, None]


loud = engine.lufs_of


class Desk:
    def __init__(d, s): d.s = s; d.o = {}; d.h = np.zeros((s.N, 2)); d.e = np.zeros((s.N, 2)); d.r = np.zeros((s.N, 2))

    def add(d, name, x, lufs, hall=None, echo=None, room=None, duck=None, auto=None, T=.32):   # loudness while it plays, then what goes to the reverbs and the echo (dB)
        x = x * 10 ** ((lufs - loud(x)) / 20)
        if auto is not None: x = x * (auto[:, None] if auto.ndim == 1 else auto)
        if hall is not None: d.h += x * 10 ** (hall / 20)
        if room is not None: d.r += x * 10 ** (room / 20)
        if echo is not None: d.e += x * 10 ** (echo / 20)
        d.o[name] = x * pump(d.s, duck, T) if duck else x

    def mix(d, name, rt=2., hallduck=.45, echoduck=.3, steps=3, fb=.42, ehi=4200, lufs=-14., low=0., high=0., glue=2., hallg=0., echohall=-8., show=True, pres=0.):
        s = d.s
        if np.abs(d.e).max() > 0: e = s.echo(d.e, steps, fb, hi=ehi); d.o['echo'] = e * pump(s, echoduck); d.h += e * 10 ** (echohall / 20)
        if np.abs(d.h).max() > 0: d.o['hall'] = s.hall(d.h, rt) * pump(s, hallduck) * 10 ** (hallg / 20)
        if np.abs(d.r).max() > 0: d.o['room'] = s.hall(d.r, .55, .006, 350, 9000, 5)
        x = sum(d.o.values()); y = s.master(s.fx(x, pb.PeakFilter(3300, pres, .55)) if pres else x, lufs, low, high, glue)
        if show: report(name, y, d.o)
        P = S + 'music/out/' + name; os.makedirs(S + 'music/out', exist_ok=True); sf.write(P + '.wav', y.astype(np.float32), SR, subtype='PCM_16')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', P + '.wav', '-c:a', 'libmp3lame', '-b:a', '160k', P + '.mp3'], check=True); return y


def clash(chords, *parts):   # long notes that rub a semitone against the chord
    for nm, pats in parts:
        for i, p in enumerate(pats):
            b, ch = chords[i % len(chords)]; pc = {x % 12 for x in ch} | {b % 12}
            for st, m, ln, v in p:
                for mm in (m if isinstance(m, tuple) else (m,)):
                    if mm % 12 not in pc and ln >= 2 and any((mm - q) % 12 in (1, 11) for q in pc): print(f'   {nm} bar {i+1} step {st}: {mm} against {sorted(pc)}')


def bankfn(name, prog, notes, dur=.8, r=.06, vel=100, a=0.):   # a sampled instrument as something the patterns can play
    B = gm(prog, notes, dur, vel); L = np.mean([np.sqrt((x[:int(.25 * SR)] ** 2).mean()) for x in B.values()]); B = {m: x * .13 / L for m, x in B.items()}

    def f(m, d, v):
        x = B[m]; n = min(len(x), int((d + r) * SR)); y = x[:n].copy(); k = min(n, int(r * SR)); y[-k:] *= np.linspace(1, 0, k)[:, None] ** 1.5
        if a: k = min(n, int(a * SR)); y[:k] *= np.linspace(0, 1, k)[:, None]
        return y * (.25 + .75 * v)
    f.__name__ = name; return f


def slap(m, dur, vel=.9, idx=3.4, tau=.05, dec=.34):   # the bouncing bass of slap house: a bright knock that falls into a round low note
    f = hz(m); e = env(dur, .002, dec, .32, .045); n = len(e); t = np.arange(n) / SR; ph = 2 * np.pi * np.cumsum(f * (1 + .35 * np.exp(-t / .009))) / SR; I = idx * (.4 + .6 * vel) * np.exp(-t / tau) + .75 * np.exp(-t / .3)
    y = .8 * np.sin(ph + I * np.sin(ph)) + .45 * np.sin(ph) + .22 * np.exp(-t / .07) * np.sin(2 * ph + 1.6 * np.exp(-t / .03) * np.sin(3 * ph)); y = np.tanh(y * 1.5) * e * (.35 + .65 * vel); return np.stack([y, y], 1) * .6


def talk(m, dur, vel=.85, v0='o', v1='a', up=-1.5):   # a robot voice
    x = voice(m, dur, vel, v0, v1, up, 3, 1.02, .02) + .5 * voice(m - 12, dur, vel, v0, v1, up, 2, 1.02, .0); return np.tanh(x * 2.2) * .5


def picture(name, y, bars, marks=()):   # what the track looks like: pitch over time, and how loud it is
    import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt; from scipy.signal import stft
    f, t, Z = stft(y.mean(1)[::2], SR / 2, nperseg=4096, noverlap=2048); fr = np.geomspace(35, 10500, 220); P = np.stack([np.interp(fr, f, c) for c in (np.abs(Z) ** 2).T], 1); D = 10 * np.log10(P + 1e-12); fig, ax = plt.subplots(2, 1, figsize=(13, 5), gridspec_kw={'height_ratios': [4, 1]}, sharex=True)
    b = t / t[-1] * bars; ax[0].pcolormesh(b, np.arange(220), D, vmin=D.max() - 62, vmax=D.max(), cmap='magma', shading='auto', rasterized=True); q = [50, 100, 200, 400, 800, 1600, 3200, 6400]; ax[0].set_yticks([np.interp(v, fr, np.arange(220)) for v in q], q); w = int(.1 * SR); e = np.sqrt((y[:len(y) // w * w].reshape(-1, w * 2) ** 2).mean(1)); ax[1].plot(np.linspace(0, bars, len(e)), 20 * np.log10(e + 1e-6), lw=.6); ax[1].set_ylim(-35, -5); ax[1].set_xticks(range(0, bars + 1, 4))
    for m in marks: ax[0].axvline(m, color='w', lw=.5)
    ax[0].set_title(name); fig.tight_layout(); fig.savefig(S + f'music/out/{name}.png', dpi=75); plt.close(fig)


def thump(name='bd_haus', semis=0, hi=7000, drive=2.2, click=.1):   # a kick that a small speaker can show too: some warmth on top of the low note and a soft tick
    k = smp(name, semis, None, hi); k = np.tanh(k * drive) / np.tanh(drive); n = len(k); t = np.arange(n) / SR; c = flt(engine.rng.standard_normal((n, 2)), 1500, 6000) * np.exp(-t / .0035)[:, None]; b = flt(k, 150, 700) * np.exp(-t / .05)[:, None]
    return k + b * .5 + c / np.abs(c).max() * click


def mid(s, name, bars, chords, rhythm, c0=1500, c1=330, tau=.08, vel=.9): low(s, name, saws, bars, chords, rhythm, vel, n=1, det=0, c0=c0, c1=c1, tau=tau, q=1.1, a=.003, d=.2, su=.45, r=.05, width=0, key=.2, drive=.6)   # the part of the bass that a phone plays
