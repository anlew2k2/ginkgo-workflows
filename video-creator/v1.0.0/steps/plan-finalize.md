# Finalize

Get the storyboard approved once, and fix the delivery, so `do` builds without coming back to the user.

## Input

The result of `storyboard`, the brief, the transcript, the task's grants, and the `delivery` action.

## Output

- The approval sitting (`ask-human`) unless the task pre-approves the storyboard, the transcript already approves this revision's plan, or a revision of scope `plan` changes no scene count, order or message: a one-page digest with the message, the beats, each scene's text and layout, the duration, the music, and the storyboard contact sheet in a form the user can open, not only a run-folder path. A revision of scope `do` closes the stage `NO_OP` with the base plan carried forward.
- The delivery: the studio work branch, one pull request into the base, and whether the task grants copying the final video to `VIDEO_OUTPUT_DIR`.
- The approved `02-plan.json` in full in this result: after the sitting the run may continue on another worker with an empty run folder, and `do` rebuilds from this text.
