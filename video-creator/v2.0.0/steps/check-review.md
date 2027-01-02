# Creative Director Gate

Judge the final video as a creative director, in a session of your own, and decide whether it is ready to deliver. Follow `review-protocol` and `creative-rubric`. Fix nothing yourself.

## Input

The result of `render`: the final video, `render.log`, the inspect report, the overview sheet and the burst strips. Also `01-story.json`, `02-style.json` and `04-beats.json` from the earlier stage results, and the transcript. Not the earlier steps' explanations of their choices.

## Output

- The video watched and listened to, and the sheets and strips opened. A judgement from the file list alone is no review.
- `review.json`, valid against `review/1`: the round, the eight scores, their average, the verdict, and each defect with its owner, frame range and evidence. Its path and sha256 go in this result.
- Findings in the ledger of `review-protocol`, continuing any earlier round of this run.
- When the protocol opens a fix round, one fix node naming each finding with its id, owner, frames, evidence and expected fix, and the creative stages to re-run, with `review-protocol`, `video-contract`, `anti-slop`, `rules-loop` and `evidence`. How far it may reach, and when the owner is asked instead, is set in `creative-rubric`.
- Once the scores pass: the owner's approval of the video and its audio (`ask-human`), one sitting, with the video and the sheets in a form the owner can open.
- The proposed lessons for `rules/<owner>.md`, each with symptom, cause, rule and evidence (`rules-loop`). When the owner criticises something you scored high, a lesson for `rules/review.md` as well.
- When the stage passes, what `deliver` reads:
  - the verdict and `04-check.md`;
  - the video's path and sha256;
  - the ledger, with its known issues;
  - the proposed lessons;
  - every creative-stage file and bespoke scene file at its latest version, carried in full with its path and sha256.
