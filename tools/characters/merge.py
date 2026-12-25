#!/usr/bin/env python3
"""Puts new pictures into the game's card file.
   python3 tools/characters/merge.py <old cards.bin> <old cards.json> <folder of finished cards (cards.py)> <folder of raw studio pictures or -> assets/ui/cards
   What is not in the new folders stays as it is, byte for byte; pictures of things the game no longer has are left out."""
import sys, os, glob, io, json
from multiprocessing import Pool
from PIL import Image
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../studio'))
from pack import finish
GONE = ('char:', 'acc:', 'tk:', 'icon:pc_alien', 'icon:pc_ninja', 'icon:pc_pumpkin')
def enc(a):
    f, raw = a; im = Image.open(f)
    if raw: im = finish(im, 240 if '/icon__' in f else 360, 1.7)
    b = io.BytesIO(); im.save(b, 'WEBP', quality=80, method=5, alpha_quality=90); return os.path.basename(f)[:-4].replace('__', ':'), b.getvalue()
if __name__ == '__main__':
    ob, oj, done, raw, out = sys.argv[1:6]; B = open(ob, 'rb').read(); J = json.load(open(oj)); P = {k: B[a:a + n] for k, (a, n) in J.items() if not k.startswith(GONE)}
    F = [(f, 0) for f in glob.glob(done + '/*.png')] + ([(f, 1) for f in glob.glob(raw + '/*__*.png')] if raw != '-' else [])
    with Pool(4) as p: P.update(p.map(enc, F))
    blob, idx = b'', {}
    for k in sorted(P): idx[k] = [len(blob), len(P[k])]; blob += P[k]
    open(out + '.bin', 'wb').write(blob); json.dump(idx, open(out + '.json', 'w'), separators=(',', ':')); print(len(idx), 'pictures', len(blob) // 1024, 'KB')
