#!/usr/bin/env python3
"""The aura of a character: one soft, smooth skin a little way outside the whole figure, for the glow around the rare versions of the crew.
   python3 aura.py <geoc folder> <out folder> <id> …   (then: node pack/aurapack.js <out folder> <files folder> <id> …)"""
import sys, json
import numpy as np
from scipy import ndimage as nd
from scipy.spatial import cKDTree
W, H, SM = .14, .07, 2.0               # how far outside, the size of a cell, how smooth
CR = [(i, j) for i in range(8) for j in range(3) if not i >> j & 1]
def nets(F, lo, h):
    """Surface nets: one point per cell the level passes through, four-cornered faces between them."""
    s = F < 0; nx, ny, nz = F.shape; idx = -np.ones((nx - 1, ny - 1, nz - 1), int); P = []
    c = sum(s[i & 1:nx - 1 + (i & 1), i >> 1 & 1:ny - 1 + (i >> 1 & 1), i >> 2:nz - 1 + (i >> 2)].astype(int) for i in range(8))
    for k, (x, y, z) in enumerate(np.argwhere((c > 0) & (c < 8))):
        v = [F[x + (i & 1), y + (i >> 1 & 1), z + (i >> 2)] for i in range(8)]; q = []
        for i, j in CR:
            a, b = v[i], v[i | 1 << j]
            if (a < 0) != (b < 0):
                p = np.array([i & 1, i >> 1 & 1, i >> 2], float); p[j] += a / (a - b); q.append(p)
        idx[x, y, z] = k; P.append((np.array([x, y, z]) + np.mean(q, 0)) * h + lo)
    T = []
    for ax in range(3):
        a, b = [(1, 2), (2, 0), (0, 1)][ax]; A = np.moveaxis(s, ax, 0)
        for e in np.argwhere(A[:-1] != A[1:]):
            g = np.zeros(3, int); g[ax] = e[0]; o = [i for i in range(3) if i != ax]; g[o[0]], g[o[1]] = e[1], e[2]
            if min(g[a], g[b]) < 1 or g[a] >= F.shape[a] - 1 or g[b] >= F.shape[b] - 1: continue
            q = []
            for da, db in ((1, 1), (0, 1), (0, 0), (1, 0)): c = g.copy(); c[a] -= da; c[b] -= db; q.append(idx[tuple(c)])
            if not s[tuple(g)]: q.reverse()
            T += [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]
    return np.array(P), np.array(T)
def figure(L):
    """L: name -> points on the figure (parts put together). One closed skin around everything, with how much each of its points belongs to the head."""
    A = np.concatenate(list(L.values())); tree = cKDTree(A); lo = A.min(0) - W - 7 * H; n = np.ceil((A.max(0) + W + 7 * H - lo) / H).astype(int) + 1
    g = np.stack(np.meshgrid(*[np.arange(k) for k in n], indexing='ij'), -1) * H + lo; d = np.minimum(tree.query(g.reshape(-1, 3), distance_upper_bound=1.2)[0].reshape(n), 1.2)
    out = nd.label(d > W * .6)[0]; ins = out != out[0, 0, 0]; d[ins] = np.where(d[ins] > W * .6, -.1, d[ins]); d = nd.gaussian_filter(d, SM)
    F = d - W; B, k = nd.label(F < 0); big = 1 + np.argmax(nd.sum(F < 0, B, range(1, k + 1))); F[(B != big) & (F < 0)] = .01
    V, T = nets(F, lo, H); G = np.stack(np.gradient(F, H), -1); N = np.stack([nd.map_coordinates(nd.gaussian_filter(G[..., i], 2.2), ((V - lo) / H).T, order=1) for i in range(3)], -1); N /= np.linalg.norm(N, axis=1)[:, None] + 1e-9
    dh = cKDTree(L['headP']).query(V)[0]; db = cKDTree(np.concatenate([v for q, v in L.items() if q != 'headP'])).query(V)[0]; w = np.clip((db - dh) / .5 + .5, 0, 1); w = w * w * (3 - 2 * w)
    return V, N, T, w
if __name__ == '__main__':
    src, out = sys.argv[1:3]
    for id in sys.argv[3:]:
        J = json.load(open(f'{src}/{id}.json')); B = open(f'{src}/{id}.bin', 'rb').read(); L = {}
        for k, p in J['parts'].items():
            P = np.frombuffer(B, '<f4', p['P'][1], p['P'][0]).reshape(-1, 3).astype(float); I = np.frombuffer(B, '<u4', p['I'][1], p['I'][0]).reshape(-1, 3); L[k] = np.concatenate([P, P[I].mean(1)]) + J['piv'][k]
        V, N, T, w = figure(L); f = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]]); print(id, len(V), len(T), 'outward %.2f' % ((f * N[T[:, 0]]).sum(1) > 0).mean())
        json.dump({'P': V.round(4).ravel().tolist(), 'N': N.round(4).ravel().tolist(), 'W': w.round(3).tolist(), 'I': T.ravel().tolist()}, open(f'{out}/{id}.json', 'w'))
