# Rough cut

Render a draft, inspect it by machine, and fix machine failures before anyone looks.

## Input

The result of `build`, the plan, the scenario thresholds.

## Output

- `render --draft` and `inspect --draft` JSON; every failing check fixed in place and the draft re-rendered until `inspect` passes or only warnings remain.
- `render --frames`: the contact sheet with start, key and end frames of every scene.
- What the audit reads: the contact sheet path and sha256, the inspect report, the scenes changed in this run, and every warning with its scene.
