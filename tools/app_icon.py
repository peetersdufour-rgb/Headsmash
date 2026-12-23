#!/usr/bin/env python3
"""Puts the app icon together: paints the sky, stacks the layers from tools/studio/cover.js on it, and writes every size the game needs.
   node tools/studio/studio.js cover all <layers folder> --size 1400 --n 64 --lanes 2     (the game page served with the test hook)
   python3 tools/app_icon.py <layers folder> <out folder>          writes icon-1024/512/192/180.png and icon-maskable-512.png
Needs Pillow and numpy. The layers show 1.3 times the icon's view; the icon is the middle, Android's version (cropped to a circle by
the phone) shows more of the scenery."""
import sys, os
import numpy as np
from PIL import Image, ImageFilter

WIDE = 1.3
src, out = sys.argv[1], sys.argv[2]
hero = sys.argv[3] if len(sys.argv) > 3 else 'hero'
os.makedirs(out, exist_ok=True)
L = {k: Image.open(os.path.join(src, 'cover_%s.png' % k)).convert('RGBA') for k in ('clouds', 'back', hero, 'city')}
R = L['city'].width

# icon coordinates: -1..1 across the icon, wider towards the edge of the picture
ax = (np.arange(R) + .5) / R * 2 * WIDE - WIDE
U, V = np.meshgrid(ax, -ax)


def lerp(stops, x):
    """colour along a list of (position, colour) stops, in linear light"""
    p = [s[0] for s in stops]
    c = np.array([[(int(s[1][i:i + 2], 16) / 255) ** 2.2 for i in (1, 3, 5)] for s in stops])
    return np.stack([np.interp(x, p, c[:, i]) for i in range(3)], -1)


def lin(im):
    a = np.asarray(im, dtype=np.float32) / 255
    return a[..., :3] ** 2.2, a[..., 3:4]


def soft(im, s):
    """blur a layer with its edges (colour weighted by coverage)"""
    c, a = lin(im)
    k = np.exp(-2 * (np.pi * s * R / 1400) ** 2 * (np.fft.fftfreq(R)[:, None] ** 2 + np.fft.rfftfreq(R)[None] ** 2))
    f = lambda q: np.clip(np.fft.irfft2(np.fft.rfft2(q) * k, (R, R)), 0, None)
    pa = f(a[..., 0])
    return np.stack([f(c[..., i] * a[..., 0]) for i in range(3)], -1) / np.maximum(pa, 1e-4)[..., None], pa[..., None]


sky = [(-.7, '#d9f0ff'), (-.25, '#a5daff'), (.25, '#4fa9f7'), (.7, '#1d78ea'), (1.3, '#0b4fc4')]
air = lerp(sky, V)
pic = air.copy()
# the sun, out of sight in the upper right corner
sun = np.hypot(U - 1.15, V - 1.05)
pic = pic + (np.exp(-(sun / .75) ** 2) * .55)[..., None] * np.array([1., .93, .75])

c, a = soft(L['clouds'], 5)
a = np.clip(a * 1.02, 0, 1) * .94
pic = pic * (1 - a) + (c * .42 + np.array([.5, .55, .6]) + air * .06) * a

haze = np.array([.62, .83, 1.])
c, a = soft(L['back'], 1.2)
pic = pic * (1 - a) + (c * .46 + haze * .54) * a

c, a = lin(L[hero])
# the lower the body, the more air in front of it: he stands far behind the town
h = np.interp(V, [-.75, -.3, 0], [.62, .2, 0])[..., None]
pic = pic * (1 - a) + (c * (1 - h) + haze * h) * a

# the giant leans over the town: a soft shadow on the towers right under him
c, a = lin(L['city'])
s = 90 * R / 1400
k = np.exp(-2 * (np.pi * s) ** 2 * (np.fft.fftfreq(R)[:, None] ** 2 + np.fft.rfftfreq(R)[None] ** 2))
sh = np.clip(np.fft.irfft2(np.fft.rfft2(lin(L[hero])[1][..., 0]) * k, (R, R)), 0, 1) * np.interp(V, [-.72, -.3], [0, 1])
c = c * (1 - .42 * sh[..., None] * np.array([1., .9, .72]))
pic = pic * (1 - a) + c * a

pic = np.clip(pic, 0, None)
m = pic.max(-1, keepdims=True)
K = .8
pic = np.where(m > K, pic / np.maximum(m, 1e-6) * (K + (1 - K) * (1 - np.exp(-(m - K) / (1 - K)))), pic)
full = Image.fromarray((np.clip(pic, 0, 1) ** (1 / 2.2) * 255 + .5).astype(np.uint8))
o = round(R * (1 - 1 / WIDE) / 2)
icon = full.crop((o, o, R - o, R - o))
for s in (1024, 512, 192, 180):
    im = icon.resize((s, s), Image.LANCZOS)
    if s < 400:
        im = im.filter(ImageFilter.UnsharpMask(.7, 45, 0))
    im.save(os.path.join(out, 'icon-%d.png' % s), optimize=True)
full.resize((512, 512), Image.LANCZOS).save(os.path.join(out, 'icon-maskable-512.png'), optimize=True)
print('icons written to', out)
