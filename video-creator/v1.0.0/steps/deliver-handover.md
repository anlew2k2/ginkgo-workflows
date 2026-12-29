# Handover

Deliver the revision and say how to ask for the next one.

## Input

The result of `check`, the earlier stage results, the transcript, and the `delivery` action.

## Output

- When the clone is missing, the clone rebuilt first by the rebuild rule in `video-contract`, with the final render and its inspection run again; deliver only when that inspection passes, and report it when the video's sha256 differs from the one `check` accepted.
- When the task grants it, the final video copied to `$VIDEO_OUTPUT_DIR/<project>/v<N>.mp4` before `snapshot`, which records the copy with `--record-copy` after checking its sha256; otherwise a note that the copy in the run folder is deleted some days after the run ends, with the render command that reproduces it from the merge commit of this pull request, whose `revisions/v<N>/render.json` holds the expected sha256.
- `04-check.md` (the acceptance verdict) written in the project, then `snapshot` run, its JSON reported and its files committed: it writes `revisions/v<N>/` and marks the revision delivered, so no snapshot file is written by hand. A retried deliver treats `snapshot` exit 0 with warning `ALREADY_DELIVERED` as done, commits the snapshot files if they are not yet committed, and goes on to the push and the pull request. The video itself is never committed.
- The work branch pushed once and one pull request opened into the base (`delivery`, `owner-defaults`), its body carrying the verdict, the contact sheet and the video's sha256.
- How to request the next revision: a new task depending on this one, naming the project, base revision `N` and the feedback, started after this pull request is merged.
