#!/usr/bin/env python3
"""The start picture ("Tap to start"): the app cover's giant over the Suburban City, for a tall screen, in three layers so he can move.
   node tools/studio/studio.js cover all <layers folder> --size 1332 --n 48 --lanes 2     (the layers of the app icon, see tools/app_icon.py)
   python3 tools/title_picture.py <layers folder> <out folder>     writes title_sky.webp, title_hero.webp, title_city.webp (and title_look.png to check)
Needs Pillow and numpy. The picture is 1080 x 1920; narrower phones see all of its height and less of its sides, wider screens less of
its height. The giant's picture and the town's are clear where the layer behind shows, and only as high as what is on them: an unpacked
picture costs a phone 4 bytes for every pixel, empty ones too. It prints where they belong, for the CSS of the page (#intro .tp img)."""
import sys, os
import numpy as np
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
W, H = 1080, 1920
WIDE = 1.3                       # the layers show 1.3 times the icon's view (its half is one unit)
rng = np.random.default_rng(4)


def lin(a):
    return np.asarray(a, dtype=np.float32) ** 2.2


def hexc(s):
    return np.array([(int(s[i:i + 2], 16) / 255) ** 2.2 for i in (1, 3, 5)], np.float32)


def lerp(stops, x):
    p = [s[0] for s in stops]
    c = np.array([hexc(s[1]) for s in stops])
    return np.stack([np.interp(x, p, c[:, i]) for i in range(3)], -1).astype(np.float32)


def place(name, k, cx, cy, blur=0.):
    """a layer in the tall picture: k pixels for one unit, its middle at (cx, cy). Returns colour (linear) and coverage"""
    im = Image.open(os.path.join(src, 'cover_%s.png' % name)).convert('RGBA')
    a = np.asarray(im, np.float32) / 255
    al = a[..., 3]
    ch = [lin(a[..., i]) * al for i in range(3)] + [al]
    n = im.width
    s = n / (2 * WIDE * k)       # layer pixels for one pixel of the picture
    x0, y0 = n / 2 - cx * s, n / 2 - cy * s
    o = []
    for c in ch:
        f = Image.fromarray(c, 'F')
        r = f.resize((round(n / s), round(n / s)), Image.LANCZOS) if s > 1 else f.resize((round(n / s), round(n / s)), Image.BICUBIC)
        q = Image.new('F', (W, H), 0.)
        q.paste(r, (round(-x0 / s), round(-y0 / s)))
        q = np.asarray(q, np.float32)
        if blur:
            q = gauss(q, blur)
        o.append(np.clip(q, 0, None))
    al = np.clip(o[3], 0, 1)
    return np.stack(o[:3], -1) / np.maximum(al, 1e-4)[..., None], al[..., None]


def gauss(q, s):
    p = int(s * 3) + 2
    z = np.pad(q, p, mode='edge')
    k = np.exp(-2 * (np.pi * s) ** 2 * (np.fft.fftfreq(z.shape[0])[:, None] ** 2 + np.fft.rfftfreq(z.shape[1])[None] ** 2))
    return np.fft.irfft2(np.fft.rfft2(z) * k, z.shape)[p:-p, p:-p].astype(np.float32)


def tone(p):
    p = np.clip(p, 0, None)
    m = p.max(-1, keepdims=True)
    K = .8
    return np.where(m > K, p / np.maximum(m, 1e-6) * (K + (1 - K) * (1 - np.exp(-(m - K) / (1 - K)))), p)


def img(p, a=None):
    q = (np.clip(tone(p), 0, 1) ** (1 / 2.2) * 255 + .5).astype(np.uint8)
    return Image.fromarray(q) if a is None else Image.fromarray(np.dstack([q, (np.clip(a[..., 0], 0, 1) * 255 + .5).astype(np.uint8)]), 'RGBA')


yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
haze = np.array([.62, .83, 1.], np.float32)

# ---- where things are (pixels)
HERO = dict(k=565, cx=560, cy=800)
CITY = dict(k=575, cx=540, cy=1035)
BACK = dict(k=530, cx=540, cy=985)

# ---- the sky, its clouds and the far towers
sky = lerp([(0, '#0a49bd'), (.16, '#176fe4'), (.36, '#45a2f6'), (.55, '#9bd5ff'), (.7, '#d9f0ff'), (1, '#d9f0ff')], yy / H)
sun = np.hypot(xx / W - 1.05, (yy / H + .02) * 1.78)
sky = sky + (np.exp(-(sun / .62) ** 2) * .5)[..., None] * np.array([1., .93, .75], np.float32)
air = sky.copy()
for k, cx, cy, b in ((560, 480, 640, 6), (430, 690, 1010, 4)):
    c, a = place('clouds', k, cx, cy, b)
    a = np.clip(a * 1.02, 0, 1) * .94
    sky = sky * (1 - a) + (c * .42 + np.array([.5, .55, .6], np.float32) + air * .06) * a
c, a = place('back', blur=1.1, **BACK)
sky = sky * (1 - a) + (c * .46 + haze * .54) * a

# ---- the giant: the lower his body, the more air in front of it
hc, ha = place('hero', **HERO)
v = (yy - HERO['cy']) / HERO['k']
h = np.interp(v, [.1, .5, .95], [0, .16, .62])[..., None].astype(np.float32)
hc = hc * (1 - h) + haze * h

# ---- the town, in the soft shadow of the giant, and the water down to the bottom of the picture
cc, ca = place('city', **CITY)
low = CITY['cy'] + WIDE * CITY['k']                      # here the layer ends
wat = lerp([(0, '#3f9ff2'), (.35, '#2b86e2'), (1, '#1557b4')], np.clip((yy - (low - 330)) / (H - low + 330), 0, 1))
edge = np.clip((yy - (low - 60)) / 50, 0, 1)[..., None]
top = int(CITY['cy'] + 1.045 * CITY['k'])                # the quay's wall ends, the water begins
isw = (np.clip((yy - top) / 30, 0, 1))[..., None]
cc = cc * (1 - isw * .55) + wat * isw * .55              # a deeper blue towards the viewer
cc = cc * (1 - edge) + wat * edge
ca = np.maximum(ca, edge)
for _ in range(46):                                     # small waves, longer the nearer they are
    y = rng.uniform(low - 90, H)
    n = (y - top) / (H - top)
    x, l, t = rng.uniform(-60, W), rng.uniform(40, 130) * (.5 + .7 * n), 1.4 + 1.6 * n
    d = np.hypot(np.maximum(np.abs(xx[int(y - 9):int(y + 9)] - x) - l / 2, 0), yy[int(y - 9):int(y + 9)] - y)
    m = np.clip(t - d + .5, 0, 1)[..., None] * rng.uniform(.12, .34)
    s = slice(int(y - 9), int(y - 9) + m.shape[0])
    cc[s] = cc[s] * (1 - m) + hexc('#a5dcff' if rng.random() < .62 else '#0f52ad') * m
sh = gauss(np.pad(ha[..., 0], 0), 70)
sh = np.clip(sh, 0, 1) * np.interp(yy, [CITY['cy'] - 60, CITY['cy'] + .72 * CITY['k'], CITY['cy'] + .95 * CITY['k']], [1, .8, 0])
cc = cc * (1 - .40 * sh[..., None] * np.array([1., .9, .72], np.float32))

S, G, C = img(sky), img(hc, ha), img(cc, ca)
L = S.convert('RGBA')
L.alpha_composite(G)
L.alpha_composite(C)
L.convert('RGB').save(os.path.join(out, 'title_look.png'))
S.resize((648, 1152), Image.LANCZOS).save(os.path.join(out, 'title_sky.webp'), quality=82, method=6)
for n, im, q in (('hero', G, 84), ('city', C, 80)):
    b = im.getchannel('A').point(lambda v: 255 if v > 1 else 0).getbbox()
    y0, y1 = max(0, b[1] - 2), min(H, b[3] + 2)
    im.crop((0, y0, W, y1)).save(os.path.join(out, 'title_%s.webp' % n), quality=q, method=6, alpha_quality=92)
    print('%s: top %.4f%%, height %.4f%% of the picture' % (n, y0 / H * 100, (y1 - y0) / H * 100))
print(', '.join('%s %d KB' % (f, os.path.getsize(os.path.join(out, f)) // 1000) for f in ('title_sky.webp', 'title_hero.webp', 'title_city.webp')))
