# voices/

Drop the children's recordings in this folder. The game picks them up
automatically on the next page load; with nothing here it falls back to
the synth tune and a tick count-in, so the game never breaks.

## countdown.json  — the "3, 2, 1, Go!" count-in

One file sliced by offsets:

    {"file":"countdown.mp3",
     "clips":{"3":[0.00,0.45],"2":[0.50,0.42],"1":[1.00,0.40],"go":[1.45,0.55]}}

…or four separate files:

    {"files":{"3":"3.mp3","2":"2.mp3","1":"1.mp3","go":"go.mp3"}}

Each clip is [start seconds, length seconds] into countdown.mp3.

## letters.json — the 26 sung letters

Same two shapes, keyed "A" through "Z":

    {"file":"letters.mp3","clips":{"A":[0.00,0.40], ... }}
    {"files":{"A":"A.mp3", ... }}
