# Rules loop

How the pipeline learns from each video. Every creative stage has exactly one rules file, `rules/<creative stage>.md` (`story`, `style`, `asset`, `beat`, `motion`, `audio`, `render`, `review`), and reads only its own. A stage that reads another stage's rules starts fixing that stage's problems in its own output.

## Where the files live

The rules files live at the root of the studio repository, not in this workflow. A workflow version is immutable, while the rules grow with every video.

- When `rules/` is missing from the studio, the first run that needs a rules file creates all eight from the seed below, in its own work branch. The files reach the studio with that run's pull request.
- A stage whose rules file is missing or empty works from this contract and notes it in its result.
- New lessons reach the studio only through `deliver.handover`, in the video's pull request. The owner merging that pull request is the owner's review of them.

## A lesson

- One rule, written as **symptom · cause · rule · evidence** (the frames, image, log line or measurement that showed it), under the heading of its owner's file.
- Its status is `experimental` when it is added. It becomes `official` when the same symptom recurs in a later video or the owner confirms it.
- **The owner's feedback beats the self-score.** When the owner criticises something the gate scored high, the lesson goes to its owner's file, and `rules/review.md` gets a lesson that corrects the criterion.
- **Prefer an automated check.** A failure a machine can measure becomes an automated check, not only a reminder in a prompt. The handover lists each such lesson as a follow-up for the studio.
- **At most 25 lessons per file.** When a file is full, merge related lessons or retire the one unused for longest, because a long rules file stops being read.
- After a rules change, compare the next video against the reference video. Revert the change when the result is worse.

## Seed lessons

The first run writes these into the new files as `official`. They come from the reference video and from measured v1 findings.

| Owner | Symptom | Rule |
| --- | --- | --- |
| `style` | Text and objects blown out on a dark background | Bloom threshold around 0.95; text almost never glows (`textGlow: 0`) |
| `style` | Body text hard to read over the bright centre of a background blob | Cap blob alpha behind text (0.35 / 0.20 / 0.25 by preset) or put a dark scrim behind it |
| `asset` | Icon or emoji blurry when scaled up at 1080p | Check the source size is at least the displayed size before choosing it |
| `asset` | 3D numerals of uneven height | Turn on `lining-nums` for the serif display font and remap numeral glyphs for 3D text |
| `asset` | Vietnamese combining diacritics missing when a string is NFD | Every font passes the fontkit check of 151 Vietnamese code points; drop fonts that fail |
| `beat` | Picture and sound drift apart after a timing edit | Use only `04-beats.json` for timing; never copy frame numbers by hand |
| `motion` | Text over an object while the camera flies | Check the frames between camera angles; the probe fails hard only on settled frames |
| `motion` | A large 3D number ("40×") hides an object | Give 3D text its own empty area; never cover the important object |
| `motion` | The character's eyes are closed in the first frame | Shift the blink cycle away from frame 0 and away from the anticipation |
| `motion` | 3 black frames when the scene changes to the call to action | Hide the old scene only once the new one is in frame |
| `audio` | Mix without voiceover sits near the -18 LUFS floor (DEF-05) | Pre-master music at -16 LUFS and always set `bgm.base_volume = 1.0` |
| `audio` | Music pumps between words (DEF-04) | Derive duck ranges from the captions and merge gaps shorter than 16 frames |
| `render` | An effect vanishes, or a flat non-black blank scene appears, although the render exits 0 (F-01) | Scan `render.log` for `Shader Error` and run the non-black blank-scene check |

`story` and `review` start with no lessons.
