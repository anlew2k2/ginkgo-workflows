# Motion

Build the approved scenes so that their motion follows `04-beats.json`, touching only what changed.

## Input

The approved files in the result of `plan` (`01-story.json`, `02-style.json`, `03-assets.json`, `04-beats.json`, `02-plan.json`), the transcript, the studio's agent instructions and kit, `rules/motion.md`, and, for a revision, the `revise --diff` result and the feedback items. Not `audio-mix.wav`: Motion and Audio are independent.

## Output

- When the clone is missing, the clone rebuilt first, by the rebuild rule in `video-contract`.
- Each new or changed bespoke scene composed from the kit under `anti-slop`, with every frame it uses read from `04-beats.json`, and carried in full in this result with its path and sha256.
- **The precheck:** 20 frames per changed scene, rendered at 50 % size into `precheck/`, covering its key frames and the frames between camera angles, then opened and looked at. It checks that no text sits over an object (even mid-move), nothing is cut off, nothing is blown out, and no frame is empty.
- The scenes touched and untouched, with their hashes, and the commit on the work branch.

## Boundaries

Touch only the scenes the diff marks changed and, for a revision of scope `do`, the scenes its feedback items name. Do not open any other scene file, because rebuilding a good scene is how regressions entered past videos. Do not push.
