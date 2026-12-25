"""The sounds of things breaking (audio/smash.mp3 and audio/candy.mp3), built from real recordings.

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


# Candy Kingdom: the same hits on sweets
def crisp(s):   # biscuit and wafer: a dry bite
    r = rng(s); u = r.uniform(-2, 2)
    return room(mix((cut(flt(pitch(rec('chop_food-%d' % (4 + s % 3)), u), 200, 7500), .22, .1), 0, 0), (cut(flt(pitch(one(r, ['eat-1', 'eat-2', 'eat-4']), -4 + u), 300, 7000), .26, .12), .004, -4), (pitch(one(r, PLANK), 5 + u), 0, -5), (bits(s, ['wood_chop-2', 'chop_food-1', 'twig_snap-1'], 7, .22, .14, (-2, 6), 400, 7000, .04, l=.1), 0, -8), (push(160, 95, .13, .035), 0, -9)), -19, .2)
def snap(s):   # a bar of chocolate breaks
    r = rng(s); u = r.uniform(-1.5, 1.5)
    return room(mix((cut(pitch(one(r, ['ice-4', 'ice-2']), -3 + u), .16, .1), 0, -2), (cut(pitch(one(r, ['chop', 'bookPlace3', 'wood_chop-2']), -3 + u), .16), .001, 0), (pitch(one(r, PLANK), 4 + u), 0, -3), (cut(pitch(rec('chop'), 2 + u), .12), .05, -6), (bits(s, BOARD, 5, .2, .13, (1, 8), 300, 6000, .05), 0, -9), (push(145, 85, .15, .045), 0, -9)), -19, .2)
def sugar(s):   # boiled sweets: bright, small, not sharp
    r = rng(s); u = r.uniform(-1, 2)
    return room(mix((pitch(one(r, GLSM), 5 + u), 0, 0), (pitch(rec('porcelain-1'), u), .002, -3), (cut(flt(pitch(one(r, ICE[1:]), 1 + u), 500, 7500), .25, .15), 0, -7), (bits(s, GLSL + ['porcelain-1'], 8, .28, .17, (4, 12), 800, 8000, .04), 0, -9)), -18, .24)
def sugarh(s):
    r = rng(s); return room(mix((pitch(one(r, GLSH), 2), 0, 0), (cut(pitch(rec('ice-2'), -3), .5, .3), 0, -2), (pitch(one(r, GLSM), 0), .03, -3), (cut(flt(pitch(rec('dishes-4'), -1), 500, 7500), .5, .3), .05, -8), (bits(s, GLSL + GLSM + ['porcelain-1', 'porcelain-5'], 20, .6, .34, (0, 10), 600, 8000, .06), 0, -8), (push(140, 70, .24, .07), 0, -6)), -16, .34)
def squish(s):   # jelly: a round plop that gives way
    r = rng(s); u = r.uniform(-2, 2)
    return mix((pitch(one(r, ['pop-2', 'pop-4']), -5 + u), .012, -2), (pitch(one(r, SOFTM), 7 + u), 0, 0), (cut(flt(pitch(one(r, ['squish-3', 'squish-4', 'squish-5']), -4 + u), 180, 4500), .3, .15), 0, -4), (cut(flt(pitch(rec('bubbles-%d' % (1 + s % 5)), -3 + u), 200, 5000), .25, .15), .06, -12))
def fluff(s):   # cake and cotton candy: a soft puff with crumbs in it
    r = rng(s); u = r.uniform(-2, 2)
    return mix((pitch(one(r, SOFTH), 8 + u), 0, 0), (cut(flt(pitch(rec('cloth%d' % (1 + s % 4)), 1 + u), 150, 5000), .32, .18), 0, -3), (cut(flt(pitch(rec('footstep_snow_%03d' % (s % 5)), u), 250, 7000), .3, .15), .01, -5), (bits(s, ['chop_food-1', 'chop_food-3'], 5, .2, .13, (0, 7), 400, 6000, .05, l=.08), 0, -13))


# how many versions, how loud on a phone (LUFS over a fifth of a second, over 350 Hz), how long at most, how much deeper it may be than a phone can play (dB)
CITY = dict(pop=(pop, 5, -20, .24, 3), ppl=(ppl, 4, -20.5, .24, 3), wood=(wood, 4, -17.8, .5, 4), woodh=(woodh, 1, -16.5, .95, 4.5), metal=(metal, 4, -18.5, .42, 2.5), metalh=(metalh, 2, -16, 1.15, 3.5), glass=(glass, 3, -18.8, .55, 2), glassh=(glassh, 1, -16.5, 1.15, 2.5), veg=(veg, 4, -20.5, .34, 3),
            stone=(stone, 3, -18, .46, 4), brick=(brick, 2, -17.2, .72, 4), conc=(conc, 2, -16.5, .85, 4.5), rubble=(rubble, 2, -18, 1.4, 3), thud=(thud, 2, -28, .42, 13), house=(house, 3, -16, 1.05, 4.2), househ=(househ, 2, -15.2, 1.55, 4.5), sky=(sky, 2, -15, 2.4, 4.8), burst=(burst, 3, -18, .46, 3.5))
CANDY = dict(crisp=(crisp, 3, -18.5, .4, 3), snap=(snap, 3, -18.5, .38, 4), sugar=(sugar, 3, -18.8, .5, 2), sugarh=(sugarh, 1, -16.5, 1., 3), squish=(squish, 3, -19.5, .36, 3.5), fluff=(fluff, 3, -20.5, .36, 5))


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
    for name, T, seed in (('smash', CITY, 1), ('candy', CANDY, 5)):
        C = build(T, seed); np.savez(os.path.join(OUT, name + '_clips.npz'), **C) if os.environ.get('KEEP') else None; j = sprite(name, C, OUT); print(name, len(C), 'clips', j['sec'], 's', j['bytes'] // 1024, 'KB')
        for k, x in C.items():
            P = np.abs(np.fft.rfft(x)) ** 2; f = np.fft.rfftfreq(len(x), 1 / SR); print(f"  {k:8s} {len(x) / SR:4.2f} s  {loud(x):6.1f} LUFS  on a phone {phone(x):6.1f}  peak {np.abs(x).max():.2f}  centre {(P * f).sum() / P.sum():5.0f} Hz  <200 {P[f < 200].sum() / P.sum() * 100:3.0f}%  >3k {P[f > 3000].sum() / P.sum() * 100:3.0f}%")
