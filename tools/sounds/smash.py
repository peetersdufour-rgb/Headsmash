"""The sounds of things breaking and of footsteps (audio/smash.mp3, audio/candy.mp3 and audio/toys.mp3), built from real recordings.

usage: HS_SND=<folder with the recordings: public/sounds of the npm package game-sound-effects 0.2.5> python3 tools/sounds/smash.py <out folder>

Every recording used is CC0 (Kenney's Impact Sounds, RPG Audio and Sci-fi Sounds; OpenGameArt and Freesound authors, see audio/CREDITS.txt).
A smash is put together the way it happens: the hit, the thing giving way, a push in the low end that grows with its size, and its own bits
coming down after it. Several versions of everything that is heard often. All numbers that set the character are in the functions below.
"""
import sys, os, json, glob, subprocess, wave
import numpy as np
from scipy import signal
SR = 44100
SRC = os.environ.get('HS_SND', '.').rstrip('/') + '/'
_c = {}


def rec(name):   # one recording, mono, starting at its hit
    if name not in _c:
        p = glob.glob(SRC + '*/' + name + '.mp3')
        assert p, name
        r = subprocess.run(['ffmpeg', '-v', 'error', '-i', p[0], '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
        x = np.frombuffer(r, np.float32).astype(float); e = np.abs(x); i = int(np.argmax(e > e.max() * .12)); x = x[max(0, i - 40):]; _c[name] = x / np.abs(x).max()
    return _c[name]


def rng(s): return np.random.default_rng(s)
def flt(x, lo=None, hi=None, o=2):
    if lo: x = signal.sosfilt(signal.butter(o, lo, 'highpass', fs=SR, output='sos'), x)
    if hi: x = signal.sosfilt(signal.butter(o, hi, 'lowpass', fs=SR, output='sos'), x)
    return x
def pitch(x, st):   # up or down by semitones, as a tape would
    if abs(st) < .01: return x
    f = 2 ** (st / 12); n = int(len(x) / f); return np.interp(np.arange(n) * f, np.arange(len(x)), flt(x, None, min(20000, SR * .45 / max(f, 1))))
def bell(x, f0, g, q=1.):
    A = 10 ** (g / 40); w = 2 * np.pi * f0 / SR; a = np.sin(w) / 2 / q; c = -2 * np.cos(w); return signal.lfilter([(1 + a * A) / (1 + a / A), c / (1 + a / A), (1 - a * A) / (1 + a / A)], [1, c / (1 + a / A), (1 - a / A) / (1 + a / A)], x)
def cut(x, d, r=.05):   # the first d seconds, closing softly
    n = min(len(x), int(d * SR)); y = x[:n].copy(); k = min(n, int(r * SR)); y[n - k:] *= np.linspace(1, 0, k) ** 1.6; return y
def decay(x, tau): return x * np.exp(-np.arange(len(x)) / SR / tau)
def mix(*P):   # (sound, start in seconds, strength in dB)
    n = max(int(t * SR) + len(x) for x, t, g in P); y = np.zeros(n)
    for x, t, g in P: i = int(t * SR); y[i:i + len(x)] += x * 10 ** (g / 20)
    return y
def push(f0, f1, d, tau, click=.0):   # the low push of something heavy: a falling note with a few overtones, so a phone's small speaker shows it too
    n = int(d * SR); t = np.arange(n) / SR; f = f1 + (f0 - f1) * np.exp(-t / (tau * .45)); p = 2 * np.pi * np.cumsum(f) / SR; e = np.exp(-t / tau) * np.minimum(1, t / .002)
    y = np.sin(p) + .42 * np.sin(2 * p) + .2 * np.sin(3 * p) + .08 * np.sin(4 * p); y = np.tanh(y * e * 1.5); return cut(y / np.abs(y).max(), d, .06)
def bits(seed, names, n, d, tau, st=(-3, 5), lo=None, hi=None, t0=.02, g=(-12, -3), l=.22, dens=1.7):   # n small pieces landing one after the other, thinning out
    r = rng(seed); P = []
    for i in range(n):
        t = t0 + d * r.random() ** dens; x = cut(pitch(rec(names[int(r.integers(len(names)))]), r.uniform(*st)), l * r.uniform(.6, 1.1), .03); P.append((flt(x, lo, hi), t, r.uniform(*g) - 8.7 * (t - t0) / tau))
    return mix(*P)
_ir = {}
def room(x, wet=-15, sec=.32, seed=3):   # a small open place around it
    if (sec, seed) not in _ir:
        r = rng(seed); n = int(sec * SR); t = np.arange(n) / SR; h = r.standard_normal(n) * np.exp(-6.9 * t / sec); h = flt(h, 250, 5200, 1)
        for a, b in ((.009, .9), (.017, -.7), (.026, .55), (.038, -.4)): h[int(a * SR)] += b * np.abs(h).max() * 5
        _ir[(sec, seed)] = h / np.sqrt((h ** 2).sum())
    w = signal.fftconvolve(np.concatenate([x, np.zeros(int(sec * SR * .8))]), _ir[(sec, seed)])[:len(x) + int(sec * SR * .8)]; y = np.concatenate([x, np.zeros(len(w) - len(x))]); return y + w * 10 ** (wet / 20) * np.sqrt((x ** 2).sum() / max(1e-12, (w ** 2).sum())) * 1.8
KW = np.array([[1.5308412300503478, -2.6509799951547297, 1.169079079921587, 1, -1.6636551132560204, .7125954280732254], [1, -2, 1, 1, -1.9891696736297957, .9891990357870394]])
def loud(x, w=.2):   # how loud its loudest fifth of a second is (LUFS)
    y = signal.sosfilt(KW, np.concatenate([x, np.zeros(int(w * SR))])) ** 2; c = np.concatenate([[0], np.cumsum(y)]); n = int(w * SR); return -.691 + 10 * np.log10(max(1e-12, (c[n:] - c[:-n]).max() / n))
def phone(x): return loud(flt(x, 350, None, 4))   # what a phone's small speaker leaves of it
def tilt(x, g):   # everything over about 600 Hz louder by g dB, the deepest part a little softer
    if abs(g) < .05: return x
    A = 10 ** (g / 40); w = 2 * np.pi * 620 / SR; c = np.cos(w); a = np.sin(w) / 2 * np.sqrt((A + 1 / A) * (1 / .6 - 1) + 2); r = 2 * np.sqrt(A) * a; b0, b1, b2 = A * ((A + 1) + (A - 1) * c + r), -2 * A * ((A - 1) + (A + 1) * c), A * ((A + 1) + (A - 1) * c - r)
    a0, a1, a2 = (A + 1) - (A - 1) * c + r, 2 * ((A - 1) - (A + 1) * c), (A + 1) - (A - 1) * c - r; return signal.lfilter([b0 / a0, b1 / a0, b2 / a0], [1, a1 / a0, a2 / a0], x)
def done(x, target, d=None, fout=.06, bal=5.):   # the last step: no rumble under 45 Hz, a little less glare around 3 kHz, bright enough that a phone plays it no more than bal dB
    x = flt(x, 45, 15000); x = bell(x, 3300, -2., .8)   # softer than a big speaker, glued, and as loud on the phone as asked (LUFS over a fifth of a second)
    lo, hi = -4., 13.
    for _ in range(14):
        g = (lo + hi) / 2; y = tilt(x, g)
        if loud(y) - phone(y) > bal: lo = g
        else: hi = g
    x = cut(tilt(x, hi), d or len(x) / SR, fout); x /= np.abs(x).max()
    for _ in range(16):
        x = x * 10 ** ((target - phone(x)) / 20); e = np.abs(x)
        if e.max() > .92: x = np.where(e > .6, np.sign(x) * (.6 + .32 * np.tanh((e - .6) / .32)), x)
        if abs(phone(x) - target) < .15 and np.abs(x).max() <= .93: break
    return x * min(1, .93 / np.abs(x).max())


K3 = lambda s, n=5: [f'{s}_{i:03d}' for i in range(n)]
PLANK, WOODL, WOODM, WOODH, GLSL, GLSM, GLSH, METL, METM, METH, TIN, PLTL, PLTM, PLTH, MINE, PUNH, PUNM, SOFTM, SOFTH, GEN = (K3('impact' + s) for s in ('Plank_medium', 'Wood_light', 'Wood_medium', 'Wood_heavy', 'Glass_light',
    'Glass_medium', 'Glass_heavy', 'Metal_light', 'Metal_medium', 'Metal_heavy', 'Tin_medium', 'Plate_light', 'Plate_medium', 'Plate_heavy', 'Mining', 'Punch_heavy', 'Punch_medium', 'Soft_medium', 'Soft_heavy', 'Generic_light'))
CRUNCH = K3('explosionCrunch'); CHIPS = ['wood_chop-2', 'wood_chop-4', 'twig_snap-1', 'chop']; DISH = ['dishes-2', 'dishes-3', 'dishes-4', 'porcelain-1', 'porcelain-5']; ICE = ['ice-1', 'ice-2', 'ice-3', 'ice-4']; LEAF = ['leaves-1', 'leaves-3', 'leaves-5']
BOARD = ['wood_chop-2', 'wood_chop-4', 'chop', 'bookPlace1', 'bookPlace2', 'bookPlace3', 'hammer-1'] + PLANK + WOODL   # pieces of wood
CHUNK = ['ground_slam-2', 'ground_slam-5', 'porcelain-1', 'porcelain-5', 'chop_food-4', 'chop_food-5'] + MINE + PLTL   # pieces of stone and brick
SHARD = ['porcelain-1', 'dishes-2'] + GLSL + GLSM   # pieces of glass
one = lambda r, L: rec(L[int(r.integers(len(L)))])


def pop(s):   # small things: a round pop with a dry snap on it
    r = rng(s); u = r.uniform(-2, 3)
    return room(mix((pitch(one(r, ['pop-2', 'pop-4', 'pop-1']), -4 + u), 0, -1), (cut(pitch(one(r, ['wood_chop-4', 'bookPlace2', 'bookPlace3', 'chop']), 1 + u), .13), .001, -2), (pitch(one(r, GEN), 5 + u), 0, -5), (bits(s, WOODL + ['wood_chop-2', 'pop-2'], 3, .1, .1, (0, 7), 300, 7000, .03), 0, -9)), -19, .2)
def ppl(s):   # people on the street: a soft pat and a small round pop
    r = rng(s); u = r.uniform(-2, 2)
    return mix((pitch(one(r, SOFTM), 9 + u), 0, -3), (pitch(one(r, ['pop-2', 'pop-4']), -1 + u), .004, 0), (cut(flt(pitch(one(r, ['squish-3', 'squish-4', 'squish-5']), 2 + u), 300, 5000), .15, .08), .004, -9))
def wood(s):   # a plank gives way
    r = rng(s); u = r.uniform(-1.5, 1.5)
    return room(mix((cut(pitch(one(r, CHIPS[:2] + ['chop']), u), .16), 0, 0), (pitch(one(r, WOODM), 2 + u), 0, -4), (pitch(one(r, PLANK), 3 + u), .001, -2), (cut(pitch(one(r, ['wood_chop-2', 'chop', 'bookPlace2']), 4 + u), .15), .05, -5), (bits(s, BOARD, 8, .26, .17, (1, 9), 250, 8000, .06), 0, -6), (push(150, 95, .14, .04), 0, -11)), -18, .24)
def woodh(s):   # a shed, a big tree: it cracks, then comes down
    r = rng(s); return room(mix((cut(pitch(rec('ice-2'), -5), .35, .2), 0, -3), (cut(pitch(rec('wood_chop-4'), -3), .24), 0, 0), (pitch(one(r, WOODH), 5), 0, -4), (pitch(one(r, PLANK), -2), 0, -1), (cut(pitch(rec('chop'), -4), .2), .07, -2), (pitch(one(r, PLANK), 1), .075, -4), (cut(pitch(rec('wood_chop-2'), -5), .2), .13, -4),
        (bits(s, BOARD, 20, .55, .32, (-4, 6), 180, 7500, .1), 0, -4), (push(140, 62, .3, .09), 0, -7)), -16, .32)
def metal(s):   # signs, bins, lamps: thin sheet metal, short, no long ringing
    r = rng(s); u = r.uniform(-2, 2)
    return room(mix((cut(flt(pitch(rec('metalPot%d' % (1 + s % 3)), -5 + u), 250, 6000), .26, .2), 0, 0), (pitch(one(r, METM), -2 + u), .001, -1), (pitch(one(r, TIN), u), 0, -3), (cut(flt(pitch(rec('clang-%d' % (1 + s % 3)), 2 + u), 300, 5000), .2, .16), .002, -9), (bits(s, METM + TIN + METL[:2], 4, .18, .13, (-3, 5), 400, 6500, .06), 0, -9), (push(170, 100, .12, .035), 0, -10)), -18, .22)
def metalh(s):   # a car crushed: bodywork folding, a window, bits rolling away
    r = rng(s); return room(mix((cut(pitch(rec('car_crash-%d' % (1 + s % 2)), -3), .95, .45), 0, 0), (cut(flt(pitch(rec('metalPot%d' % (1 + s % 3)), -11), 120, 4500), .4, .3), .002, -3), (cut(flt(pitch(rec('car_crash-%d' % (2 - s % 2)), -7), 120, 4000), .6, .35), .06, -4), (pitch(one(r, METH), -2), 0, -5), (pitch(one(r, METM), -7), .05, -5), (cut(pitch(rec('ground_slam-5'), -4), .3, .15), 0, -4),
        (bits(s, METM + TIN + METL[:2], 10, .55, .32, (-6, 3), 300, 6500, .12), 0, -11), (bits(s + 5, SHARD, 4, .4, .25, (0, 6), 900, 7500, .08), 0, -15), (push(135, 58, .3, .085), 0, -7)), -17, .3)
def glass(s):   # panes and bottles
    r = rng(s); u = r.uniform(-1.5, 2.5)
    return room(mix((pitch(one(r, GLSM), 3 + u), 0, 0), (cut(flt(pitch(one(r, ['dishes-2', 'dishes-4']), 1 + u), 700, 9000), .32, .2), .002, -5), (bits(s, GLSL + ['porcelain-1'], 9, .3, .17, (2, 11), 900, 9500, .03), 0, -7)), -17, .26)
def glassh(s):   # a shop front, a tower's windows
    r = rng(s); return room(mix((pitch(one(r, GLSH), 1), 0, 0), (pitch(one(r, GLSM), -2), .004, -2), (cut(flt(pitch(rec('dishes-3'), -4), 500, 8000), .6, .35), .01, -5), (cut(flt(pitch(rec('dishes-4'), -2), 500, 8500), .55, .3), .07, -6), (cut(flt(pitch(rec('car_crash-1'), 2), 900, 8000), .5, .3), .02, -9),
        (bits(s, GLSL + GLSM + ['porcelain-1', 'porcelain-5'], 24, .75, .4, (-1, 10), 700, 9000, .06), 0, -7), (push(150, 80, .2, .05), 0, -10)), -15, .4)
def veg(s):   # hedges, flowers, crowns: a brush of leaves and a twig
    r = rng(s); u = r.uniform(-3, 0)
    return mix((cut(flt(pitch(one(r, LEAF), -6 + u), 300, 6500), .32, .16), 0, 0), (cut(flt(pitch(rec('footstep_grass_%03d' % (s % 5)), 1 + u), 200, 6500), .26, .12), 0, -2), (cut(flt(pitch(rec('wood_chop-2'), u), 300, 5000), .1), .008, -8), (pitch(one(r, SOFTM), 6), 0, -11), (bits(s, ['twig_snap-1', 'wood_chop-2'], 3, .15, .1, (-8, -1), 500, 5500, .03, l=.09), 0, -12))
def stone(s):   # kerbs, boulders, pots
    r = rng(s); u = r.uniform(-2, 2)
    return room(mix((pitch(one(r, MINE), 4 + u), 0, -2), (cut(flt(pitch(rec('ground_slam-%d' % (2 if s % 2 else 5)), 1 + u), 200, 7000), .22, .12), 0, 0), (cut(pitch(one(r, ['chop_food-4', 'chop_food-5', 'porcelain-5']), -3 + u), .16), .002, -4), (pitch(one(r, PLTL), 3 + u), .001, -5), (bits(s, CHUNK, 7, .26, .16, (0, 9), 300, 7000, .05), 0, -7), (push(150, 80, .16, .045), 0, -9)), -18, .24)
def brick(s):   # a wall falls apart
    r = rng(s); return room(mix((cut(flt(pitch(rec('ground_slam-5'), -2), 180, 7000), .28, .14), 0, 0), (pitch(one(r, MINE), 0), 0, -2), (pitch(one(r, PLTM), 4), .002, -5), (cut(pitch(rec('ice-4'), -4), .3, .15), .01, -5), (bits(s, CHUNK, 17, .42, .25, (-3, 7), 250, 6500, .04), 0, -4), (push(140, 70, .2, .06), 0, -8)), -17, .28)
def conc(s):   # heavy stone and concrete
    r = rng(s); H = ['ground_slam-2', 'ground_slam-5', 'chop_food-4', 'chop_food-5'] + MINE + PLTM
    return room(mix((pitch(one(r, MINE), -4), 0, 0), (cut(pitch(rec('ground_slam-%d' % (2 if s % 2 else 5)), -7), .45, .25), 0, 0), (cut(pitch(rec('ground_slam-%d' % (4 if s % 2 else 1)), -4), .4, .2), .01, -5), (cut(flt(pitch(rec('ice-%d' % (3 + s % 2)), -11), None, 3500), .5, .3), .008, -6), (cut(flt(pitch(rec(CRUNCH[s % 2]), 2), 120, 5000), .4, .3), .01, -8), (bits(s, H, 18, .52, .31, (-9, 1), 160, 4500, .07), 0, -3), (push(120, 55, .3, .09), 0, -6)), -16, .34)
def rubble(s):   # what comes down after a big one
    return room(cut(mix((bits(s, CHUNK + BOARD[:7], 34, .85, .5, (-5, 6), 180, 6000, 0, dens=1.25), 0, 0), (bits(s + 1, GLSL + WOODL + CHIPS[:2], 12, .8, .45, (-2, 7), 500, 7000, .05, dens=1.25), 0, -8)), 1.15, .3), -15, .4)
def thud(s):   # weight, under the crash of a house
    r = rng(s); return mix((push(112, 48, .4, .12), 0, 0), (pitch(one(r, PUNH), 3), 0, -3), (pitch(one(r, SOFTH), 4), 0, -4), (cut(flt(rec('ground_slam-3'), None, 2500), .25, .15), 0, -8))
def house(s):   # a house: boards, bricks and a window, all in one good crunch
    r = rng(s); return room(mix((cut(flt(pitch(rec('car_crash-%d' % (1 + s % 2)), -4), 160, 5000), .55, .35), .004, -3), (cut(pitch(rec('wood_chop-4'), -4), .25), 0, 0), (cut(pitch(rec('ice-%d' % (2 + s % 3)), -5), .4, .25), .002, -2), (pitch(one(r, PLANK), -3), 0, -1), (pitch(one(r, MINE), 1), .004, -3), (cut(pitch(rec('ground_slam-%d' % (2 if s % 2 else 5)), -3), .4, .2), 0, -1),
        (cut(pitch(rec('chop'), -5), .22), .07, -2), (pitch(one(r, PLANK), 1), .075, -4), (pitch(one(r, GLSM), 0), .05, -8), (bits(s, BOARD + CHUNK, 30, .72, .37, (-5, 6), 180, 7000, .08), 0, -3), (bits(s + 7, SHARD, 5, .5, .3, (0, 7), 900, 7500, .1), 0, -14), (push(125, 52, .36, .11), 0, -5)), -15, .4)
def househ(s):   # the big ones
    r = rng(s); return room(mix((cut(flt(pitch(rec('car_crash-%d' % (1 + s % 2)), -6), 120, 4800), .85, .5), .004, 0), (cut(flt(pitch(rec(CRUNCH[2 if s % 2 else 0]), 1), 60, 6500), .9, .5), 0, -7), (cut(pitch(rec('ice-%d' % (2 + s % 3)), -8), .6, .35), .002, 0), (cut(pitch(rec('wood_chop-4'), -7), .3), 0, -2), (pitch(one(r, PLANK), -5), 0, -4), (pitch(one(r, MINE), -3), .005, -3),
        (cut(pitch(rec('ground_slam-5'), -6), .5, .25), 0, -1), (cut(flt(pitch(rec('ice-%d' % (2 + (s + 1) % 3)), -6), 150, 6000), .5, .3), .09, -3), (cut(pitch(rec('ground_slam-2'), -5), .4, .2), .14, -4), (pitch(one(r, GLSH), 0), .06, -9), (bits(s, BOARD + CHUNK + CHUNK, 46, 1.05, .52, (-7, 5), 150, 6500, .1), 0, -2), (bits(s + 7, SHARD, 9, .8, .42, (-2, 7), 800, 7500, .12), 0, -13), (push(112, 44, .55, .17), 0, -5)), -14, .55)
def sky(s):   # a tower comes down: it cracks, folds, and lands
    r = rng(s); return room(mix((cut(flt(pitch(rec(CRUNCH[3 if s % 2 else 1]), -2), 50, 6000), 1.7, .9), 0, -4), (cut(flt(pitch(rec('car_crash-%d' % (1 + s % 2)), -8), 110, 4600), 1.4, .8), .01, 0), (cut(pitch(rec('ice-%d' % (2 + s % 3)), -10), .8, .4), 0, 0), (cut(pitch(rec('ground_slam-5'), -8), .5, .25), 0, 0), (pitch(one(r, MINE), -5), 0, -3), (pitch(one(r, PLTH), 0), 0, -6),
        (cut(flt(pitch(rec('dishes-3'), -6), 400, 6500), .9, .5), .12, -11), (cut(pitch(rec('wood_chop-4'), -9), .35), .17, -1), (cut(pitch(rec('ground_slam-2'), -8), .5, .25), .3, -2), (cut(flt(pitch(rec(CRUNCH[2]), -4), 60, 4500), 1.5, .8), .3, -5), (cut(pitch(rec('ground_slam-1'), -5), .6, .3), .44, -2),
        (bits(s, CHUNK + CHUNK + BOARD, 64, 1.6, .85, (-9, 3), 130, 5500, .12, dens=1.2), 0, -1), (bits(s + 7, SHARD, 16, 1.4, .7, (-4, 6), 700, 7000, .1, dens=1.2), 0, -12), (push(100, 38, .8, .24), 0, -3), (push(84, 36, .7, .2), .44, -5)), -13, .8)
def burst(s):   # many small things at once: a handful of knocks and snaps
    r = rng(s); return room(mix((cut(pitch(one(r, ['wood_chop-4', 'chop', 'bookPlace3']), -1), .16), 0, -1), (pitch(one(r, PLANK), 3), 0, -4), (bits(s, GEN + BOARD + BOARD[:7] + WOODM + TIN, 17, .3, .2, (-1, 8), 220, 7500, .005), 0, 0), (push(150, 85, .14, .04), 0, -9)), -18, .24)


# ---- grains: what a crunch is made of. Dozens of tiny cracks, each a few thousandths of a second long
def grains(seed, n, d, lo, hi, dens=1.6, dec=(.0012, .006), t0=0., tau=.12, big=0):
    """n tiny cracks between lo and hi Hz spread over d seconds, most of them early; the first few (big) are the loud ones"""
    r = rng(seed); y = np.zeros(int((d + .06) * SR))
    for i in range(n):
        t = t0 + d * r.random() ** dens if i >= big else t0 + i * r.uniform(.008, .03); l = r.uniform(*dec); m = int(l * 7 * SR); f = np.exp(r.uniform(np.log(lo), np.log(hi))); k = np.arange(m) / SR
        g = (np.sin(2 * np.pi * f * k + r.uniform(0, 6)) * .3 + r.standard_normal(m) * .7) * np.exp(-k / l) * (r.pareto(2.2) * .25 + .12 if i >= big else 1.1) * np.exp(-(t - t0) / tau); p = int(t * SR); m = min(m, len(y) - p); y[p:p + m] += g[:m]
    y = flt(y, lo * .7, min(16000, hi * 1.5), 1); return y / np.abs(y).max()
def modes(F, tau, d=.2, seed=0, hit=.0015):   # a solid piece knocked: a few notes that die at once
    r = rng(seed); t = np.arange(int(d * SR)) / SR; y = sum(a * np.sin(2 * np.pi * f * t + r.uniform(0, 1)) * np.exp(-t / (tau * (F[0][0] / f) ** .5)) for f, a in F) * np.minimum(1, t / hit); return y / np.abs(y).max()
def air(seed, lo, hi, tau, rise=.006, d=None):   # a puff
    n = int((d or tau * 6) * SR); t = np.arange(n) / SR; y = flt(rng(seed).standard_normal(n), lo, hi, 2) * np.minimum(1, t / rise) * np.exp(-t / tau); return y / np.abs(y).max()
def soft(x, a=.025): y = x.copy(); n = int(a * SR); y[:n] *= np.linspace(0, 1, n) ** 1.3; return y   # no knock at its start
def bend(f0, f1, tau, d=.16, h=.25):   # something soft giving way: a round note sliding down
    t = np.arange(int(d * SR)) / SR; p = 2 * np.pi * np.cumsum(f1 + (f0 - f1) * np.exp(-t / (tau * .5))) / SR; y = (np.sin(p) + h * np.sin(2 * p)) * np.exp(-t / tau) * np.minimum(1, t / .004); return y / np.abs(y).max()
def many(seed, f, n, d, g=(-8, 0), dens=1.3, st=(-3, 3), t0=0., tau=.5):   # a building made of it: the small sound again and again, thinning out
    r = rng(seed); P = []
    for i in range(n):
        t = t0 + (d * r.random() ** dens if i else 0); P.append((pitch(f(seed * 7 + i), r.uniform(*st)), t, (r.uniform(*g) if i else 0) - 8.7 * (t - t0) / tau))
    return mix(*P)

# Candy Kingdom: what sweets really do
def choc(s):   # a thick bar of chocolate: one clean, dry snap with a dull body, then crumbs
    r = rng(s); u = r.uniform(.92, 1.1); k = r.uniform(.03, .045)
    return room(mix((grains(s, 5, .012, 900, 3800, big=3, dec=(.0015, .004)), 0, 0), (modes([(410 * u, 1), (690 * u, .7), (1130 * u, .5), (1720 * u, .3)], .017, .12, s), 0, -1), (cut(pitch(rec('ice-2'), 1), .07, .05), 0, -6), (cut(pitch(one(r, ['chop', 'bookPlace3']), -1), .12), .001, -4),
        (modes([(520 * u, 1), (930 * u, .6), (1500 * u, .3)], .012, .1, s + 1), k, -6), (grains(s + 1, 4, .01, 1000, 3600, big=2), k, -7), (grains(s + 2, 16, .16, 700, 2800, tau=.09), .05, -13), (bits(s, ['chop_food-1', 'chop_food-3'], 4, .16, .12, (3, 10), 300, 5000, .07, l=.07), 0, -11)), -20, .2)
def chocb(s):   # a house of chocolate: slab after slab breaks off
    r = rng(s); return room(mix((many(s, choc, 9, .62, (-9, -2), 1.2, (-7, 1), 0, .7), 0, 0), (pitch(choc(s + 50), -8), .0, 1), (cut(pitch(rec('ice-2'), -6), .55, .3), .0, -5), (bits(s, ['chop_food-1', 'chop_food-3', 'porcelain-5', 'chop'], 26, .8, .45, (-4, 6), 200, 4500, .08, l=.12), 0, -5), (push(120, 54, .34, .1), 0, -5)), -16, .34)
def hard(s):   # boiled sweets, lollipops, rock candy: a bright crack between the teeth, bits skipping away; it must not ring like a window
    r = rng(s); u = r.uniform(.94, 1.12)
    return room(mix((grains(s, 14, .035, 1700, 6500, big=4, dec=(.001, .004), tau=.03), 0, 0), (modes([(1650 * u, 1), (2540 * u, .8), (3900 * u, .5), (5300 * u, .3)], .011, .09, s), 0, -3), (cut(flt(rec('eat-%d' % (3 if s % 2 else 5)), 700, 10000), .2, .12), .002, -5), (cut(pitch(one(r, GLSL), 1), .07, .05), .001, -9),
        (cut(pitch(one(r, ['chop', 'bookPlace2']), 3), .08), 0, -7), (bits(s, ['chips-collide-1', 'chips-collide-3', 'chips-stack-2', 'porcelain-1', 'chips-stack-5'], 9, .3, .18, (-2, 9), 1200, 9000, .05, l=.05), 0, -8)), -20, .2)
def hardb(s):   # a tower of it: it cracks through, splinters and rains down
    r = rng(s); return room(mix((pitch(hard(s + 3), -7), 0, 0), (cut(pitch(rec('ice-2'), -1), .8, .4), 0, -1), (cut(flt(pitch(rec('ice-3'), 1), 500, 8000), .5, .3), .05, -4), (many(s, hard, 9, .6, (-10, -3), 1.2, (-6, 3), .03, .6), 0, -1), (grains(s, 90, .7, 1300, 6000, dens=1.3, tau=.4), .02, -8),
        (bits(s, ['chips-collide-1', 'chips-collide-2', 'chips-collide-4', 'porcelain-1', 'chips-stack-4'] + GLSL[:2], 34, .85, .5, (-4, 7), 900, 8500, .1, l=.08), 0, -5), (push(135, 62, .3, .09), 0, -6)), -15, .36)
def gummy(s):   # a gummy bear pressed flat: wet, round, a bit of bounce
    r = rng(s); u = r.uniform(-2, 2)
    return mix((cut(flt(pitch(one(r, ['squish-4', 'squish-5', 'squish-3']), -3 + u), 160, 6000), .26, .1), 0, 0), (pitch(one(r, ['bubbles-2', 'bubbles-3']), 1 + u), .02, -5), (bend(300 * 2 ** (u / 12), 130, .05), .003, -6), (pitch(one(r, SOFTM), 6 + u), 0, -4), (cut(flt(pitch(rec('squish-2'), -6 + u), 400, 5000), .12, .08), .07, -12))
def gummyb(s):
    r = rng(s); return room(mix((pitch(gummy(s + 9), -7), 0, 0), (cut(flt(pitch(rec('squish-4'), -9), 90, 4500), .5, .25), 0, -1), (many(s, gummy, 7, .5, (-9, -3), 1.1, (-6, 2), .05, .5), 0, -1), (cut(flt(pitch(rec('splash-2'), -6), 150, 3500), .55, .3), .03, -9), (pitch(rec('bubbles-3'), -5), .2, -6), (pitch(rec('bubbles-2'), -3), .36, -9), (push(125, 55, .34, .1), 0, -4)), -19, .3)
def crisp(s):   # biscuit, wafer, waffle: a real bite
    r = rng(s); u = r.uniform(-2, 1)
    return room(mix((cut(flt(pitch(rec('eat-%d' % (4, 2, 3, 5)[s % 4]), u * .5), 300, 11000), .32, .12), 0, 0), (grains(s, 44, .15, 1400, 6500, big=4, tau=.08), 0, -6), (cut(pitch(one(r, ['wood_chop-4', 'chop_food-3', 'bookPlace2']), 2 + u), .1), 0, -9), (modes([(820, 1), (1480, .7), (2450, .5)], .005, .04, s), 0, -9), (grains(s + 1, 20, .22, 1200, 5200, tau=.12), .07, -14)), -21, .2)
def crispb(s):   # a gingerbread house: walls crack and crumble
    r = rng(s); return room(mix((cut(flt(pitch(rec('eat-3'), -7), 140, 7000), .8, .35), 0, 0), (pitch(crisp(s + 5), -7), 0, 1), (many(s, crisp, 9, .6, (-9, -2), 1.2, (-7, 1), .03, .6), 0, -1), (cut(flt(pitch(rec('footstep_snow_00%d' % (s % 5)), -5), 150, 5000), .4, .2), .1, -5), (cut(pitch(rec('wood_chop-4'), -6), .25), 0, -3),
        (bits(s, ['chop_food-1', 'chop_food-3', 'chop', 'wood_chop-4'], 24, .8, .42, (-4, 6), 200, 5000, .08, l=.1), 0, -8), (push(125, 55, .34, .1), 0, -5)), -16, .34)
def cake(s):   # sponge and cream: a soft squelch
    r = rng(s); u = r.uniform(-2, 2)
    return mix((pitch(one(r, SOFTH), 6 + u), 0, 0), (air(s, 200, 2600, .035, .004), 0, -5), (cut(flt(pitch(one(r, ['squish-3', 'squish-5']), -5 + u), 150, 3200), .28, .14), .006, -4), (cut(flt(pitch(rec('footstep_snow_%03d' % (s % 5)), -2 + u), 200, 4500), .26, .14), .01, -7), (grains(s, 10, .15, 900, 3200, tau=.1), .04, -19))
def cakeb(s):
    r = rng(s); return room(mix((pitch(cake(s + 4), -6), 0, 0), (pitch(one(r, SOFTH), 0), 0, -1), (air(s, 130, 1900, .13, .01, .6), .01, -5), (many(s, cake, 6, .45, (-8, -3), 1.1, (-6, 1), .06, .5), 0, -2), (cut(flt(pitch(rec('squish-4'), -8), 100, 2800), .45, .2), .03, -5), (bits(s, ['chop_food-1', 'chop_food-3'], 16, .6, .35, (-3, 5), 250, 4000, .1, l=.09), 0, -11), (push(115, 50, .36, .11), 0, -4)), -19, .3)
def puff(s):   # cotton candy and marshmallow: air, with a little sugar in it
    r = rng(s); u = r.uniform(-1, 2)
    return mix((air(s, 280, 2600, .05, .03), 0, 0), (soft(cut(flt(pitch(rec('cloth%d' % (1 + s % 4)), 3 + u), 200, 4500), .26, .16)), 0, -1), (soft(cut(flt(pitch(rec('footstep_snow_%03d' % (s % 5)), 1 + u), 300, 6000), .22, .12)), .008, -2), (flt(pitch(one(r, SOFTM), 5 + u), 180), 0, -8), (grains(s, 26, .2, 3500, 9500, dec=(.0006, .002), tau=.12), .015, -15))
def puffb(s):
    r = rng(s); return mix((air(s, 160, 1900, .15, .05, .7), 0, 0), (soft(cut(flt(pitch(rec('cloth3'), -4), 120, 4000), .5, .3), .04), 0, -1), (soft(cut(flt(pitch(rec('footstep_snow_001'), -6), 180, 4500), .5, .3), .04), .02, -1), (cut(flt(pitch(rec('footstep_snow_003'), -3), 200, 6000), .4, .25), .16, -4), (cut(flt(pitch(rec('leaves-%d' % (1 + 2 * (s % 3))), -5), 200, 5000), .5, .3), .03, -8), (grains(s, 60, .5, 3000, 9000, dec=(.0006, .002), tau=.3), .03, -16), (push(110, 50, .32, .1), 0, -6))
def fizz(s):   # a drink bursts: the cup cracks, it splashes and fizzes out
    r = rng(s); u = r.uniform(-1, 1); n = int(.62 * SR); t = np.arange(n) / SR
    return mix((cut(flt(pitch(rec('plastic-1'), 1 + u), 500, 9000), .12, .08), 0, -5), (cut(pitch(one(r, GLSL), -2 + u), .09, .06), 0, -7), (cut(flt(pitch(rec('splash-%d' % (2 if s % 2 else 1)), -2 + u), 200, 8000), .4, .2), .008, 0), (pitch(rec('bubbles-3'), 2 + u), .03, -6), (flt(rng(s).standard_normal(n), 5200, 12500) * np.exp(-t / .16) * np.minimum(1, t / .03) * .28, .03, -3), (grains(s, 60, .5, 3500, 9500, dec=(.0004, .0014), tau=.2), .04, -11))
def fizzb(s):
    r = rng(s); n = int(1.2 * SR); t = np.arange(n) / SR
    return room(mix((pitch(hard(s + 2), -5), 0, -3), (cut(flt(pitch(rec('splash-3'), -3), 120, 6500), 1.05, .5), .03, 0), (cut(flt(pitch(rec('splash-2'), -7), 100, 5000), .7, .3), 0, 0), (pitch(rec('bubbles-3'), -5), .12, -5), (pitch(rec('bubbles-2'), -4), .3, -7), (flt(rng(s).standard_normal(n), 4800, 12000) * np.exp(-t / .3) * np.minimum(1, t / .05) * .25, .05, -4), (grains(s, 110, .9, 3200, 9000, dec=(.0004, .0014), tau=.4), .06, -12), (push(120, 52, .36, .11), 0, -4)), -18, .3)
def crain(s):   # sweets raining down after a big one
    C = ['chips-collide-1', 'chips-collide-3', 'chips-stack-2', 'chips-stack-5', 'porcelain-1', 'chop_food-1', 'chop_food-3', 'die-throw-1', 'die-throw-4', 'pop-2']
    return room(mix((bits(s, C, 44, .85, .55, (-3, 7), 450, 8000, 0, dens=1.15, l=.08), 0, 0), (cut(flt(rec('sprinkle-1')[int(.4 * SR):], 900, 9000), .95, .5), 0, -9)), -18, .3)

# Toybox Town: what toys really do
CLK = ['chips-collide-1', 'chips-collide-2', 'chips-collide-3', 'chips-collide-4', 'chips-stack-1', 'chips-stack-2', 'chips-stack-4', 'die-throw-1', 'die-throw-4']
def clack(s, u=1.):   # two plastic bricks knocked apart
    r = rng(s); u *= r.uniform(.85, 1.2); return mix((modes([(1050 * u, 1), (1730 * u, .8), (2780 * u, .55), (4100 * u, .3)], .0055, .04, s, .0004), 0, -1), (cut(pitch(one(r, CLK), r.uniform(-4, 1)), .06), 0, -2), (grains(s, 4, .006, 1800, 6000, big=2, dec=(.0008, .002)), 0, -7))
def brk(s):   # building bricks: click, clack, and they scatter over the floor
    r = rng(s); return room(mix((clack(s, .8), 0, 0), (cut(pitch(one(r, ['die-throw-1', 'bookPlace2', 'chop']), 2), .09), 0, -4), (many(s, clack, 10, .3, (-9, -1), 1.35, (-4, 5), .025, .2), 0, -1)), -20, .2)
def brkb(s):   # a castle of bricks comes apart
    r = rng(s); return room(mix((many(s, clack, 46, .85, (-9, 0), 1.2, (-7, 4), 0, .55), 0, 0), (cut(flt(pitch(rec('dice-shake-%d' % (1 + s % 3)), -4), 250, 7000), .8, .4), .02, -3), (cut(flt(pitch(rec('chips-handle-5'), -3), 250, 7000), .6, .3), .1, -7), (pitch(one(r, PLANK), -3), 0, -1), (bits(s, ['die-throw-1', 'die-throw-2', 'dice-throw-1', 'dice-throw-3'], 14, .7, .4, (-3, 5), 150, 5000, .05, l=.15), 0, -4), (push(128, 58, .3, .09), 0, -5)), -17, .3)
def plast(s):   # a hollow plastic toy cracks open
    r = rng(s); u = r.uniform(-2, 2); k = 2 ** (u / 12)
    return room(mix((cut(flt(pitch(rec('plastic-%d' % (1 + s % 2)), -2 + u), 350, 8000), .2, .1), 0, -1), (modes([(560 * k, 1), (910 * k, .8), (1480 * k, .6), (2300 * k, .35)], .016, .1, s), 0, -1), (grains(s, 8, .03, 1200, 5000, big=3, tau=.02), 0, -3), (cut(pitch(one(r, ['bookPlace2', 'chop']), 1 + u), .1), 0, -4), (many(s, clack, 5, .24, (-9, -3), 1.2, (-3, 4), .05, .18), 0, -6)), -20, .2)
def plastb(s):
    r = rng(s); return room(mix((pitch(plast(s + 3), -7), 0, 1), (cut(flt(pitch(rec('plastic-3'), -5), 200, 6500), .8, .35), .01, -2), (many(s, plast, 7, .55, (-9, -2), 1.2, (-7, 1), .04, .5), 0, -1), (many(s + 1, clack, 26, .8, (-10, -2), 1.2, (-6, 3), .08, .5), 0, -3), (cut(flt(pitch(rec('car_crash-1'), -2), 200, 4500), .5, .3), .0, -9), (push(125, 56, .32, .1), 0, -5)), -17, .32)
def tock(s, u=1.):   # a wooden block on a wooden block
    r = rng(s); u *= r.uniform(.88, 1.16); return mix((modes([(720 * u, 1), (1130 * u, .5), (1890 * u, .4), (3050 * u, .15)], .013, .09, s), 0, -1), (cut(pitch(one(r, WOODL), r.uniform(-3, 3)), .12), 0, -2))
def blk(s):   # wooden toys: hollow knocks tumbling over
    r = rng(s); return room(mix((tock(s, .8), 0, 0), (cut(pitch(one(r, ['wood_chop-4', 'chop']), 0), .13), 0, -3), (many(s, tock, 6, .3, (-8, -1), 1.2, (-3, 5), .05, .22), 0, -2)), -19, .22)
def blkb(s):
    r = rng(s); return room(mix((many(s, tock, 26, .85, (-8, 0), 1.2, (-8, 3), 0, .55), 0, 0), (pitch(one(r, WOODH), 2), 0, 0), (cut(pitch(rec('wood_chop-4'), -5), .25), 0, 0), (pitch(one(r, PLANK), -2), .05, -2), (cut(pitch(rec('ice-2'), -7), .4, .25), 0, -6), (bits(s, BOARD, 20, .75, .42, (-5, 5), 180, 6000, .08), 0, -3), (push(130, 58, .32, .1), 0, -5)), -17, .32)
def plush(s):   # a stuffed animal: poof
    r = rng(s); u = r.uniform(-2, 2)
    return mix((flt(pitch(one(r, SOFTH), 5 + u), 110), 0, -4), (air(s, 200, 1900, .05, .024), 0, -3), (soft(cut(flt(pitch(rec('cloth%d' % (1 + s % 4)), 1 + u), 160, 5000), .3, .16), .012), 0, 0), (cut(flt(pitch(rec('footstep_carpet_%03d' % (s % 5)), -1 + u), 200, 6000), .2, .1), .004, -2), (cut(flt(pitch(rec('page_turn-2'), -9 + u), 250, 2600), .16, .1), .012, -11))
def plushb(s):   # a giant one: the seams go and the stuffing flies
    r = rng(s); return mix((pitch(one(r, SOFTH), -1), 0, 0), (air(s, 110, 1300, .15, .04, .75), 0, 0), (soft(cut(flt(pitch(rec('cloth3'), -5), 120, 3000), .5, .3)), .01, 0), (many(s, plush, 4, .42, (-9, -4), 1., (-7, 0), .1, .5), 0, -3), (cut(flt(pitch(rec('leaves-%d' % (1 + 2 * (s % 3))), -9), 150, 3000), .7, .4), .08, -9), (push(105, 46, .4, .12), 0, -3))
def rub(s):   # balls, ducks, rubber toys: a springy thump that lets its air out
    r = rng(s); u = r.uniform(-2, 2); k = 2 ** (u / 12)
    return mix((bend(330 * k, 165 * k, .04, .2, .35), 0, -8), (pitch(rec('bubbles-3'), 2 + u), 0, -3), (cut(flt(pitch(rec('squish-%d' % (3 + s % 3)), -1 + u), 250, 6000), .2, .1), 0, 0), (pitch(rec('pop-%d' % (2 + 2 * (s % 2))), -4 + u), 0, -4), (air(s, 900, 5200, .04, .012), .012, -9), (cut(flt(pitch(rec('handleSmallLeather2'), 2 + u), 400, 5000), .15, .08), .02, -10))
def rubb(s):
    r = rng(s); return mix((bend(190, 82, .11, .5, .4), 0, -6), (cut(flt(pitch(rec('squish-4'), -9), 120, 4500), .45, .2), 0, 0), (pitch(one(r, PUNH), 1), 0, -2), (air(s, 500, 4200, .15, .02, .8), .03, -4), (many(s, rub, 4, .4, (-8, -4), 1.1, (-6, 0), .08, .4), 0, -3), (cut(flt(pitch(rec('plastic-3'), -8), 200, 4000), .5, .3), .02, -9), (push(110, 50, .36, .11), 0, -4))
def card(s):   # paper, cards, cardboard boxes
    r = rng(s); u = r.uniform(-2, 2)
    return room(mix((cut(flt(pitch(one(r, ['paper-1', 'paper-3', 'page_turn-2']), -1 + u), 250, 8000), .3, .14), 0, 0), (cut(pitch(one(r, ['bookPlace1', 'bookPlace3', 'card-shove-4']), 1 + u), .14), 0, -2), (pitch(one(r, SOFTM), 5 + u), 0, -5), (cut(flt(pitch(one(r, ['bookFlip1', 'bookFlip3', 'card-fan-1']), 1 + u), 400, 8000), .22, .12), .07, -8)), -21, .18)
def cardb(s):   # a house of cards, a box as big as a house
    r = rng(s); return room(mix((pitch(card(s + 3), -7), 0, 0), (cut(flt(pitch(rec('plastic-3'), -9), 130, 4500), .9, .4), .01, -1), (cut(flt(pitch(rec('card-shuffle')[int(.35 * SR):], -4), 250, 6500), .75, .4), .08, -3), (many(s, card, 8, .6, (-9, -2), 1.1, (-7, 1), .05, .55), 0, -2), (pitch(one(r, SOFTH), 0), 0, -1), (cut(pitch(rec('bookClose'), -5), .3), 0, -2), (push(115, 52, .34, .1), 0, -4)), -18, .28)
def wax(s):   # crayons: short dull snaps
    r = rng(s); u = r.uniform(.9, 1.15)
    return room(mix((modes([(560 * u, 1), (980 * u, .7), (1650 * u, .35)], .011, .08, s), 0, 0), (grains(s, 5, .01, 900, 3400, big=3), 0, -1), (cut(pitch(one(r, ['chop', 'wood_chop-4']), 3), .09), 0, -3), (modes([(700 * u, 1), (1220 * u, .6)], .009, .06, s + 1), .045, -4), (grains(s + 1, 4, .008, 1000, 3400, big=2), .045, -5), (bits(s, ['die-throw-1', 'die-throw-4', 'chop_food-3'], 6, .24, .16, (1, 8), 400, 6000, .07, l=.06), 0, -6)), -20, .2)
def waxb(s):
    r = rng(s); return room(mix((many(s, wax, 16, .75, (-8, 0), 1.2, (-8, 2), 0, .5), 0, 0), (cut(pitch(rec('ice-2'), -5), .5, .3), 0, -5), (pitch(one(r, PLANK), -4), 0, -1), (cut(flt(pitch(rec('plastic-3'), -9), 130, 3500), .6, .3), .02, -7), (bits(s, ['die-throw-1', 'die-throw-2', 'dice-throw-3', 'chop_food-1'], 22, .8, .45, (-3, 5), 180, 5000, .1, l=.12), 0, -4), (push(125, 56, .32, .1), 0, -5)), -17, .3)
def tin(s):   # tin toys and clockwork: thin sheet, a spring, cogs
    r = rng(s); u = r.uniform(-1, 3)
    return room(mix((cut(flt(pitch(one(r, TIN), -2 + u), 280, 6500), .2, .12), 0, 0), (cut(flt(pitch(rec('metalPot%d' % (1 + s % 3)), 1 + u), 350, 6000), .2, .14), 0, -2), (cut(pitch(rec('metalClick'), -2 + u), .12), 0, -4), (cut(pitch(one(r, ['chop', 'bookPlace2']), 1), .1), 0, -5), (cut(flt(pitch(rec('spring-%d' % (3 + s % 2)), -1 + u), 500, 5000), .22, .14), .03, -13), (bits(s, ['metalLatch', 'metalClick'] + TIN, 7, .28, .18, (-1, 6), 600, 6500, .05, l=.06), 0, -7)), -20, .2)
def tinb(s):
    r = rng(s); return room(mix((cut(flt(pitch(rec('metalPot%d' % (1 + s % 3)), -7), 150, 5500), .5, .3), 0, 0), (cut(flt(pitch(rec('car_crash-2'), 0), 220, 6000), .8, .4), .01, -3), (many(s, tin, 9, .65, (-9, -2), 1.2, (-7, 1), .03, .55), 0, 0), (cut(flt(pitch(rec('spring-4'), -4), 400, 5000), .4, .25), .08, -13), (bits(s, ['handleCoins2', 'chain-2', 'metalLatch'] + METL[:2], 20, .8, .45, (-4, 5), 500, 8000, .1, l=.08), 0, -8), (push(130, 58, .32, .1), 0, -5)), -17, .32)
def marb(s):   # marbles, gems, beads: round and glassy, rolling apart
    r = rng(s); T = lambda i: modes([(2300 * rng(i).uniform(.8, 1.3), 1), (4300 * rng(i).uniform(.9, 1.2), .5)], .008, .05, i, .0004)
    return room(mix((T(s), 0, 0), (cut(pitch(one(r, GLSL), 2), .1, .06), 0, -3), (many(s, T, 13, .36, (-11, -2), 1.1, (-3, 4), .03, .28), 0, -1), (cut(flt(rec('sprinkle-1')[int(r.uniform(.3, 1.5) * SR):], 1200, 9000), .4, .25), .02, -14)), -20, .2)
def brain(s):   # bricks and toys raining down after a big one
    return room(mix((many(s, clack, 34, .95, (-9, 0), 1.1, (-6, 5), 0, .6), 0, 0), (bits(s, ['die-throw-1', 'die-throw-2', 'dice-throw-1', 'dice-throw-3'] + WOODL, 16, .9, .55, (-3, 5), 200, 6000, .03, dens=1.15, l=.13), 0, -3)), -18, .3)

# little extras on top of certain things, everywhere
def coin(s): r = rng(s); return mix((cut(flt(pitch(rec('handleCoins' if s % 2 else 'clothBelt'), r.uniform(-1, 1)), 900, 11000), .5, .25), 0, 0), (bits(s, ['handleCoins2', 'chain-2'], 6, .35, .25, (-2, 3), 1200, 11000, .08, l=.08), 0, -5))
def ring(s): return cut(flt(rec('bell-1'), 700, 9000), .7, .4)   # a bicycle, an alarm clock
def note(s):   # a music box, toy piano, xylophone: a few soft bars knocked at once
    r = rng(s); S3 = [(0, 4, 7), (0, 3, 7), (0, 5, 9)][s % 3]; f = 784 * 2 ** (r.integers(-2, 3) / 12); P = [(modes([(f * 2 ** (k / 12), 1), (f * 2 ** (k / 12) * 2.76, .22), (f * 2 ** (k / 12) * 5.4, .06)], .13, .55, s + i, .001), .03 + i * .055, -i * 1.5) for i, k in enumerate(S3[::-1])]; return cut(mix(*P), .6, .3)
def drm(s): r = rng(s); return mix((cut(rec('drum-1'), .3, .15), 0, 0), (cut(pitch(rec('drum-2'), 3), .3, .15), .07, -4))
def splash(s):   # hydrants, fountains, water towers, boats
    r = rng(s); u = r.uniform(-2, 1); return mix((cut(flt(pitch(rec('splash-%d' % (2 if s % 2 else 5)), -2 + u), 180, 8000), .45, .2), 0, 0), (cut(flt(pitch(rec('splash-3'), u), 250, 7500), .75, .4), .03, -4), (pitch(rec('bubbles-3'), -1 + u), .05, -6))
def dish(s): r = rng(s); return room(mix((cut(flt(pitch(rec('dishes-%d' % (2 + s % 3)), r.uniform(-1, 1)), 500, 9000), .4, .2), 0, 0), (bits(s, ['porcelain-1', 'dishes-2'], 6, .35, .22, (-2, 5), 800, 9000, .06, l=.1), 0, -5)), -19, .2)
def cloth(s): r = rng(s); return mix((cut(flt(pitch(rec('cloth%d' % (1 + s % 4)), -2), 120, 5000), .4, .2), 0, 0), (cut(flt(pitch(rec('page_turn-2'), -7), 200, 4000), .4, .2), .01, -3), (air(s, 200, 2600, .07, .01, .4), 0, -5), (pitch(one(r, SOFTH), 2), 0, -3))
def hay(s): return mix((cut(flt(pitch(rec('leaves-%d' % (1 + 2 * (s % 3))), -3), 400, 9000), .34, .16), 0, 0), (cut(flt(pitch(rec('footstep_grass_%03d' % (s % 5)), -2), 200, 7000), .3, .12), 0, -1), (pitch(rec(SOFTM[s % 5]), 3), 0, -3), (grains(s, 26, .2, 1500, 6000, tau=.12), 0, -14))

# footsteps: soft, by the ground, two feet a little different; the bigger the player, the more of stepb lies under them
def st(name, lo, hi, d, extra=None, u0=0.):
    def f(s):
        r = rng(s); x = cut(flt(pitch(rec('footstep_%s_%03d' % (name, s % 5)), u0 + r.uniform(-1.5, 1.5)), lo, hi), d, d * .5); return mix((x, 0, 0), *([(e, .0, g) for e, g in extra(s, r)] if extra else []))
    return f
shard = st('concrete', 220, 9000, .15, lambda s, r: [(grains(s, 8, .05, 1500, 6000, big=1, tau=.03), -12)])
sgrass = st('grass', 420, 10000, .2, lambda s, r: [(cut(flt(pitch(rec('leaves-%d' % (1 + 2 * (s % 3))), 1), 1200, 10000), .16, .1), -9)])
ssugar = st('snow', 420, 10000, .22, lambda s, r: [(grains(s, 16, .12, 2500, 8000, dec=(.0006, .002), tau=.07), -9)])
schoc = st('wood', 300, 7500, .15, lambda s, r: [(modes([(430, 1), (760, .5)], .016, .08, s), -9), (grains(s, 9, .05, 1000, 4200, big=1, tau=.04), -8)])
sfoam = st('carpet', 200, 6000, .17, lambda s, r: [(flt(pitch(one(r, SOFTM), 6), 150), -6), (cut(flt(pitch(rec('squish-5'), -2), 300, 4000), .12, .07), -10)])
swood = st('wood', 260, 8000, .17, lambda s, r: [(cut(pitch(one(r, WOODL), -2), .1), -6)])
swool = st('carpet', 260, 7000, .2, lambda s, r: [(cut(flt(pitch(rec('cloth4'), 3), 500, 6000), .14, .08), -9)])
spaper = st('carpet', 200, 6000, .16, lambda s, r: [(cut(flt(pitch(rec('bookFlip1'), -1), 500, 7500), .12, .08), -8)])
def stepb(s): r = rng(s); return mix((push(120 * r.uniform(.92, 1.08), 52, .3, .085), 0, 0), (pitch(one(r, SOFTH), -1), 0, -2), (cut(flt(rec('ground_slam-3'), None, 1600), .22, .14), 0, -7))


# how many versions, how loud on a phone (LUFS over a fifth of a second, over 350 Hz), how long at most, how much deeper it may be than a phone can play (dB)
CITY = dict(pop=(pop, 5, -20, .24, 3), ppl=(ppl, 4, -20.5, .24, 3), wood=(wood, 4, -17.8, .5, 4), woodh=(woodh, 1, -16.5, .95, 4.5), metal=(metal, 4, -18.5, .42, 2.5), metalh=(metalh, 2, -16, 1.15, 3.5), glass=(glass, 3, -18.8, .55, 2), glassh=(glassh, 1, -16.5, 1.15, 2.5), veg=(veg, 4, -20.5, .34, 3),
            stone=(stone, 3, -18, .46, 4), brick=(brick, 2, -17.2, .72, 4), conc=(conc, 2, -16.5, .85, 4.5), rubble=(rubble, 2, -18, 1.4, 3), thud=(thud, 2, -28, .42, 13), house=(house, 3, -16, 1.05, 4.2), househ=(househ, 2, -15.2, 1.55, 4.5), sky=(sky, 2, -15, 2.4, 4.8), burst=(burst, 3, -18, .46, 3.5))
EXTRA = dict(card=(card, 3, -19.5, .36, 3), plast=(plast, 3, -18.8, .34, 3), splash=(splash, 2, -19, .72, 3), coin=(coin, 2, -21, .5, 2), ring=(ring, 1, -23, .7, 2), dish=(dish, 2, -20, .5, 2), cloth=(cloth, 2, -19.5, .42, 4), hay=(hay, 2, -20, .36, 3),
             s_hard=(shard, 4, -25, .15, 2), s_grass=(sgrass, 4, -25.5, .2, 1), s_sugar=(ssugar, 4, -25.5, .22, 1), s_choc=(schoc, 4, -25, .15, 2.5), s_foam=(sfoam, 4, -26, .17, 3), s_wood=(swood, 4, -25, .17, 3), s_wool=(swool, 4, -26.5, .2, 2), s_paper=(spaper, 4, -25.5, .16, 1.5), stepb=(stepb, 2, -27, .3, 13))
CANDY = dict(choc=(choc, 4, -18, .32, 4), chocb=(chocb, 2, -15.8, 1.1, 4.5), hard=(hard, 4, -18.2, .36, 2.5), hardb=(hardb, 2, -15.8, 1.2, 3.5), gummy=(gummy, 4, -18.8, .3, 4), gummyb=(gummyb, 2, -16.5, .9, 5), crisp=(crisp, 4, -18, .34, 3), crispb=(crispb, 2, -15.8, 1.1, 3.5), cake=(cake, 3, -19.5, .32, 5), cakeb=(cakeb, 2, -16.8, .9, 5.5),
             puff=(puff, 3, -20, .28, 2), puffb=(puffb, 1, -17.5, .8, 3.5), fizz=(fizz, 3, -18.8, .6, 2.5), fizzb=(fizzb, 1, -16.2, 1.25, 4), crain=(crain, 2, -18.5, 1.15, 2.5))
TOYS = dict(brk=(brk, 4, -18, .4, 3), brkb=(brkb, 2, -15.8, 1.2, 4), plastb=(plastb, 1, -16, 1.1, 4), blk=(blk, 4, -18, .42, 4), blkb=(blkb, 2, -15.8, 1.2, 4.5), plush=(plush, 4, -19.5, .32, 3.5), plushb=(plushb, 2, -17, .85, 6.5), rub=(rub, 3, -19, .26, 5), rubb=(rubb, 1, -17, .8, 6), cardb=(cardb, 2, -16.3, 1.1, 5),
            wax=(wax, 3, -18.5, .34, 4), waxb=(waxb, 1, -16, 1.1, 4.5), tin=(tin, 3, -18.8, .36, 2.5), tinb=(tinb, 1, -16, 1.15, 3.5), marb=(marb, 3, -19.5, .45, 1.5), note=(note, 3, -23, .6, 2), drm=(drm, 1, -21, .34, 5), brain=(brain, 2, -18.5, 1.2, 2.5))


def build(T, seed):
    out = {}
    for k, (f, n, L, d, b) in T.items():
        for i in range(n):
            s = seed + sum(map(ord, k)) * 10 + i; x = f(s); out[k + str(i) if n > 1 else k] = done(x, L, min(d, len(x) / SR), min(.12, d * .3), b)
    return out


def sprite(name, clips, out, q=3, gap=.06, mark=.05):   # all clips in one file, after a click that tells the game how late a phone's decoder starts
    m = np.zeros(int(.12 * SR)); m[int(mark * SR)] = .9; m[int(mark * SR) + 1] = -.9; P = [m, np.zeros(int(gap * SR))]; pos = len(P[0]) + len(P[1]); lay = {}
    for k, x in clips.items(): lay[k] = dict(o=round(pos / SR, 5), d=round(len(x) / SR, 5)); P += [x, np.zeros(int(gap * SR))]; pos += len(x) + int(gap * SR)
    y = np.concatenate(P); w = os.path.join(out, name + '.wav'); m3 = os.path.join(out, name + '.mp3')
    with wave.open(w, 'wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(y, -1, 1) * 32767).astype('<i2').tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-codec:a', 'libmp3lame', '-q:a', str(q), '-ac', '1', m3], check=True); os.remove(w)
    j = dict(file=name + '.mp3', mark=mark, sr=SR, clips=lay, bytes=os.path.getsize(m3), sec=round(len(y) / SR, 2)); json.dump(j, open(os.path.join(out, name + '.json'), 'w'), separators=(',', ':')); return j


if __name__ == '__main__':
    OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
    JOBS = [('smash', {**CITY, **EXTRA}, 1), ('candy', CANDY, 5), ('toys', TOYS, 9)]; PIDS = []
    for J in JOBS[1:]:
        if not (pid := os.fork()): JOBS = [J]; PIDS = None; break
        PIDS.append(pid)
    else: JOBS = JOBS[:1]
    for name, T, seed in JOBS:
        C = build(T, seed); np.savez(os.path.join(OUT, name + '_clips.npz'), **C) if os.environ.get('KEEP') else None; j = sprite(name, C, OUT); print(name, len(C), 'clips', j['sec'], 's', j['bytes'] // 1024, 'KB')
        for k, x in C.items():
            P = np.abs(np.fft.rfft(x)) ** 2; f = np.fft.rfftfreq(len(x), 1 / SR); print(f"  {k:8s} {len(x) / SR:4.2f} s  {loud(x):6.1f} LUFS  on a phone {phone(x):6.1f}  peak {np.abs(x).max():.2f}  centre {(P * f).sum() / P.sum():5.0f} Hz  <200 {P[f < 200].sum() / P.sum() * 100:3.0f}%  >3k {P[f > 3000].sum() / P.sum() * 100:3.0f}%")
    if PIDS is None: sys.stdout.flush(); os._exit(0)
    for pid in PIDS: os.waitpid(pid, 0)
