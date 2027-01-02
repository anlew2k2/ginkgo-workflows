# Creative rubric

How the final video is judged: by the Creative Director Gate in `check.review`, and, as a self-check, by the rough cut in `do`. The thresholds are starting values drawn from one reference video. They change only in a new workflow version, after several real videos.

## What the gate looks at

- The final video itself, watched and listened to.
- The overview sheet, about 25 frames spread evenly, for story flow, contrast and variety.
- A burst strip of 8–12 consecutive frames around every major impact and every camera move, because evenly spaced frames cannot show rhythm or a text overlap that lasts a few frames.
- `render.log` and the inspect report.
- `01-story.json`, `02-style.json` and `04-beats.json`, as the contract the video must meet.

It does not read the earlier steps' explanations or justifications of their choices. A reviewer who reads the maker's reasoning ends up defending it.

## Eight criteria (1–5)

| Criterion | A 5 means |
| --- | --- |
| `hook` | Action at frame 0, a question opened, the answer not yet revealed |
| `story` | The story is clear with all text hidden |
| `asset` | One consistent family, enough small detail, the same lighting throughout |
| `style` | Fits the topic's emotion; colours keep one meaning; nothing blown out |
| `motion` | Anticipation, impact, a reaction in what is hit, and pauses |
| `layout` | No text over objects, even while the camera moves; one focal point per frame |
| `audio` | Hits land on the picture, there is a silence, there is a climax; neither harsh nor flat |
| `cta` | One action with a convincing reason |

## Passing

All of these must hold:

- no criterion below 3;
- an average of the eight scores of at least 4.0;
- `hook` and `story` each at least 4;
- the owner has watched the video, listened to it and approved the audio. This is one sitting after the scores pass. A task that pre-approves the storyboard does not waive it, because machine loudness checks cannot judge whether the mix sounds good.

Under `review-protocol`, each unmet threshold and a refused owner approval is an `S1` of the case "criterion unmet", naming the criterion, its score and the frames that earned it. Everything else follows the protocol's severities.

## Defects to owners

Every defect names its owner, its frame range and its evidence (a burst strip frame, an overview sheet frame, a log line).

| Symptom | Owner |
| --- | --- |
| Hard to follow, boring, missing the call to action, wrong six-part structure | `story` |
| Pretty but off the topic's emotion, blown out, contrast too low | `style` |
| Looks cheap, mismatched materials or lighting, broken diacritics or font | `asset` |
| Rushed or dragging, captions too fast to read, off the beat | `beat` |
| Stiff, text over objects, jerky camera, a black frame at a cut | `motion` |
| Dull or harsh music, pumping, music over the voice | `audio` |
| Black frames, a missing effect, wrong frame count | `render`: check the log first; when the log is clean, the owner is `motion` |

## Fix rounds

- **The cap is `review-protocol`'s.** One review plus at most 2 fix rounds, with fewer when there is no progress. At the cap the gate asks the owner with the residual findings. The cap is not raised here, because a shared protocol that drifts per workflow is exactly what the shared copy prevents.
- **What a fix node may do.** It may rework the owner's file and then re-run only the creative stages that depend on it, following the table in `revision-routing`:
  - a style fix re-runs motion and render;
  - a beats fix re-runs motion and audio together, then render;
  - a single-scene fix re-renders only that frame range and joins it with `-c copy`.
- **When to ask the owner instead.** A fix that would change what the owner approved goes to the owner first, as a question: the one idea, the six-part structure, the art direction preset, the rendering tier or the duration. The approval is what the owner agreed to; changing it silently is the owner's decision taken without the owner.
