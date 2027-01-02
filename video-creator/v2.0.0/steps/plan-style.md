# Style

Choose one art direction preset that fits the story's emotion and lock it as the tokens every scene uses, in `02-style.json`.

## Input

The result of `define` with `01-story.json`, the transcript, the studio's presets and kit, and `rules/style.md`. For a revision that reaches the style, also the base `02-style.json` and the feedback items.

## Output

- `02-style.json`, valid against `style/1`:
  - one preset, chosen from the story's `emotion`, not from taste;
  - all six token groups: colour, material, lighting, glow and bloom, typography, confetti level. Changing only the background colour is not a style;
  - colours that keep one meaning for the whole video;
  - the glow hierarchy of `anti-slop`.
- **The self-check:** one frame per section, rendered and viewed at 25 % size. Text stays readable and the main object is visible, nothing is blown out, and text contrast passes WCAG. The frames are opened and looked at.
- When `rules/` is missing from the studio, the eight rules files created from the seed (`rules-loop`).
- For a revision the style does not reach: the base `02-style.json` carried, and this step closed `NO_OP`.
- This result carries `02-style.json` in full with its sha256, and the paths of the style frames.
