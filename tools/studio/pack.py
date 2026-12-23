#!/usr/bin/env python3
"""Packs the studio's pictures for the game.
   python3 tools/studio/pack.py cards <dir of PNGs> assets/ui/cards --size 240 --big 360 --line 1.7 --q 82     (--big: what the wheels show large: characters, accessories, trails, emotes)
   python3 tools/studio/pack.py icons <dir of PNGs> assets/ui/icons --size 144 --line 1.7 --q 88
   Every picture gets a thin dark contour (percent of its size; it matches the outlined lettering and keeps small icons readable),
   is scaled down in linear light and saved as WebP. All of them go into one file: <out>.bin, with an index <out>.json {id: [offset, length]}."""
import sys, os, glob, json, io
import numpy as np
from PIL import Image, ImageFilter

def opt(k, d):
    a = sys.argv
    if '--' + k in a:
        i = a.index('--' + k); v = a[i + 1]; del a[i:i + 2]; return type(d)(v)
    return d

def finish(im, size, line, col=(24, 15, 72), shadow=0.0):
    a = np.asarray(im.convert('RGBA')).astype(np.float32) / 255
    rgb, al = a[..., :3], a[..., 3]
    lin = np.where(rgb <= .04045, rgb / 12.92, ((rgb + .055) / 1.055) ** 2.4) * al[..., None]
    n = al.shape[0]
    if line > 0:
        r = line / 100 * n
        # distance-like dilation: the strongest neighbour within r, with a soft last pixel
        R = int(np.ceil(r)) + 1; out = np.zeros_like(al)
        for dy in range(-R, R + 1):
            for dx in range(-R, R + 1):
                w = np.clip(r + .5 - np.hypot(dx, dy - r * .28), 0, 1)
                if w <= 0: continue
                sh = np.zeros_like(al); y0, y1 = max(0, dy), min(n, n + dy); x0, x1 = max(0, dx), min(n, n + dx)
                sh[y0:y1, x0:x1] = al[y0 - dy:y1 - dy, x0 - dx:x1 - dx]; out = np.maximum(out, sh * w)
        c = np.array(col, np.float32) / 255; c = np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
        o = out * .94
        lin = lin + c * (o * (1 - al))[..., None]; al = al + o * (1 - al)
    def down(x):
        return np.asarray(Image.fromarray(x.astype(np.float32), 'F').resize((size, size), Image.LANCZOS))
    al2 = np.clip(down(al), 0, 1); L = np.stack([down(lin[..., k]) for k in range(3)], -1)
    L = np.clip(L / np.maximum(al2, 1e-4)[..., None], 0, 1)
    s = np.where(L <= .0031308, L * 12.92, 1.055 * L ** (1 / 2.4) - .055)
    return Image.fromarray((np.dstack([s, al2]) * 255 + .5).astype(np.uint8), 'RGBA')

if __name__ == '__main__':
    size, line, q, big = opt('size', 144), opt('line', 1.7), opt('q', 88), opt('big', 0)
    kind, src, out = sys.argv[1:4]
    os.makedirs(os.path.dirname(out) or '.', exist_ok=True)
    blob, idx = b'', {}
    for f in sorted(glob.glob(src + '/*.png')):
        k = os.path.basename(f)[:-4]
        if k.startswith('sheet'): continue
        im = finish(Image.open(f), big if big and k.startswith(('char__', 'acc__', 'trail__', 'emote__')) else size, line); b = io.BytesIO(); im.save(b, 'WEBP', quality=q, method=6, alpha_quality=92, exact=False)
        idx[k.replace('__', ':')] = [len(blob), len(b.getvalue())]; blob += b.getvalue()
    open(out + '.bin', 'wb').write(blob); json.dump(idx, open(out + '.json', 'w'), separators=(',', ':'))
    print(len(idx), 'pictures', len(blob) // 1024, 'KB')
