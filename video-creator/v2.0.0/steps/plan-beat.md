# Beat

Write the single timing source, `04-beats.json`, that scene motion and the audio mix both follow.

## Input

The results of `define`, `style` and `assets` (`01-story.json`, `03-assets.json`, and the captions when there is a voiceover), the music's beat markers in the catalog, the transcript, and `rules/beat.md`.

## Output

- `04-beats.json`, valid against `beats/1`:
  - every section, impact, cut and hush in frames;
  - every impact on the music's beat grid. With a voiceover, impacts follow the voice first and snap to the grid within `<= 4 f`;
  - a hush of 12–15 f before the climax;
  - no stretch over 2 s without motion or new information;
  - captions readable: at least 0.25 s per word and at least 1 s each;
  - the total duration matching the story's target.
- `02-plan.json`, written from the story, style, assets and beats so that the studio's v1 commands work (`video-contract`). It passes `validate-plan` (exit 0).
- **The self-check:** the checks above, with each result and the frames it was measured on.
- For a revision the timing does not reach: the base files carried, and this step closed `NO_OP`.
- This result carries `04-beats.json` and `02-plan.json` in full with their sha256.
