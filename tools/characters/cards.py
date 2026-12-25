#!/usr/bin/env python3
"""The card pictures and portraits of all characters, from the pictures shots.js made (transparent, any size).
   python3 tools/characters/cards.py <index.html> <dir with f_<id>.png> <folder for the finished cards> <heads.webp>
   A card: the whole figure, 360 px, with the thin dark contour of every other card. heads.webp: one sheet, 12 in a row, 84 px each, in the order of CHARS."""
import sys, os, re
from multiprocessing import Pool
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../studio'))
from pack import finish
FILE = {'robot': 'robonew'}
def ids(page):
    s = open(page, encoding='utf8').read(); a = s.index('const CHARS=['); return re.findall(r"'([a-z0-9]+):", s[a:s.index('flatMap', a) if 'flatMap' in s[a:a + 9000] else s.index('CHX', a)])
def one(a):
    id, src, out = a; im = Image.open(f'{src}/f_{FILE.get(id, id)}.png').convert('RGBA'); al = np.asarray(im)[..., 3]; ys, xs = np.where(al > 24); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    # the card: the figure fills the height, a wide one the width
    w, h = x1 - x0, y1 - y0; n = int(max(h / .93, w / .95)); cv = Image.new('RGBA', (n, n)); cv.paste(im.crop((x0, y0, x1, y1)), ((n - w) // 2, int((n - h) * .5))); cv = cv.resize((720, 720), Image.LANCZOS); finish(cv, 360, 1.5).save(f'{out}/char__{id}.png')
    # the portrait: a square around the head. The head is what stands above 27% of the height; tall hats, horns and ears are cut off at the top
    hd = al[y0:y0 + int(h * .7)]; hx = np.where((hd > 24).sum(0) > h * .06)[0]; cx = (hx.min() + hx.max()) / 2; bot = y0 + h * .755; s = min(max((hx.max() - hx.min()) * .98, h * .5), h * .74); s = int(s)
    return id, im.crop((int(cx - s / 2), int(bot - s), int(cx + s / 2), int(bot))).resize((168, 168), Image.LANCZOS)
if __name__ == '__main__':
    page, src, out, heads = sys.argv[1:5]; os.makedirs(out, exist_ok=True); L = ids(page)
    with Pool(4) as p: R = p.map(one, [(i, src, out) for i in L])
    rows = (len(L) + 11) // 12; sh = Image.new('RGBA', (12 * 84, rows * 84))
    for k, (i, im) in enumerate(R): sh.paste(im.resize((84, 84), Image.LANCZOS), (k % 12 * 84, k // 12 * 84))
    sh.save(heads, 'WEBP', quality=88, method=6, alpha_quality=90); print(len(L), 'characters', os.path.getsize(heads) // 1024, 'KB portraits')
