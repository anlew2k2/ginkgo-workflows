# Storyboard

Turn the brief into `02-plan.json` that passes `validate-plan`, and render it to stills the user can judge.

## Input

The result of `define`, the transcript, the scenario (`scenario.json`, `guide.md`, `rubric.md`), the studio's catalog and kit, and for a revision of scope `plan` the base plan and the feedback items.

## Output

- `02-plan.json` passing `validate-plan` (exit 0), with scene hashes written.
- One still per scene at its key frame (`render --stills`) and the storyboard contact sheet (`render --frames`), opened and looked at: a scene is not storyboarded until its still has been seen.
- For a revision of scope `plan`: only the entries the feedback reaches changed, `revise --diff` JSON listing changed and unchanged scenes, and whether scene count, order or message changed.
- For a revision of scope `do`: the base plan carried unchanged, no entry edited; `build` acts on the scenes the feedback items name.
- Bespoke scenes listed with their brief; they render as placeholder cards until `do` builds them.

## Boundaries

Fix budget and duration failures by rewriting or splitting scenes, never by raising a scenario budget: budgets are the scenario's contract with the kit.
