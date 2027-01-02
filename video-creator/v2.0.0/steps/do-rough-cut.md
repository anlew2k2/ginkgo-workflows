# Rough cut

Render a draft of the whole video with its mix, fix machine failures before anyone looks, and prepare the frames the gate will judge. This step closes `do`.

## Input

The results of `motion` and `audio`, the approved files from the result of `plan`, and the transcript.

## Output

- When the clone is missing, the clone rebuilt first, by the rebuild rule in `video-contract`.
- `render --draft` and `inspect --draft` JSON. Each failing check is fixed in place and the draft re-rendered until `inspect` passes or only warnings remain.
  - A failure that needs Motion or Audio reworked beyond a local fix becomes one fix node for that creative stage, with `video-contract`, `anti-slop` and `evidence`.
  - A failure that needs an approved file changed goes to the owner.
- **The overview sheet:** about 25 frames spread evenly. **Burst strips:** one burst strip of 8–12 consecutive frames around every major impact and every camera move, taken from `04-beats.json`.
- A self-check against `creative-rubric`, recorded with the frames behind each observation. It is a self-check, not the gate.
- What `check` reads: the verdict of `inspect`, the paths and sha256 of the sheets and strips, the warnings with their scenes, and every creative-stage file and bespoke scene file at its latest version, carried in full with its path and sha256 (from `plan`, `motion`, `audio`, this step and any fix node).
