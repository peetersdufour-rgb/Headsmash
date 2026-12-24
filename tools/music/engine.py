# A small studio for electronic music: synthesizers, drums, reverb, echo, pumping, mastering. Every song is a loop: whatever rings on past the
# end comes back in at the start, so it can play forever without a seam.
import sys, os, struct, subprocess, glob, tempfile
import os
S = os.environ['HS_WORK'].rstrip('/')+'/'
sys.path.insert(0, S + 'pylib')
import numpy as np, soundfile as sf
from numba import njit
from scipy import fft as sfft
from scipy.signal import butter, sosfilt, resample_poly
import pedalboard as pb, pyloudnorm as pyln
SR = 44100
rng = np.random.default_rng(7)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)


# ---------------------------------------------------------------- building blocks
@njit(cache=True, fastmath=True)
def _saw(f, p):
    n = len(f); y = np.empty(n)
    for i in range(n):
        dt = f[i] / SR; v = 2 * p - 1
        if p < dt: t = p / dt; v -= t + t - t * t - 1
        elif p > 1 - dt: t = (p - 1) / dt; v -= t * t + t + t + 1
        y[i] = v; p += dt
        if p >= 1: p -= 1
    return y


@njit(cache=True, fastmath=True)
def _svf(x, fc, q, mode):   # a filter whose cutoff may move at every sample; mode 0 low, 1 band, 2 high
    n = len(x); y = np.empty(n); a = 0.; b = 0.; k = 1 / q
    for i in range(n):
        g = np.tan(np.pi * min(fc[i], SR * .45) / SR); a1 = 1 / (1 + g * (g + k)); a2 = g * a1; a3 = g * a2
        v3 = x[i] + 1e-18 - b; v1 = a1 * a + a2 * v3; v2 = b + a2 * a + a3 * v3; a = 2 * v1 - a; b = 2 * v2 - b
        y[i] = v2 if mode == 0 else (v1 * k if mode == 1 else x[i] - k * v1 - v2)
    return y


@njit(cache=True, fastmath=True)
def _bq(x, sos):   # biquads in a row over a stereo signal
    y = x.copy(); n = len(y)
    for s in range(len(sos)):
        b0, b1, b2, _, a1, a2 = sos[s]
        for c in range(y.shape[1]):
            p = 0.; q = 0.
            for i in range(n): v = y[i, c] + 1e-18; o = b0 * v + p; p = b1 * v - a1 * o + q; q = b2 * v - a2 * o; y[i, c] = o
    return y


def sos_run(sos, x): return _bq(x[:, None], sos)[:, 0] if x.ndim == 1 else _bq(np.ascontiguousarray(x, dtype=float), sos)


KW = np.array([[1.5308412300503478, -2.6509799951547297, 1.169079079921587, 1, -1.6636551132560204, .7125954280732254], [1, -2, 1, 1, -1.9891696736297957, .9891990357870394]])   # the loudness standard's ear curve (BS.1770) at 44.1 kHz


def lufs_of(x):   # loudness over the parts that play
    y = _bq(np.ascontiguousarray(x, dtype=float), KW) ** 2; c = np.concatenate([[0], np.cumsum(y.sum(1))]); w, h = int(.4 * SR), int(.1 * SR); i = np.arange(0, len(y) - w, h); z = (c[i + w] - c[i]) / w; L = -.691 + 10 * np.log10(z + 1e-12)
    a = z[L > -70]
    if not len(a): return -99.
    g = -.691 + 10 * np.log10(a.mean()) - 10; return -.691 + 10 * np.log10(z[(L > -70) & (L > g)].mean())


def lp(x, fc, q=.707, two=False):
    fc = np.broadcast_to(np.asarray(fc, float), (len(x),)).copy()
    f = lambda c: _svf(_svf(c, fc, .54, 0), fc, max(q, .54) * 1.6, 0) if two else _svf(c, fc, q, 0)
    return f(x.astype(float)) if x.ndim == 1 else np.stack([f(x[:, c].astype(float).copy()) for c in range(2)], 1)


def flt(x, lo=None, hi=None, order=2):
    if lo: x = sos_run(butter(order, lo, 'hp', fs=SR, output='sos'), x)
    if hi: x = sos_run(butter(order, hi, 'lp', fs=SR, output='sos'), x)
    return x


def env(hold, a=.004, d=.3, s=.6, r=.12):   # attack, decay to s, release after hold (seconds)
    n = int((hold + r * 5) * SR); t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)); e = e * e * (3 - 2 * e)
    e *= s + (1 - s) * np.exp(-np.maximum(0, t - a) / d); return e * np.where(t > hold, np.exp(-(t - hold) / r), 1)


def pan(x, p=0., g=1.):   # mono to stereo, p from -1 to 1
    return np.stack([x * np.cos((p + 1) * np.pi / 4), x * np.sin((p + 1) * np.pi / 4)], 1) * g * 1.25


# ---------------------------------------------------------------- instruments (a note: midi number, seconds, 0..1) -> stereo
def saws(m, dur, vel=.8, n=7, det=.13, c0=4000, c1=900, tau=.25, q=.8, a=.004, d=.5, su=.5, r=.15, width=.9, sub=0., drive=0., vib=0., key=.35):
    e = env(dur, a, d, su, r); N = len(e); t = np.arange(N) / SR; L = np.zeros(N); R = np.zeros(N); f0 = hz(m)
    for i in range(n):
        x = 0 if n == 1 else (i / (n - 1) * 2 - 1); f = np.full(N, f0 * 2 ** (x * det / 12 * (1 + .1 * rng.random())))
        if vib: f = f * 2 ** (vib / 12 * np.sin(2 * np.pi * 5.1 * t + i) * np.minimum(1, t / .5))
        y = _saw(f, rng.random()); w = x * width * (1 if i % 2 else -1); L += y * np.cos((w + 1) * np.pi / 4); R += y * np.sin((w + 1) * np.pi / 4)
    k = 2 ** ((m - 60) / 12 * key); fc = np.clip((c1 + (c0 - c1) * np.exp(-t / tau) * (.35 + .65 * vel)) * k, 40, 18000)
    o = np.stack([L, R], 1) / np.sqrt(n) * .5
    if sub: o += (np.sin(2 * np.pi * f0 / 2 * t) * sub)[:, None]
    o = lp(o, fc, q, True) * e[:, None] * (.3 + .7 * vel)
    return np.tanh(o * (1 + drive)) / (1 + drive * .5) if drive else o


def rhodes(m, dur, vel=.7, bright=1.):   # electric piano: a bell-like tine over a round body
    f = hz(m); n = int((dur + .5) * SR); t = np.arange(n) / SR; T = 1.9 * 2 ** ((60 - m) / 22)
    r2 = 14 if f * 14 < 9000 else (7 if f * 7 < 9000 else 4); w = 2 * np.pi * f * t; ph = rng.random() * 6
    body = np.sin(w + (.95 * vel * np.exp(-t / .7) + .12) * bright * np.sin(w + ph * .02)); tine = np.sin(w + .5 * vel * bright * np.exp(-t / .055) * np.sin(r2 * w))
    y = (.72 * body + .4 * tine) * np.exp(-t / T); y = y + .22 * vel * (y * y - np.mean(y * y)); y *= np.minimum(1, t / .003) * np.where(t > dur, np.exp(-(t - dur) / .09), 1)
    return pan(y, (m - 64) / 60, .55 * (.25 + .75 * vel))


def mallet(m, dur=.6, vel=.8, wood=1.):   # marimba-like pluck
    f = hz(m); n = int(.95 * SR); t = np.arange(n) / SR; y = np.zeros(n); T = .42 * 2 ** ((72 - m) / 18)
    for r, a, k in ((1, 1, 1), (2.0, .16, .5), (3.93, .34 * wood, .26), (9.2, .10 * wood, .1)):
        if f * r < 15000: y += a * np.sin(2 * np.pi * f * r * t + rng.random() * .2) * np.exp(-t / (T * k)) * (vel if r > 1 else 1)
    y += flt(rng.standard_normal(n), 1200, 5000) * np.exp(-t / .004) * .22 * vel; y *= np.minimum(1, t / .0012)
    return pan(y, (m - 72) / 40, .5 * (.3 + .7 * vel))


def bell(m, dur=1., vel=.7):   # soft glassy bell
    f = hz(m); n = int(2.2 * SR); t = np.arange(n) / SR; w = 2 * np.pi * f * t
    y = np.sin(w + 1.1 * vel * np.exp(-t / .22) * np.sin(3.5 * w)) * np.exp(-t / .7) + .4 * np.sin(2 * w + .5 * np.exp(-t / .1) * np.sin(7 * w)) * np.exp(-t / .35)
    return pan(y * np.minimum(1, t / .002), .15, .34 * (.3 + .7 * vel))


def bass(m, dur, vel=.8, h=(1, .55, .28, .16, .1, .06), tau=.22, a=.004, r=.05, growl=.35):   # round and deep, with enough overtones for a phone's speaker
    e = env(dur, a, .35, .72, r); n = len(e); t = np.arange(n) / SR; f = hz(m); y = np.zeros(n); f_t = f * (1 + .012 * np.exp(-t / .012)); ph = 2 * np.pi * np.cumsum(f_t) / SR
    for k, g in enumerate(h, 1): y += g * np.sin(k * ph) * (1 if k < 3 else growl + (1 - growl) * np.exp(-t / tau * (k / 3)))
    y = np.tanh(y * 1.25) * e * (.35 + .65 * vel); return np.stack([y, y], 1) * .62


def whistle(notes, N, spb, vel=.8, breath=.05, glide=.03, harm=(1, .12, .05), vibr=.22):   # a flute-like lead that glides from note to note: [(step, steps, midi, vel)]
    f = np.zeros(N); g = np.zeros(N); st = spb / 4
    for k, (s, d, m, v) in enumerate(notes):
        i, j = int(s * st), min(N, int((s + d) * st)); f[i:] = hz(m); L = j - i; t = np.arange(L) / SR; g[i:j] = np.maximum(g[i:j], np.minimum(1, t / .035) * np.minimum(1, (L / SR - t) / .05) * (.6 + .4 * np.exp(-t / .5)) * v)
    f[f == 0] = hz(notes[0][2]); a = np.exp(-1 / (glide * SR)); lf = sosfilt(butter(1, 1 / (2 * np.pi * glide), fs=SR, output='sos'), np.log(f) - np.log(f[0])) + np.log(f[0]); t = np.arange(N) / SR
    f = np.exp(lf) * 2 ** (vibr / 12 * np.sin(2 * np.pi * 5.3 * t)); g = flt(g, None, 40, 1); ph = 2 * np.pi * np.cumsum(f) / SR; y = sum(h * np.sin(k * ph) for k, h in enumerate(harm, 1))
    nz = _svf(rng.standard_normal(N), np.minimum(f * 1.5, 9000), 3., 1); return pan((y + nz * breath * 6) * g, 0, .5 * vel)


VOW = {'a': ((760, 1), (1180, .55), (2600, .28), (3500, .16)), 'o': ((430, 1), (820, .45), (2450, .14), (3300, .08)), 'e': ((520, 1), (1780, .42), (2520, .3), (3500, .16)), 'u': ((340, 1), (720, .3), (2350, .08), (3200, .05))}


def voice(m, dur, vel=.8, v0='a', v1='o', up=0., n=3, shift=1.12, air=.05):   # a sung syllable: a buzzing source through the mouth's resonances, gliding from one vowel to another
    e = env(dur, .018, .4, .75, .07); N = len(e); t = np.arange(N) / SR; k = np.clip(t / max(.08, dur * .7), 0, 1); k = k * k * (3 - 2 * k); o = np.zeros((N, 2))
    for i in range(n):
        x = (i - (n - 1) / 2); f = hz(m) * 2 ** ((x * .09 + up * np.exp(-t / .045) + .16 * np.sin(2 * np.pi * 5.4 * t + i) * np.clip((t - .15) / .3, 0, 1)) / 12)
        src = _saw(f, rng.random()); src = flt(src, None, 2600, 1) + air * rng.standard_normal(N); y = np.zeros(N)
        for (fa, ga), (fb, gb) in zip(VOW[v0], VOW[v1]): y += (ga + (gb - ga) * k) * _svf(src, (fa + (fb - fa) * k) * shift, 7., 1)
        o += pan(y, x * .55, 1.)
    return o * e[:, None] * (.3 + .7 * vel) * .62


def pad(ms, dur, vel=.6, c=900, a=.5, r=.7, n=5, det=.16): return sum(fit(saws(m, dur, vel, n, det, c * 1.25, c, 1.5, .6, a, 1., .9, r, 1.), int((dur + r * 5) * SR)) for m in ms)


def fit(x, n): return x[:n] if len(x) >= n else np.concatenate([x, np.zeros((n - len(x), 2))])


# ---------------------------------------------------------------- drums
_F = {f.split('/')[-1][:-5]: f for f in glob.glob(S + 'music/smp/**/*.flac', recursive=True)}
_C = {}


def smp(name, semis=0., lo=None, hi=None, dec=None, dur=None, g=1., rev=False, wide=0.):
    k = (name, semis, lo, hi, dec, dur, g, rev, wide)
    if k in _C: return _C[k]
    x, sr = sf.read(_F[name]); x = x if x.ndim == 2 else np.stack([x, x], 1)
    if semis:
        r = 2 ** (semis / 12); i = np.arange(0, len(x) - 1, r); j = i.astype(int); w = (i - j)[:, None]; x = x[j] * (1 - w) + x[j + 1] * w
    x = flt(x, lo, hi); t = np.arange(len(x)) / SR
    if dec: x = x * np.exp(-t / dec)[:, None]
    if dur: x = x[:int(dur * SR)]; m = min(len(x), 400); x[-m:] *= np.linspace(1, 0, m)[:, None]
    if wide: d = int(wide * SR); x = np.stack([x[:, 0], np.concatenate([np.zeros(d), x[:-d, 1]])], 1)
    x = x / (np.abs(x).max() + 1e-9) * g; _C[k] = x[::-1] if rev else x; return _C[k]


def clap(tone=1700, tail=.085, g=1.):
    n = int(.4 * SR); t = np.arange(n) / SR; o = np.zeros((n, 2))
    for c in range(2):
        nz = rng.standard_normal(n); e = sum(np.where(t >= d, np.exp(-(t - d) / .0055), 0) for d in (0, .0105 + .001 * c, .0215)) * .75 + np.where(t > .03, np.exp(-(t - .03) / tail), 0) * .8
        o[:, c] = (_svf(nz, np.full(n, float(tone)), 1.1, 1) + .5 * _svf(nz, np.full(n, tone * 2.3), 1.2, 1)) * e
    o = flt(o, 550, 9500); return o / np.abs(o).max() * g


def shaker(vel=1., bright=1.):
    n = int(.13 * SR); t = np.arange(n) / SR; o = flt(rng.standard_normal((n, 2)), 5200, 11000 * bright); e = np.minimum(1, t / .016) ** 1.5 * np.exp(-np.maximum(0, t - .016) / .028); return o * e[:, None] * .3 * vel


def riser(dur, f0=400, f1=9000, g=.4):
    n = int(dur * SR); t = np.arange(n) / n; x = rng.standard_normal((n, 2)); fc = f0 * (f1 / f0) ** t; return np.stack([_svf(x[:, c].copy(), fc, 1.6, 1) for c in range(2)], 1) * (t ** 2.2)[:, None] * g


def gm(prog, notes, dur=.5, vel=95, drum=False):   # single notes of the sampled instruments (FluidR3, MIT licence): {midi: stereo}
    notes = sorted(set(notes)); gap = dur + 1.6; ev = []; tpb = 480; T = lambda s: int(s * 2 * tpb); ch = 9 if drum else 0
    for i, m in enumerate(notes): ev += [(T(.1 + i * gap), bytes([0x90 | ch, m, vel])), (T(.1 + i * gap + dur), bytes([0x80 | ch, m, 0]))]
    trk = b'' if drum else bytes([0, 0xC0, prog]); last = 0
    vl = lambda v: (lambda a: bytes(a))([((v >> s) & 127) | (128 if s else 0) for s in range(21, -1, -7) if v >> s or s == 0])
    for t, b in sorted(ev, key=lambda e: e[0]): trk += vl(t - last) + b; last = t
    trk += vl(T(2)) + b'\xff\x2f\x00'; mid = b'MThd' + struct.pack('>IHHH', 6, 0, 1, tpb) + b'MTrk' + struct.pack('>I', len(trk)) + trk
    d = tempfile.mkdtemp(dir=S + 'music'); open(d + '/a.mid', 'wb').write(mid)
    subprocess.run(['fluidsynth', '-ni', '-g', '.7', '-R', '0', '-C', '0', '-r', str(SR), '-F', d + '/a.wav', '/usr/share/sounds/sf2/FluidR3_GM.sf2', d + '/a.mid'], capture_output=True, check=True)
    x, _ = sf.read(d + '/a.wav'); o = {}
    for i, m in enumerate(notes):
        a = int((.1 + i * gap - .004) * SR); y = x[a:a + int((gap - .05) * SR)].copy(); y[-2000:] *= np.linspace(1, 0, 2000)[:, None]; o[m] = y
    for f in ('/a.mid', '/a.wav'): os.remove(d + f)
    os.rmdir(d); return o


# ---------------------------------------------------------------- the mixing desk
class Song:
    def __init__(s, bpm, bars, swing=.54, seed=7):
        global rng
        rng = np.random.default_rng(seed); s.bpm, s.bars, s.spb = bpm, bars, 60 / bpm * SR; s.N = int(round(bars * 4 * s.spb)); s.swing = swing; s.t = {}; s.kicks = []; s.cache = {}

    def at(s, bar, step): return (bar * 16 + step + (0 if int(step) % 2 == 0 else (s.swing - .5) * 2)) * s.spb / 4   # samples; every second 16th comes late: the swing

    def sec(s, steps): return steps * s.spb / 4 / SR

    def trk(s, name):
        if name not in s.t: s.t[name] = np.zeros((s.N, 2))
        return s.t[name]

    def put(s, name, x, bar, step, g=1., hum=.0025):
        b = s.trk(name); i = int(s.at(bar, step) + (rng.normal() * hum * SR if hum else 0)) % s.N; x = x * g
        while len(x):
            k = min(len(x), s.N - i); b[i:i + k] += x[:k]; x = x[k:]; i = 0

    def note(s, name, fn, bar, step, m, steps, vel, **kw):   # three takes of every note, so that repeats are never identical
        k = (name, fn.__name__, m, round(steps, 2), round(vel, 1), rng.integers(3), str(kw))
        if k not in s.cache: s.cache[k] = fn(m, s.sec(steps), round(vel, 1), **kw)
        s.put(name, s.cache[k], bar, step, 1, .002)

    def kick(s, x, bar, step, g=1.): s.put('kick', x, bar, step, g, 0); s.kicks.append(int(s.at(bar, step)))

    def curve(s, pts):   # a control that moves over the song: [(bar, value)], from point to point
        b = np.arange(s.N) / s.spb / 4; return np.interp(b, [p[0] for p in pts], [p[1] for p in pts])

    def duck(s, name, depth=.7, T=.3, p=1.7, floor=0.):   # the pump: everything makes room for the kick
        g = np.ones(s.N); n = int(T * SR); x = np.linspace(0, 1, n); shp = 1 - depth * (1 - x) ** p; a = int(.004 * SR); pre = np.linspace(1, shp[0], a)
        for i in s.kicks:
            j = (np.arange(n) + i) % s.N; g[j] = np.minimum(g[j], shp); j = (np.arange(a) + i - a) % s.N; g[j] = np.minimum(g[j], pre)
        s.t[name] = s.t[name] * np.maximum(g, floor)[:, None]

    def conv(s, x, ir):   # wraps around the loop
        L = len(ir); M = sfft.next_fast_len(s.N + L, True); F = lambda y: sfft.rfft(y.astype(np.float32), M, axis=0, workers=1); y = sfft.irfft(F(x) * F(ir), M, axis=0, workers=1)[:s.N + L].astype(float); o = y[:s.N].copy(); o[:L] += y[s.N:s.N + L]; return o

    def hall(s, x, rt=1.8, pre=.02, lo=260, hi=8500, seed=3):
        r = np.random.default_rng(seed); n = int(rt * 1.25 * SR); t = np.arange(n) / SR; ir = np.zeros((n, 2)); nz = r.standard_normal((n, 2))
        for a, b, k in ((None, 500, .85), (500, 2200, 1.), (2200, 6000, .7), (6000, None, .38)): ir += flt(nz, a, b) * np.exp(-6.9 * t / (rt * k))[:, None]
        ir *= np.minimum(1, t / .012)[:, None]; ir = np.concatenate([np.zeros((int(pre * SR), 2)), ir]); ir = flt(ir, lo, hi); ir /= np.sqrt((ir ** 2).sum() / 2)
        m = x.mean(1, keepdims=True); return s.conv(x * .6 + m * .4, ir)

    def echo(s, x, steps=3, fb=.42, n=7, lo=350, hi=4200, wide=.85):   # from side to side, darker every time
        d = s.spb / 4 * steps; ir = np.zeros((int(d * n) + 3000, 2)); e = np.zeros(2600); e[0] = 1; g = 1.
        for k in range(1, n + 1):
            e = flt(e, lo, hi, 1); i = int(d * k); w = wide if k % 2 else -wide; ir[i:i + 2600, 0] += e * g * np.cos((w + 1) * np.pi / 4) * 1.3; ir[i:i + 2600, 1] += e * g * np.sin((w + 1) * np.pi / 4) * 1.3; g *= fb
        m = x.mean(1, keepdims=True); return s.conv(np.repeat(m, 2, 1), ir)

    def fx(s, x, *pl):   # studio effects, warmed up on the end of the loop so that the seam stays clean
        w = int(3 * SR); y = pb.Pedalboard(list(pl))(np.concatenate([x[-w:], x]).astype(np.float32).T, SR, reset=True).T; return y[w:w + s.N].astype(float)

    def master(s, x, lufs=-14., low=0., high=0., glue=2.):
        x = s.fx(x, pb.HighpassFilter(28), pb.LowShelfFilter(95, low, .7), pb.HighShelfFilter(7500, high, .7), pb.Compressor(-20, glue, 25, 180)); x = x * 10 ** ((lufs - lufs_of(x)) / 20)
        for _ in range(3):
            y = np.tanh(x * .9) / .9 * .35 + x * .65; y = s.fx(y, pb.Limiter(-1.2, 120)); y = np.clip(y, -.93, .93); x = x * 10 ** ((lufs - lufs_of(y)) / 20 * .9)
        return y


def report(name, y, stems=None):   # what ears would say, in numbers: loudness, balance from deep to bright, width, what is left on a phone's speaker
    nf = sfft.next_fast_len(len(y), True); P = np.abs(sfft.rfft(y.mean(1).astype(np.float32), nf)) ** 2; f = np.fft.rfftfreq(nf, 1 / SR); B = [(30, 60), (60, 120), (120, 250), (250, 500), (500, 1000), (1000, 2000), (2000, 4000), (4000, 8000), (8000, 16000)]
    b = np.array([10 * np.log10(P[(f >= a) & (f < z)].sum() + 1e-9) for a, z in B]); b -= b.max(); mid, side = y.mean(1), (y[:, 0] - y[:, 1]) / 2
    print(f"{name}: {len(y)/SR:.1f} s, {lufs_of(y):.1f} LUFS, peak {np.abs(y).max():.2f}, crest {20*np.log10(np.abs(y).max()/np.sqrt((y**2).mean())):.1f} dB, width {np.sqrt((side**2).mean()/(mid**2).mean()):.2f}\n   30-60-120-250-500-1k-2k-4k-8k-16k: " + ' '.join(f"{v:.0f}" for v in b))
    if stems:
        print(f'   on a phone speaker {lufs_of(flt(y, 200, None, 4)):.1f} LUFS')
        ph = lambda x: flt(x, 200, None, 4); print('   each part, loudness (and through a phone speaker): ' + ', '.join(f"{k} {lufs_of(v):.0f} ({lufs_of(ph(v)):.0f})" for k, v in stems.items() if np.abs(v).max() > 1e-4))
