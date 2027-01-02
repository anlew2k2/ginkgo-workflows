# Audio

Mix the soundtrack from `04-beats.json`, independently of the scenes, so that the owner can hear it before a full render is spent.

## Input

The approved files in the result of `plan` (`01-story.json`, `04-beats.json`, `03-assets.json`), the catalog, `inputs/voiceover.wav` and `inputs/captions.json` when there is a voiceover, the transcript, and `rules/audio.md`. Not the scene code: Motion and Audio are independent.

## Output

- When the clone is missing, the clone rebuilt first, by the rebuild rule in `video-contract`.
- `pnpm studio audio` run for the project. It writes `audio-mix.wav` and `audio-report.json` from the music, drums, SFX, ambience and voiceover stems, ducking the music under the voice. Report its JSON.
- **The self-check:**
  - the mix lasts exactly the duration in `04-beats.json`;
  - the hush is the quietest moment and the climax the loudest;
  - every hit lands on its impact frame;
  - the loudness profile passes (-16 ± 2 LUFS, true peak at most -1.0 dBTP).

  Each is read from `audio-report.json`, not assumed.
- When `studio audio` is missing (exit 2 `USAGE`), report it as an environment finding and leave the soundtrack to the studio's v1 render path through `02-plan.json`. Never write a mixer of your own.
- The paths and sha256 of `audio-mix.wav` and `audio-report.json`, and the commit on the work branch. The wav is rebuilt from its inputs, not carried as text.

## Boundaries

Do not push.
