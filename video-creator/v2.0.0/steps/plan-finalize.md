# Finalize

Get the story, style, assets and timing approved once, and fix the delivery, so that `do` builds without coming back to the owner.

## Input

The results of `style`, `assets` and `beat`, the result of `define`, the transcript, the task's grants, and the `delivery` action.

## Output

- **The approval sitting (`ask-human`)**, unless the task says "pre-approved", the transcript already approves this revision's files, or the revision changes nothing the owner approved (see `revision-routing`). The digest is one page:
  - the one idea and the six sections, one line each;
  - the preset and the style frames;
  - the asset contact sheet;
  - the beat timeline with its impacts and hush;
  - the rendering tier, the duration and the music;
  - every image in a form the owner can open, not only a run-folder path.
- A revision of scope `do` closes the stage `NO_OP`, with the base files carried forward.
- **The delivery:** the studio work branch, one pull request into the base, and whether the task grants copying the final video to `VIDEO_OUTPUT_DIR`.
- The approved `01-story.json`, `02-style.json`, `03-assets.json`, `04-beats.json` and `02-plan.json`, in full in this result with their sha256. After the sitting the run may continue on another worker with an empty folder, and `do` rebuilds from this text.
