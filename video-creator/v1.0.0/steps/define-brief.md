# Brief

Write the brief the storyboard is built from, and close the stage.

## Input

The result of `understand`, the transcript, the scenario's `guide.md`, and for a revision the base revision's `01-define.md`.

## Output

- Every revision first: the revision opened with `revise --from N --scope <scope>`, which carries the base brief and plan into the working files.
- A new video, or a revision of scope `define`: `01-define.md` in the project — message (one sentence), audience and their pain, hook, beats in the scenario's order with one line each, primary language, duration target — for a revision written over the carried brief, and for a new video the project created with `new-project`.
- Every case (a new video and a revision of scope `define`, `plan` or `do`): the `new-project` or `revise` command line recorded here for a rebuild (`video-contract`).
- A revision of scope `plan` or `do`: the base brief carried forward unchanged, and the stage closed `NO_OP` with the scope and the feedback items `plan` and `do` will act on.
- Later steps read this result, not the run folder, so it carries the brief in full.

## Boundaries

Ask only what blocks the run (`ask-human`); the storyboard approval shows the brief to the user.
