# voices/

Spoken letters for the game. With nothing in this folder the game falls
back to the synth tune and a tick count-in, so it never breaks.

Two switches in game.js control this:

    const VOICE_PACK=true;                  // false = ignore this folder entirely
    const PACKS=[['vox','letters.json']];   // add ['cd','countdown.json'] when one exists

## What is installed

letters.mp3 + letters.json — the 26 letters, spoken by a female voice.

    Letter voices by tim.kahn — https://freesound.org/people/tim.kahn/
    Licensed CC BY 4.0 — https://creativecommons.org/licenses/by/4.0/
    Source pack: https://freesound.org/people/tim.kahn/packs/4371/
    Changes: trimmed, levelled, and aligned on the vowel.

The credit line under the game is required by that licence. Keep it if
these files stay.

## Why the clips are aligned on the vowel, not the start

Letters begin with wildly different consonants. Straight off the
recordings, "C" had 286 ms of hissed /s/ before its vowel while "D" had
60 ms — so pressed one after the other, D sounded a quarter of a second
early and the rhythm fell apart. Every clip is now padded or trimmed so
its vowel lands 80 ms in, which puts the spread at 2 ms. Long consonants
start before the beat, the way a singer does it.

If you replace these files, do the same, or C and D will jump again.

## File format

One file sliced by offsets, keyed "A" to "Z":

    {"file":"letters.mp3","clips":{"A":[0.00,0.40], ... }}

…or separate files:

    {"files":{"A":"A.mp3", ... }}

Each clip is [start seconds, length seconds]. countdown.json works the
same way with keys "3", "2", "1", "go".
