# Visual audit

Judge the draft by looking at it, before a final render is spent on it. Follow `review-protocol`.

## Input

The result of `rough-cut`, the approved plan and brief from earlier stage results, the scenario's `rubric.md`, the `visual-rubric` action, and the images themselves.

## Output

- Open the contact sheet and the scene stills; a judgement from the file list alone is no audit. Judge every scene against `visual-rubric`, the scenario rubric and its plan entry; for a revision, the changed scenes and their neighbours closely and the rest for regressions.
- Findings in the ledger with severity, scene id and the frame each was seen on.
- When the protocol opens a fix round: one fix node naming the scene ids and findings, with `review-protocol`, `video-contract`, `anti-slop` and `evidence`; this audit runs again after it.
- When the stage passes: the verdict, the contact sheet and inspect report it judged, the ledger for `check`, and every bespoke scene file at its latest version (from `build`, `rough-cut` and fix nodes) carried in full with its path and sha256.
