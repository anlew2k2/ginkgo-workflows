# Review

Review the whole deliverable of this run independently, as the person who will receive it, following `review-protocol`.

## Input

The plan, the result of `produce` (and of any fix round), earlier review results with their ledger, and the deliverable itself — the files it lists, or the run's clone from the base commit to the head of the work branch. The `quality-bar` action, and the fixed skills that match the deliverable (for code: `skill-tdd`, `skill-codebase-design` and the coding conventions for its stacks).

## Output

- Findings against the goal and criteria and against `quality-bar`, with the ledger.
- When the protocol opens a fix round: one fix node with the `work-item`, `evidence` and `quality-bar` actions and the skills it needs; this review runs again after it.
- When the stage passes, what `check` reads: the deliverable and where it is, the evidence, the ledger with each finding's resolution, known issues, deferred findings and follow-ups.

## Boundaries

You are the only reviewer. Judge substance over letter: the deliverable serves the goal, not only each criterion's words; claims hold against their sources; for code, run its tests and mutate what a criterion's main behaviour depends on to see whether they notice, in a scratch worktree, never in the clone. Severity examples: `S1` — a missing deliverable; an unsupported claim presented as fact. `S2` — a gap in the quality bar's polish (consistency, leftovers, presentation).
