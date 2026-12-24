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

### The owner's word on those three: "They sound too annoying though"

So the goofy sounds are out for good (bonks, quacks, slide whistles, whistling, xylophones, choppy tunes). Measured next to the start of the owner's own song, which they
like, the difference was not the brightness but the number of notes, the lack of breathing room and the toy-like instruments. Four softer pieces, all original, with
recorded instruments, a simple riff with long notes and a quiet middle part. `warm.py` holds the instruments, each script writes `music/out/w1` ... `w4` in `HS_WORK`:

| Script | Mood | Tempo, key, length |
|---|---|---|
| `good_mood.py` (w4) | light and bouncy; one riff that stays while the chords change | 110, E flat, 52 s |
| `rooftop.py` (w1) | easy guitar groove; the riff bends from A to A sharp | 98, D, 59 s |
| `first_light.py` (w3) | dreamy electronic, in the spirit of the start of the owner's song | 116, A, 66 s |
| `daydream.py` (w2) | soft piano and a dusty beat, the calmest | 82, F, 70 s |

Recordings used, both free for this: the Salamander Grand Piano by Alexander Holm (npm `@audio-samples/piano-mp3-velocity4` and `-velocity7`, unpacked to `dl2/pv4`,
`dl2/pv7`) and GeneralUser GS by S. Christian Collins (npm `generaluser`, unpacked to `dl2/gu`: "use without restriction for your own music creation, private or
commercial"), next to FluidR3 (MIT) and the CC0 drums. If one of these pieces goes into the game, add them to `audio/CREDITS.txt`.

Three small checks: `soft.py` (how tiring a track is: sharpness, attacks a second, how much it breathes), `lead.py` (does the tune stand out: `lead.py w4 110 .555
0-8:RF8,8-16:MB,16-24:RF8`), `hear.py` (what Google's public sound recogniser YAMNet hears; model from the MediaPipe storage, run with `ai-edge-litert`).

### The decision: the owner's own song, without the voice

"Can you actually keep the house music song that I had gave you and you put it with no lyrics" (24 December 2026). So `audio/theme.mp3` stays as it is. None of the seven pieces above
is used. Since build 2026-12-24d the song also plays under the start film: it starts two bars before bar 8 of the loop, where the beat comes in, and the logo lands on
that moment. Whoever changes the loop has to look at `MUSBEAT` (that bar), `INX.plan` (eight beats at 127 BPM) and `INX.key` (the half step that puts the film's sounds in
the song's key).
