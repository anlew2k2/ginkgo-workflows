# Video contract

The files, scripts and words every step relies on. The studio repository named in the task owns the schemas and scripts and documents them in its agent instructions and `docs/contracts/`. Where they differ from this text, the studio wins on content and this text wins on the lifecycle.

## Words

- **Creative stage:** one of Story, Style, Asset, Beat, Motion, Audio, Render and Review. Each owns exactly one output and one rules file. _Avoid_: "stage" alone, phase.
- **Stage:** a lifecycle stage of this workflow: `define`, `plan`, `do`, `check`, `deliver`. _Avoid_: creative stage.
- **Owner:** the creative stage a defect or a lesson is routed to. _Avoid_: responsible step.
- **Lesson:** one rule in a rules file, written as symptom · cause · rule · evidence, either `experimental` or `official` (`rules-loop`). _Avoid_: tip, note.
- **Rules file:** `rules/<creative stage>.md` in the studio repository. Only its own creative stage reads it (`rules-loop`).
- **Creative Director Gate:** the fresh review in `check` that scores the final video on eight criteria (`creative-rubric`). _Avoid_: acceptance review.
- **Overview sheet:** about 25 frames spread evenly over the video, in one image.
- **Burst strip:** 8–12 consecutive frames around one major impact or camera move. _Avoid_: contact sheet, for either of these.

## Creative stages and their files

Each creative stage reads only its declared inputs and its own rules file, writes only the files it owns, checks its output before handing over, and can be re-run alone when its inputs have not changed. It never edits another creative stage's files. A defect found in another stage's output goes back to its owner with evidence (frames, images, log lines).

| Creative stage | Step | Reads | Owns |
| --- | --- | --- | --- |
| Story | `define.brief` | the idea or feedback, audience, platform, `rules/story.md` | `01-story.json` (`story/1`) |
| Style | `plan.style` | `01-story.json`, `rules/style.md` | `02-style.json` (`style/1`) |
| Asset | `plan.assets` | `01-story.json`, `02-style.json`, the catalog, `rules/asset.md` | `03-assets.json` (`assets/1`), project `assets/`, and with a voiceover `inputs/voiceover.wav` + `inputs/captions.json` |
| Beat | `plan.beat` | `01-story.json`, `03-assets.json`, captions when there is a voiceover, the music's beat markers, `rules/beat.md` | `04-beats.json` (`beats/1`) and `02-plan.json` |
| Motion | `do.motion` | `01-story.json`, `02-style.json`, `03-assets.json`, `04-beats.json`, `rules/motion.md` | scene code, `precheck/` |
| Audio | `do.audio` | `01-story.json`, `04-beats.json`, the catalog, the voiceover and captions, `rules/audio.md` | `audio-mix.wav`, `audio-report.json` |
| Render | `check.render` | scene code, `audio-mix.wav`, `04-beats.json`, `rules/render.md` | the final video, `render.log`, the inspect report |
| Review | `check.review` | the final video, `render.log`, the overview sheet and burst strips, `01-story.json`, `02-style.json`, `04-beats.json`, `rules/review.md` | `review.json` (`review/1`), proposed lessons |

- `04-beats.json` is the single timing source. Scene motion and the audio mix both read their frames from it, and no frame number is ever copied by hand between them. A timing change happens in `04-beats.json` and nowhere else.
- One rendering tier for the whole video, `2.5d-procedural` (default) or `3d-world` (opt-in), named in `01-story.json`.

## Project and revision

- **Project:** one video's folder in the studio's projects directory. It holds `project.json`, the creative-stage files above, bespoke scene code, project assets and `revisions/vN/`. Revisions pass between runs only through the repository.
- **v1 command files stay.** The studio's current commands read and write v1 files, so every run keeps them consistent with the v2 files:
  - `01-define.md` is a short brief derived from `01-story.json`;
  - `02-plan.json` is written from the story, style, assets and beats, so that `validate-plan` and `render` work;
  - `04-check.md` is the gate verdict `snapshot` requires.
- **Revision snapshot:** `vN`, immutable once delivered, written by `snapshot`. The v2 files are committed with the project. Whether the snapshot also copies them is the studio's decision; do not write snapshot files by hand. Videos are never committed.

## Scripts

- `pnpm studio doctor | new-project | revise | validate-plan | render | inspect | snapshot`, plus the v2 commands the studio documents: the audio mixer `studio audio`, the hero visual `studio hero`, and voiceover synthesis.
- Each prints one JSON object and exits non-zero on failure. Trust the JSON and the exit code, not prose.
  - Exit 3 `BASE_REVISION_MISSING` stops a revision.
  - Exit 4 is an environment problem to diagnose and report, not a content failure.
  - Exit 2 `USAGE` for a v2 command means the studio does not have it yet: report it as an environment finding and use the fallback the step names. Never write a substitute pipeline, because an unreviewed one is where non-deterministic renders came from.
- **Render success is not correctness:** exit 0 of a render proves only that frames were produced. Correctness comes from the machine checks and from someone looking at the frames and listening to the mix.

## Rebuild

Nothing is pushed before `deliver`, so the stage results are the only copy of the run's work when the run moves to a worker with an empty folder.

- Every step after `define` first checks for the studio clone and the project. When they are missing, it rebuilds them before any other work:
  1. Clone the task's base onto the work branch.
  2. Run `new-project` or `revise` with the arguments the `define` result records.
  3. Write back each creative-stage file and each bespoke scene file at its latest version, taken from the latest stage result that carries it, or, within a stage, from the step that wrote it.
  4. Commit.
  5. Render again what the step needs; renders are deterministic per commit.
- Therefore every step that creates or changes a creative-stage file or a bespoke scene file, fix nodes included, carries the file in full in its result with its path and sha256. The stage results of `plan` (`finalize`), `do` (`rough-cut`) and `check` (`review`) carry every such file at its latest version.
- Binary outputs (`audio-mix.wav`, voiceover, hero images) are rebuilt by re-running their command from the carried inputs.
- A file that cannot be restored this way, such as a project-local image without a named source, stops the run with the reason and the missing files. Never re-create it from memory.
