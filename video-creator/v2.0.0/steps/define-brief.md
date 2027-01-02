# Brief (Story)

Write the Story: decide the one idea the video says and why a viewer stays to the end, as `01-story.json`, and close the stage.

## Input

The result of `understand`, the transcript, the topic's guide, `rules/story.md`, and for a revision the base revision's `01-story.json`.

## Output

- For every revision, first: the revision opened with `revise --from N --scope <scope>`.
- For a new video, or a revision of scope `define`: `01-story.json` valid against `story/1`, with:
  - **One idea** (`one_idea`); a second idea waits for another episode.
  - **Six sections** in this order: `hook` (about 10–15 %), `problem` (~20 %), `solution` (~15 %), `proof` (~30 %), `caveat` (~10 %), `cta` (~15 %). A video under 15 s may drop `caveat`.
  - **The hook** acts at frame 0 (no logo, greeting or slow fade from black) and opens a question without revealing the answer.
  - Each section carries its `action`, the picture that tells it, and at most two lines of `text`. A line that cannot be read aloud within its section is cut.
  - A technical concept becomes a character and a journey.
  - The `cta` asks for one action, with a reason tied to the next episode.
  - When numbers are illustrative: `data_is_illustrative: true`, and the section shows the literal "Số liệu minh họa" on screen. Real measurements are used when they exist.
  - The rendering tier, the emotion the style will follow, and the language.
- **The self-check before closing**, recorded in the result:
  - the `action` strings alone, with every `text` removed, still tell the whole story (the mute-text test);
  - the hook does not give away the solution;
  - all six sections are present, or five under 15 s.
- `01-define.md` written as a short brief derived from the story (`video-contract`).
- For every case (a new video, or a revision of scope `define`, `plan` or `do`): the `new-project` or `revise` command line recorded here for a rebuild (`video-contract`).
- For a revision of scope `plan` or `do`: the base story carried forward unchanged, and the stage closed `NO_OP` with the scope and the feedback items the later stages act on.
- Later steps read this result, not the run folder, so it carries `01-story.json` in full with its sha256.

## Boundaries

Ask only what blocks the run (`ask-human`); the approval in `plan` shows the story to the owner.
