# video-creator v1.0.0

Turns an idea, or feedback on a delivered video, into a rendered video built from a Remotion studio repository: a brief, a machine-checked storyboard the user approves once, scenes composed from the studio's kit, a draft render with machine inspection and an independent visual audit, a final render, and a pull request with the project's revision snapshot.

## Use

- The task names the studio repository and its base branch, the scenario (`<topic>/<scenario>`), and the idea; a revision task names the project, the base revision, the feedback, and depends on the task that delivered the base revision.
- The base revision's pull request must be merged into the studio base before a revision task starts, unless the task names the base revision's branch as its base.
- The task grants pushing the work branch and opening one pull request into the studio base. Without that grant delivery falls back to the run result, the project never reaches the studio, and the next revision stops with `BASE_REVISION_MISSING`.
- Optional grants in the task: "pre-approved" (skips the storyboard approval), and copying the final video to the directory set in `VIDEO_OUTPUT_DIR` on the worker.
- Run video tasks on a provider whose agent can read images; the visual audit and the acceptance review look at contact sheets.
- Allow at least 4 replans per run: each of the two reviews may use up to two fix rounds.

## Stages

1. `define`: understand the idea or the revision request and write the brief; a revision whose feedback does not reach the brief carries the base brief forward.
2. `plan`: storyboard as `02-plan.json`, validated and rendered to stills; one approval sitting unless pre-approved or not needed.
3. `do`: build changed scenes, render a draft, inspect it, and audit the contact sheet in a fresh session.
4. `check`: final render and inspection, then a fresh acceptance review.
5. `deliver`: revision snapshot, pull request, optional video copy, and how to ask for the next revision.
