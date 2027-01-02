# Assets

Choose one consistent asset family for the whole video and produce what must exist before any scene is built, in `03-assets.json`.

## Input

The results of `define` and `style` (`01-story.json`, `02-style.json`), the transcript, the studio catalog, `rules/asset.md`, and the v2 commands `understand` found.

## Output

- `03-assets.json`, valid against `assets/1`: every asset with its id or source, its licence under the studio's licence policy, and its role.
  - One family: the same lighting, material and corner radius across all of it.
  - One rendering tier for the whole video: `2.5d-procedural` (the default) or `3d-world`.
- Every font passing the studio's fontkit check of all 151 Vietnamese code points; a font that fails is replaced.
- **The seams that run before render:**
  - the hero visual through `studio hero`;
  - the voiceover and its word-timed captions through the studio's voiceover synthesis, as `inputs/voiceover.wav` and `inputs/captions.json`.

  When a command is missing, the fallback is a procedural or SVG hero and no voiceover, recorded in the result.
- **The self-check:** an asset contact sheet, opened and looked at. It shows one family, and each main object is recognisable within one second without a label.
- For a revision the assets do not reach: the base files carried, and this step closed `NO_OP`.
- This result carries `03-assets.json` in full, and the path and sha256 of every produced asset and input.
