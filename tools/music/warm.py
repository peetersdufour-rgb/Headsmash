# Warm, real instruments: recorded grand piano (Salamander, by Alexander Holm) and a second collection of sampled instruments (GeneralUser GS, by S. Christian Collins),
# plus soft synthesizers. For music that may play for a long time.
from kit import *
import glob as _g
_flt, _lp = engine.flt, engine.lp


def flt(x, lo=None, hi=None, order=2):   # over a whole track the filter first runs through its end, so that nothing clicks where the loop closes
    if len(x) < 12 * SR: return _flt(x, lo, hi, order)
    return _flt(np.concatenate([x[-SR:], x]), lo, hi, order)[SR:]


def lp(x, fc, q=.707, two=False):
    if len(x) < 12 * SR: return _lp(x, fc, q, two)
    fc = np.broadcast_to(np.asarray(fc, float), (len(x),)); return _lp(np.concatenate([x[-SR:], x]), np.concatenate([fc[-SR:], fc]), q, two)[SR:]


GU = S + 'dl2/gu/package/GeneralUser.sf2'; NN = {'C': 0, 'D#': 3, 'F#': 6, 'A': 9}


def grand(notes, layer=4, dur=3.2, r=.25, dark=None):   # soft recorded piano: {midi: stereo}; the nearest recording, moved by a semitone at most
    F = {NN[f[:-1]] + 12 * int(f[-1]) + 12: p for p in _g.glob(S + f'dl2/pv{layer}/package/audio/*.mp3') for f in [os.path.basename(p).split('v')[0]]}; B = {}
    for m in sorted(set(notes)):
        k = min(F, key=lambda x: abs(x - m)); raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', F[k], '-t', str(dur * 1.15 + .3), '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout; x = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(float)
        a = int(np.argmax(np.abs(x).max(1) > np.abs(x).max() * .03)); x = x[max(0, a - 60):]; q = 2 ** ((m - k) / 12)
        if m != k: i = np.arange(0, len(x) - 1, q); j = i.astype(int); w = (i - j)[:, None]; x = x[j] * (1 - w) + x[j + 1] * w
        B[m] = x[:int(dur * SR)]
    return B


def sf2(prog, notes, dur=.8, vel=95, bank=0, drum=False, font=GU):   # single notes out of any sampled instrument: {midi: stereo}
    notes = sorted(set(notes)); gap = dur + 1.6; ev = []; tpb = 480; T = lambda s: int(s * 2 * tpb); ch = 9 if drum else 0
    for i, m in enumerate(notes): ev += [(T(.1 + i * gap), bytes([0x90 | ch, m, vel])), (T(.1 + i * gap + dur), bytes([0x80 | ch, m, 0]))]
    trk = (b'' if drum else bytes([0, 0xB0, 0, bank])) + bytes([0, 0xC0 | ch, prog]); last = 0
    vl = lambda v: bytes([((v >> s) & 127) | (128 if s else 0) for s in range(21, -1, -7) if v >> s or s == 0])
    for t, b in sorted(ev, key=lambda e: e[0]): trk += vl(t - last) + b; last = t
    trk += vl(T(2)) + b'\xff\x2f\x00'; mid = b'MThd' + struct.pack('>IHHH', 6, 0, 1, tpb) + b'MTrk' + struct.pack('>I', len(trk)) + trk
    d = tempfile.mkdtemp(dir=S + 'music'); open(d + '/a.mid', 'wb').write(mid)
    subprocess.run(['fluidsynth', '-ni', '-g', '.7', '-R', '0', '-C', '0', '-r', str(SR), '-F', d + '/a.wav', font, d + '/a.mid'], capture_output=True, check=True); x, _ = sf.read(d + '/a.wav'); o = {}
    for i, m in enumerate(notes): a = int((.1 + i * gap - .004) * SR); y = x[a:a + int((gap - .05) * SR)].copy(); y[-2000:] *= np.linspace(1, 0, 2000)[:, None]; o[m] = y
    for f in ('/a.mid', '/a.wav'): os.remove(d + f)
    os.rmdir(d); return o


def smooth(B, tone=(0, -6, -11, -16, -20), most=14., same=.85):   # sampled instruments change their voice from one recording to the next: give every note the same soft tone and the same loudness
    o = {}; L = {}
    for m, x in B.items():
        z = x[int(.05 * SR):int(.6 * SR)].mean(1); P = np.abs(np.fft.rfft(z * np.hanning(len(z)), 2 ** 18)); f = np.fft.rfftfreq(2 ** 18, 1 / SR); lv = [20 * np.log10(P[(f > hz(m) * k * .965) & (f < hz(m) * k * 1.035)].max() + 1e-9) for k in range(1, len(tone) + 1)]; pl = []
        for k in range(2, len(tone) + 1):
            g = np.clip(tone[k - 1] - (lv[k - 1] - lv[0]), -most, 2.)
            if abs(g) > .5 and hz(m) * k < 12000: pl.append(pb.PeakFilter(hz(m) * k, g, 2.2 + k * .8))
        if lv[1] - lv[0] > 0: pl.append(pb.PeakFilter(hz(m), min(6., (lv[1] - lv[0]) * .5), 2.5))
        o[m] = pb.Pedalboard(pl)(x.astype(np.float32).T, SR, reset=True).T.astype(float) if pl else x; L[m] = np.sqrt((_flt(o[m][:int(.45 * SR)], 120, 5000) ** 2).mean())
    A = np.exp(np.mean([np.log(v) for v in L.values()])); return {m: x * (A / L[m]) ** same for m, x in o.items()}


def play(name, B, r=.12, a=0., slide=0., st=.045, even=True):   # recordings as something the patterns can play; slide: how many semitones below it starts, like a finger on a guitar string
    if even: L = np.mean([np.sqrt((x[:int(.25 * SR)] ** 2).mean()) for x in B.values()]); B = {m: x * .13 / L for m, x in B.items()}

    def f(m, d, v, sl=None):
        x = B[m]; q = slide if sl is None else sl
        if q: t = np.arange(len(x)) / SR; p = np.cumsum(2 ** (-q * np.clip(1 - t / st, 0, 1) / 12)); p = p[p < len(x) - 2]; j = p.astype(int); w = (p - j)[:, None]; x = x[j] * (1 - w) + x[j + 1] * w
        n = min(len(x), int((d + r) * SR)); y = x[:n].copy(); k = min(n, int(r * SR)); y[-k:] *= np.linspace(1, 0, k)[:, None] ** 1.5
        if a: k = min(n, int(a * SR)); y[:k] *= np.linspace(0, 1, k)[:, None] ** .7
        k = np.clip((v - .35) / .55, 0, 1)   # a soft touch is also a darker one
        return (y * k + flt(y, None, 1700, 1) * (1 - k)) * (.25 + .75 * v)
    f.__name__ = name; return f


def pluck(m, dur, vel=.8, c0=1700, c1=320, tau=.085, r=.22, sub=.35):   # soft round synth pluck, no click at the start
    e = env(dur, .006, .3, .25, r); N = len(e); t = np.arange(N) / SR; f = hz(m); o = np.zeros((N, 2))
    for dt, p in ((-.05, -.5), (.05, .5)): o += pan(_tri(f * 2 ** (dt / 12), t) + .35 * engine._saw(np.full(N, f * 2 ** (dt / 12)), engine.rng.random()), p, .5)
    k = 2 ** ((m - 60) / 12 * .4); o = lp(o, np.clip((c1 + (c0 - c1) * np.exp(-t / tau) * (.4 + .6 * vel)) * k, 60, 12000), .75, True); return (o + (np.sin(2 * np.pi * f * t) * sub * np.exp(-t / .5))[:, None]) * e[:, None] * (.3 + .7 * vel)


def _tri(f, t): return sum((-1) ** i * np.sin(2 * np.pi * f * (2 * i + 1) * t) / (2 * i + 1) ** 2 for i in range(6)) * .8


def cloud(ms, dur, vel=.6, c=700, a=.35, r=.9):   # a soft pad that breathes
    n = int((dur + r * 4) * SR); o = np.zeros((n, 2))
    for i, m in enumerate(ms): o += fit(saws(m, dur, vel, 5, .13, c * 1.3, c, 1.2, .6, a, 1., .9, r, 1.), n)
    return o


def tape(s, x, wow=.10, hi=8500, warm=1.6):   # the sound of a good old tape machine: tiny pitch waves that fit into the loop, warmth, less glare
    n = len(x); t = np.arange(n) / n; d = (np.sin(2 * np.pi * round(n / SR * .55) * t) * .62 + np.sin(2 * np.pi * round(n / SR * 1.3) * t + 1) * .2) * wow * .001 * SR * 3; p = (np.arange(n) + d + 200) % n; j = p.astype(int); w = (p - j)[:, None]; y = x[j] * (1 - w) + x[(j + 1) % n] * w
    k = 10 ** ((-16 - loud(y)) / 20); return flt(np.tanh(y * k * warm) / warm / k, None, hi)


def at_step(L, st): return [x for x in L if x[0] <= st + .01][-1][1]   # the chord that sounds at this moment: [(from step, notes)]


def chords(s, name, fn, bars, L, rhythm, vel=1., strum=0., tr=0, lag=0., **kw):   # rhythm: one list of (step, steps long, strength) or a list of such lists; a hit that falls together with a new chord takes the new one
    for b in bars:
        R = rhythm[b % len(rhythm)] if isinstance(rhythm[0], list) else rhythm
        for st, ln, v in R:
            for i, m in enumerate(at_step(L[b % len(L)], st)): s.note(name, fn, b, max(0, st + lag + i * strum + engine.rng.normal() * .02), m + tr, ln, np.clip(v * vel * J(.05), .05, 1.), **kw)


def line(s, name, fn, bars, pats, tr=0, vel=1., gate=1., lag=0., loose=.03, **kw):   # a tune played by a hand: never exactly on the grid
    for b in bars:
        for st, m, ln, v in pats[b % len(pats)]: s.note(name, fn, b, st + lag + abs(engine.rng.normal()) * loose, m + tr, ln * gate, np.clip(v * vel * J(.05), .05, 1.), **kw)


def below(M, L, lo=3, hi=9):   # a second voice: for every note the highest chord note at least a third below
    o = []
    for b, p in enumerate(M):
        q = []
        for st, m, ln, v in p: c = {x % 12 for x in at_step(L[b % len(L)], st)}; k = [x for x in range(m - lo, m - hi - 1, -1) if x % 12 in c]; q += [(st, k[0], ln, v)] if k else []
        o.append(q)
    return o


def sour(name, M, L, warn=2):   # moments where a tune and the chord under it rub
    for b, p in enumerate(M):
        for st, m, ln, v in p:
            c = {x % 12 for x in at_step(L[b % len(L)], st)}
            if m % 12 not in c and ln >= warn and any((m - q) % 12 in (1, 11) for q in c): print(f'   {name}: bar {b+1} step {st}: note {m} against {sorted(c)}')


def stems(name, d, *ks):   # single parts as sound files, for the recogniser
    for k in ks: sf.write(S + f'music/out/t/{name} {k}.wav', (d.o[k] / np.abs(d.o[k]).max() * .6).astype(np.float32), SR)


FL = '/usr/share/sounds/sf2/FluidR3_GM.sf2'
