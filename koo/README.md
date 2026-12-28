# Koo: "What if" story channel (test)
Separate from the health sciences channel. Koo is our own character (not TOI's): big cream round head, curly black tuft,
plaster on the forehead, headphones round the neck, mustard hoodie, red shoes, deadpan face by default.

- `koo.js`: the rigged 3D character (three.js, toon shading + ink outline) and its faces.
- `epNN-*/script.md`: narration, one `## VOnn` section per shot. `scene.html`: the animation (`window.renderAt(t)`).

Build episode 1 (voice needs `bash tools/tts/setup.sh` once per container):
    bash koo/ep01-mosquito/build.sh

`assets/kenney/`: 3D models by Kenney (https://kenney.nl), CC0 1.0, downloaded from the `codepawl/kenney-glb` dataset on Hugging Face.
