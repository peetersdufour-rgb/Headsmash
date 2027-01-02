"""The voices of Dino Island's animals (audio/wild.mp3), built from real recordings.

usage: HS_SND=<public/sounds of the npm package game-sound-effects 0.2.5> python3 tools/sounds/wild.py <out folder>

The recordings are five roars, birds and a frog by OpenGameArt authors (CC0, see audio/CREDITS.txt). A big animal is the same throat,
longer and lower: the recording slowed down, a second one an octave under it, and the open land around it. The game plays them slower still for the giants.
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from smash import rec, rng, flt, pitch, cut, mix, room, soft, build, sprite, SR
import numpy as np


def breath(s, d, lo=180, hi=1500):   # the air that goes with it
    r = rng(s); n = int(d * SR); e = np.sin(np.linspace(0, np.pi, n)) ** .7; return flt(r.standard_normal(n), lo, hi) * e * .3
def roar(s):   # the big hunters
    i = s % 3; n, st = (('roar-1', -4), ('roar-5', -4), ('roar-3', -5))[i]; a = pitch(rec(n), st); P = [(soft(a, .03), 0, 0), (breath(s, len(a) / SR), 0, -18)]
    if i == 1: P.append((soft(pitch(rec('roar-4'), -7), .05), .55, -3))   # two short ones in a row
    return room(mix(*P, (soft(flt(pitch(rec(n), st - 7), None, 900), .08), .03, -9)), -15, .8)
def bellow(s):   # long-necks, mammoths: a long low call
    i = s % 2; x = pitch(rec(('roar-1', 'roar-3')[i]), (-8, -8)[i]); return room(mix((soft(flt(x, None, 2600), .18), 0, 0), (soft(pitch(rec('frog-1'), (-12, -14)[i]), .2), .3, -12), (breath(s, len(x) / SR, 120, 700), 0, -18)), -13, 1.)
def snarl(s):   # raptors, cats, boars
    i = s % 2; return room(mix((soft(pitch(rec(f'roar-{i + 4}'), (-3, -3)[i]), .02), 0, 0), (breath(s, .6, 600, 4000), 0, -20)), -18, .4)
def honk(s):   # horned and duck-billed ones, elk: shorter and lighter, no growl under it
    i = s % 2; return room(mix((soft(flt(pitch(rec(('roar-3', 'roar-1')[i]), (-1, -2)[i]), 250, 3500), .06), 0, 0), (soft(pitch(rec('frog-1'), -7), .05), .05, -8)), -14, .7)
def chirp(s):
    i = s % 3; x = rec(('bird-4', 'bird-5', 'bird-3')[i]); return soft(cut(x, (1.2, 1.1, 1.2)[i], .25), .02)
def croak(s): i = s % 2; return soft(pitch(rec('frog-1'), (-5, -8)[i]), .01)


# how many versions, how loud on a phone, how long at most, how much deeper than a phone can play
WILD = dict(roar=(roar, 3, -15.5, 3.2, 5.), bellow=(bellow, 2, -17, 3., 6.), snarl=(snarl, 2, -18.5, 1.2, 4), honk=(honk, 2, -18, 2.2, 5), chirp=(chirp, 3, -25, 1.2, 2), croak=(croak, 2, -24, 1.1, 3))
if __name__ == '__main__':
    os.makedirs(sys.argv[1], exist_ok=True); C = build(WILD, 30); j = sprite('wild', C, sys.argv[1], q=4); print(len(C), 'clips', j['sec'], 's', j['bytes'] // 1024, 'KB')
    for k, x in C.items(): print(k, round(len(x) / SR, 2), 's, loudest at', round(float(np.argmax(np.convolve(np.abs(x), np.ones(2000) / 2000, 'same')) / SR), 2)); os.environ.get('KEEP') and np.save(f'{sys.argv[1]}/{k}.npy', x)
