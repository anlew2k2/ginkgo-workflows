# Code review

Review the whole change of this run independently, as its future owner, following `review-protocol`.

## Input

The approved plan, the result of `implement` (and of any fix round), earlier review results with their ledger, and the run's clone from the base commit to the head of the work branch. The lenses `review-correctness`, `review-tests` and `review-maintainability`, the fixed skills `skill-tdd`, `skill-codebase-design` and `skill-gopls` for Go code, and the coding-convention fixed skills for the stacks the change touches. The glossary and ADRs of the repository.

## Output

- Findings under each lens — correctness and stability against the specification, tests, maintainability with design and smells, conventions — with the ledger; the deepening opportunities in the code the change touches as `S3`.
- When the protocol opens a fix round: one fix node with the `work-item`, `evidence` and `tools` actions, `skill-tdd`, `skill-codebase-design`, and the convention and tool skills it touches, naming the tests to rerun; this review runs again after it.
- When the stage passes, what `check` reads: slices and commits, verification results, deviations, the work branch and head commit, where the clone is, the ledger with each finding's resolution, known issues, deferred findings and follow-ups.

## Boundaries

You are the only code reviewer. Reuse the test evidence of `implement` when it matches the head you review. Severity examples for code: `S1` — the main behaviour of an acceptance criterion without a test that fails when it breaks; a test that passes or fails by timing; an empty diff where the plan expects changes; a race, lost update or check-then-act on shared or persisted data, because such defects recurred in past tasks. `S2` — a secondary detail without its own test (an optional field, one more input variant), a smell, a name.
