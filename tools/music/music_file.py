# a finished track as one of the game's sound files: music_file.py <track in music/out> <game's audio folder> <bpm> <bars> <gain> [kbit/s]
# The file holds a click at .05 s (it tells the game how late a phone's decoder starts) and the loop with .12 s of itself before and after it, so it can go round without a gap.
#   music_file.py cues <folder>      packs the build-ups (cue_intro.wav, cue_rise.wav) as one mono file
import json, subprocess, os, sys
import numpy as np, soundfile as sf
S = os.environ['HS_WORK'].rstrip('/') + '/'; name, OUT = sys.argv[1], sys.argv[2]; SR = 44100; MARK = .05; O = .3; PAD = int(.12 * SR)
mark = lambda w: w.__setitem__(slice(int(round(MARK * SR)) - 3, int(round(MARK * SR)) + 4), (np.hanning(9)[1:-1] * .9)[:, None]); W = S + 'music/out/' + name + '_file.wav'; F = OUT + '/' + name
if name == 'cues':
    C = {}; P = [np.zeros((int(O * SR), 1))]; p = len(P[0])
    for k in ('intro', 'rise'): x, sr = sf.read(S + f'music/out/cue_{k}.wav'); assert sr == SR; x = x.mean(1, keepdims=True); C[k] = dict(o=round(p / SR, 5), d=round(len(x) / SR, 5)); P += [x, np.zeros((int(.1 * SR), 1))]; p += len(x) + int(.1 * SR)
    w = np.concatenate(P); mark(w); sf.write(W, w, SR, subtype='FLOAT'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', W, '-map_metadata', '-1', '-c:a', 'libmp3lame', '-q:a', '3', '-ac', '1', F + '.mp3'], check=True)
    json.dump(dict(file='cues.mp3', mark=MARK, sr=SR, clips=C, bytes=os.path.getsize(F + '.mp3'), sec=round(len(w) / SR, 2)), open(F + '.json', 'w'), separators=(',', ':')); print(open(F + '.json').read()); sys.exit()
bpm, bars, gain, kb = float(sys.argv[3]), int(sys.argv[4]), float(sys.argv[5]), sys.argv[6] if len(sys.argv) > 6 else '128'
x, sr = sf.read(S + 'music/out/' + name + '.wav'); assert sr == SR; N = len(x); a = int(O * SR); w = np.zeros((a + N + PAD, 2)); w[a:a + N] = x; w[a + N:] = x[:PAD]; w[a - PAD:a] = x[-PAD:]
f = int(.02 * SR); w[a - PAD:a - PAD + f] *= np.linspace(0, 1, f)[:, None]; w[-f:] *= np.linspace(1, 0, f)[:, None]; mark(w)
sf.write(W, w, SR, subtype='FLOAT'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', W, '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', kb + 'k', '-compression_level', '0', F + '.mp3'], check=True)
json.dump({'spr': {'file': name + '.mp3', 'mark': MARK, 'sr': SR, 'clips': {'loop': {'o': O, 'd': round(N / SR, 6)}}, 'bytes': os.path.getsize(F + '.mp3'), 'sec': round(len(w) / SR, 2)}, 'song': {'loop': 'loop', 'bpm': int(bpm), 'bars': bars, 'gain': gain}}, open(F + '.json', 'w'), separators=(',', ':')); print(open(F + '.json').read())
# what comes back out of the file: the click, the sound against the original, the point where it goes round
B = S + 'music/out/' + name + '_back.wav'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', F + '.mp3', '-c:a', 'pcm_f32le', B], check=True); y, _ = sf.read(B); m = int(round(MARK * SR)); off = int(np.argmax(np.abs(y[:int((MARK + .08) * SR), 0]))) - m; L = y[a + off:a + off + N]
print('click found', off, 'samples off; coding noise', round(float(20 * np.log10(np.sqrt(((L - x) ** 2).mean()) / np.sqrt((x ** 2).mean()))), 1), 'dB under the music; peak', round(float(np.abs(y[a:]).max()), 3))
J_ = np.concatenate([L[-2000:], L[:2000]]); d = np.abs(np.diff(J_, axis=0)).max(1); print('step where it goes round', round(float(d[1999]), 5), 'usual steps there', round(float(np.percentile(d, 50)), 5), 'to', round(float(np.percentile(d, 99)), 5)); os.remove(B); os.remove(W)
