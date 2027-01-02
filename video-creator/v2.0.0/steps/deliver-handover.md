# Handover

Deliver the revision with its lessons, and say how to ask for the next one.

## Input

The result of `check`, the earlier stage results, the transcript, and the `delivery` action.

## Output

- When the clone is missing, the clone rebuilt first, by the rebuild rule in `video-contract`, with the final render and its inspection run again. Deliver only when that inspection passes, and report it when the video's sha256 differs from the one `check` accepted.
- When the task grants it, the final video copied to `$VIDEO_OUTPUT_DIR/<project>/v<N>.mp4` before `snapshot`, which records the copy after checking its sha256. Otherwise, a note that the copy in the run folder is deleted some days after the run ends, with the render command that reproduces it from the merge commit of this pull request.
- The gate's proposed lessons appended as `experimental` to the studio's `rules/<owner>.md`, following `rules-loop`: no duplicates, at most 25 per file. Each lesson a machine could check is listed as a follow-up for the studio.
- `04-check.md` written in the project, then `snapshot` run, its JSON reported and its files committed together with the v2 files and the rules files. A retried deliver treats `snapshot` exit 0 with warning `ALREADY_DELIVERED` as done. The video itself is never committed.
- The work branch pushed once and one pull request opened into the base (`delivery`, `owner-defaults`). Its body carries the verdict and scores, the overview sheet, the video's sha256 and the new lessons.
- How to request the next revision: a new task that depends on this one and names the project, base revision `N` and the feedback, started after this pull request is merged.
