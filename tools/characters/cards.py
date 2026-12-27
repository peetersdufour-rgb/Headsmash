#!/usr/bin/env python3
"""The card pictures and portraits of all characters, from the pictures shots.js made (transparent, any size).
   python3 tools/characters/cards.py <index.html> <dir with f_<id>.png> <folder for the finished cards> <heads.webp>
   A card: the whole figure, 360 px, with the thin dark contour of every other card. heads.webp: one sheet, 12 in a row, 84 px each, in the order of CHARS."""
import sys, os, re, json
from multiprocessing import Pool
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../studio'))
from pack import finish
FILE = {'robot': 'robonew'}
AURA = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'auras.json')))   # a glow is not part of the figure: it is measured, and gets no dark contour
def ids(page):
    s = open(page, encoding='utf8').read(); a = s.index('const CHARS=['); return re.findall(r"'([a-z0-9]+):", s[a:s.index('flatMap', a) if 'flatMap' in s[a:a + 9000] else s.index('CHX', a)])
def middle(op):
    """The middle of a figure as the eye sees it: half of what is solid stands left of it, half right. A tail, a wing or a shadow does not pull it aside."""
    c = op.sum(0).astype(float).cumsum(); return float(np.searchsorted(c, c[-1] / 2)) + .5
def fade(cv, X, Y, n, al):
    """The glow gets softer towards the edge of the card, the figure (al: how solid it is) stays."""
    m = Image.new('L', (n, n)); m.paste(Image.fromarray(al), (int(round(-X)), int(round(-Y)))); m = np.asarray(m.resize((720, 720), Image.LANCZOS)) / 255.
    t = np.linspace(0, 1, 720); e = np.clip(np.minimum(t, 1 - t) / .13, 0, 1); e = e * e * (3 - 2 * e); e = e[:, None] * e[None]; c = np.asarray(cv).copy(); c[..., 3] = (c[..., 3] * np.maximum(e, m)).astype(np.uint8); return Image.fromarray(c)
def one(a):
    id, src, out = a; im = Image.open(f'{src}/f_{FILE.get(id, id)}.png').convert('RGBA'); al = np.asarray(Image.open(f'{src}/f_{AURA[id][0]}.png').convert('RGBA') if id in AURA else im)[..., 3]; op = al > 215   # solid: the soft shadow on the ground does not count
    ys, xs = np.where(op); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1; w, h = x1 - x0, y1 - y0
    # the card: the middle of the body stands in the middle of the square, whatever sticks out to one side; the figure fills the height, a wide one the width
    cx = middle(op); cx = .8 * cx + .2 * (x0 + x1) / 2; half = max(x1 - cx, cx - x0); n = int(max(h / .92, 2 * half / .95)); X, Y = cx - n / 2, (y0 + y1) / 2 - n * .5
    cv = Image.new('RGBA', (n, n)); cv.paste(im, (int(round(-X)), int(round(-Y)))); cv = cv.resize((720, 720), Image.LANCZOS); cv = fade(cv, X, Y, n, al) if id in AURA else cv; finish(cv, 360, 0 if id in AURA else 1.5).save(f'{out}/char__{id}.png')
    # the portrait: a square around the head. The head is what stands above 27% of the height; tall hats, horns and ears are cut off at the top
    hd = op[y0:y0 + int(h * .7)]; hx = np.where(hd.sum(0) > h * .06)[0]; cx = .7 * middle(hd) + .3 * (hx.min() + hx.max()) / 2; bot = y0 + h * .755; s = int(min(max((hx.max() - hx.min()) * .98, h * .5), h * .74))
    return id, im.crop((int(cx - s / 2), int(bot - s), int(cx + s / 2), int(bot))).resize((168, 168), Image.LANCZOS)
if __name__ == '__main__':
    page, src, out, heads = sys.argv[1:5]; os.makedirs(out, exist_ok=True); L = ids(page)
    with Pool(4) as p: R = p.map(one, [(i, src, out) for i in L])
    rows = (len(L) + 11) // 12; sh = Image.new('RGBA', (12 * 84, rows * 84))
    for k, (i, im) in enumerate(R): sh.paste(im.resize((84, 84), Image.LANCZOS), (k % 12 * 84, k // 12 * 84))
    sh.save(heads, 'WEBP', quality=88, method=6, alpha_quality=90); print(len(L), 'characters', os.path.getsize(heads) // 1024, 'KB portraits')
