# The lobby theme, and a small studio for more music

The lobby's music (`audio/theme.mp3`, `audio/theme.json`) is cut from a song by the owner of the game. The song itself is not in this
repository. All scripts work in one folder outside it: `HS_WORK=/path/to/folder` (they need numpy, scipy, soundfile, pedalboard and
numba in `HS_WORK/pylib`, and ffmpeg).

1. `song/song.wav`: the song at 44.1 kHz (127 BPM, C sharp minor; a bar is 1.88976 s and bar k starts at .0165 s + k bars).
2. `voice.py 0 33 p1 ft 2 2`, `118 139 p2 ft 2 2`, `193 213.5 p3 ft 1 2`, `97 122 p4 ft 1 4`: finds the voice in the stretches that are
   used, with Demucs 4 (model htdemucs_ft, its voice part `04573f0d-f3cf25b2.th`, weights by Meta, MIT licence; PyTorch on the CPU, about
   as long as the music lasts).
3. `lobby_loop.py`: takes that voice away from the song, only where somebody sings, and puts 32 bars together (60.47 s, `song/loopA2.wav`):

   | Bars of the loop | From the song |
   |---|---|
   | 1-8 | The first part, 0:00-0:15. Its 8th bar was only voice: the 6th bar again, with the 8th bar's finger snaps |
   | 9-16 | The first beat, 0:15-0:30 |
   | 17-23 | The riff at the end without singing (from 3:17): bars 104-107, 106-107 and 110 |
   | 24 | Bar 55, a turn-around, where the song has only voice |
   | 25-32 | The calm middle, 2:01-2:16; its sound closes over the last bars to meet the soft beginning |

   A very soft cymbal marks the changes. The whole is -14 LUFS.
4. `lobby_file.py audio 160 1.2`: writes the game's file. It holds a click at .05 s (it tells the game how late a phone's decoder starts)
   and the loop with .12 s of itself before and after. The last number is the track's volume in the game: about as loud as the lobby
   track before it (measured on the music bus: -20.7 LUFS, before -19.8; over 350 Hz, what a phone's speaker plays, -24.1, before -24.9).

`engine.py` (instruments, filters, reverb, loudness meter) and `kit.py` (patterns, mixing) make new music from scratch, for example
themes for the maps. Drum sounds: CC0 samples from the Sonic Pi project. Instruments: FluidR3 soundfont (MIT, see `audio/CREDITS.txt`).

## New ideas for the lobby (24 December 2026)

The owner tried the theme cut from their song on the test copy: "it sounds weird with the lyrics cut off". They asked for "something inspired like fall guys"
with a "unique riff", and "it doesn't have to be house music". Three original samples, each with a riff that ends in two head bonks: `bonk_parade.py`
(bouncy party, 122 BPM, C), `giant_strut.py` (cheeky funk, 104 BPM, G), `bonk_lounge.py` (relaxed and quirky, 112 BPM, F). 24 bars each. The goofy sounds
(quack, bonk, slide whistle, brass that falls off, wah, toms) are in `fun.py`. Each script writes `music/out/f1`, `f2`, `f3` in `HS_WORK` in about a minute;
`stands.py f1 122 .535` measures whether the tune stands out from the band. None of them is in the game: the owner listens first.
