# Build

Build the approved storyboard into scenes, touching only what changed.

## Input

The approved `02-plan.json` in the result of `plan`, the brief, the transcript, the studio's agent instructions and kit, and for a revision the `revise --diff` result.

## Output

- When the clone is missing (the run moved to another worker), the clone rebuilt first by the rebuild rule in `video-contract`.
- Each new or changed bespoke scene written in the project's `src/scenes/`, composed from the kit, and carried in full in this result with its path and sha256; layout scenes need no code.
- A still per changed scene at its key frame, opened and looked at.
- The scenes touched and untouched with their hashes, and the commit on the work branch.

## Boundaries

Touch the scenes the diff marks changed and, for a revision of scope `do`, the scenes its feedback items name; do not open any other scene file: a rebuild of a good scene is how regressions entered past videos. A scope-`do` item on a layout scene has no scene code to change: report it as a kit issue, or as needing a revision of scope `plan` when a plan change would fix it, and leave the scene as it is. Do not push.
