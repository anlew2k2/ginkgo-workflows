# video-creator v2.0.0

Turns an idea, or feedback on a delivered video, into a rendered video built from a Remotion studio repository. It runs eight creative stages, each with its own input and output boundary and self-check:
- Story, Style, Asset and Beat, approved once;
- Motion and Audio, built independently from one timing file;
- a rough cut and a machine-checked final render;
- a fresh Creative Director Gate that scores eight criteria and routes every defect to its owner, with the owner's approval of the audio.

Delivery is a pull request that carries the revision snapshot and the lessons the video taught.

## Use

- **New video:** the task names the studio repository and its base branch, the topic, and the idea, with its audience and platform.
- **Revision:** the task names the project, the base revision and the feedback, and depends on the task that delivered the base revision. The base revision's pull request must be merged into the studio base first, unless the task names that branch as its base.
- **Delivery grant:** the task grants pushing the work branch and opening one pull request into the studio base. Without that grant, delivery falls back to the run result, the project and its lessons never reach the studio, and the next revision stops with `BASE_REVISION_MISSING`.
- **Optional grants in the task:**
  - "pre-approved" skips the plan approval. It does not skip the owner's audio approval in `check`;
  - copying the final video to the directory set in `VIDEO_OUTPUT_DIR` on the worker.
- **Studio requirements:**
  - the v2 contracts (`story/1`, `style/1`, `assets/1`, `beats/1`, `review/1`, catalog version 3);
  - the v2 commands `studio audio` (audio mix), `studio hero` (hero visual) and voiceover synthesis.

  Without a v2 command the run reports it and falls back: the v1 soundtrack path instead of `studio audio`, a procedural or SVG hero instead of `studio hero`, and no voiceover. Point `current` back at `v1.0.0` for a studio without the v2 contracts.
- **Provider:** run video tasks on a provider whose agent can read images; the rough cut and the gate look at frames.
- **Replans:** allow at least 4 replans per run: up to 2 gate fix rounds, a rough-cut fix, and a margin.

## Stages

1. `define`, Story: understand the idea or revision request, then write `01-story.json`: one idea, six sections, a hook at frame 0, and a mute-text self-check. A revision whose feedback does not reach the story carries it forward.
2. `plan`, Style, Asset and Beat: `02-style.json` (one art direction preset), then `03-assets.json` (one asset family and one rendering tier, fonts checked, hero and voiceover produced), then `04-beats.json` (the single timing source, plus `02-plan.json` for the studio's v1 commands). One approval sitting, unless pre-approved or not needed.
3. `do`, Motion and Audio: scene code with a 20-frame precheck, and `audio-mix.wav` with its report. Then the rough cut: a draft render, machine fixes, the overview sheet and burst strips.
4. `check`, Render and Review: the final render with its machine checks, then the Creative Director Gate in a fresh session.
5. `deliver`: the revision snapshot, the new `experimental` lessons, the pull request, the optional video copy, and how to ask for the next revision.

## Motion and Audio

`do.motion` and `do.audio` both read `04-beats.json`, and neither depends on the other. Moving a beat therefore moves picture and sound together, and either can be rebuilt alone. They are independent, not concurrent: the engine runs one step at a time, so they run one after the other. `do.rough-cut` closes the stage once both are done.

## Creative Director Gate

`check.review` runs in a session of its own and does not read the earlier steps' justifications. It opens the video, a ~25-frame overview sheet and 8–12-frame burst strips around every impact and camera move.

- **Scoring:** eight criteria from 1 to 5: `hook`, `story`, `asset`, `style`, `motion`, `layout`, `audio`, `cta`.
- **Passing:** no score below 3, an average of at least 4.0, `hook` and `story` at least 4, and the owner's approval after watching and listening.
- **Defects:** each goes to its owning creative stage.
- **Cap:** the shared review protocol's, which is one review plus 2 fix rounds. At the cap the gate asks the owner.

## Revision routing

A revision is a new task, and its scope is the earliest stage the feedback reaches:

- editing `02-style.json` re-runs Motion and Render, and carries the story, the beats and the audio;
- editing `04-beats.json` re-runs Motion and Audio together;
- a fix to a single scene re-renders only its frames, joined with `-c copy`.

Within one run, a gate fix may rework the owning creative stage's file and re-run its dependents. It asks the owner first when it would change the approved one idea, six-part structure, preset, rendering tier or duration.

## Human in the loop

- `define` asks only what blocks the run.
- `plan.finalize` holds one approval sitting for the story, style, assets and timing.
- `check.review` holds one sitting for the owner to watch, listen to and approve the video. Beyond that it asks only for a fix that would change an approved choice, or at the review cap.
- After delivery, feedback becomes the next revision task, never a wait inside the run.

## Rules loop

- **Where the files live:** every creative stage reads only its own `rules/<creative stage>.md` at the root of the studio repository. The first run creates the eight files from 13 seed lessons.
- **How lessons grow:** the gate proposes lessons as symptom · cause · rule · evidence. The handover appends them as `experimental` in the video's pull request, so the owner reviews them by merging it.
- **Promotion:** a lesson becomes `official` when it recurs or the owner confirms it.
- **Priorities:** the owner's feedback beats the self-score, and a measurable failure becomes an automated check.
- **Limits:** at most 25 lessons per file, and a rules change that makes the reference video worse is reverted.
