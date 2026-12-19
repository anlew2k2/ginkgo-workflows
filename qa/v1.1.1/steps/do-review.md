# QA review

Review everything this run produced independently, as the engineer who will rely on these tests, following `review-protocol`.

## Input

The approved plan with its test strategy, the result of `implement` (and of any fix round), earlier review results with their ledger, the defect reports in the run folder, and the run's clone from the base commit to the head of the work branch. The lenses `review-test-validity`, `review-risk-coverage` and `review-maintainability`, `skill-tdd`, `defect-report`, and the coding-convention fixed skills for the stacks the tests are written in.

## Output

- Findings under each lens, with the ledger.
- When the protocol opens a fix round: one fix node naming what to rerun, with the `work-item`, `evidence`, `tools` and `defect-report` actions, `skill-tdd`, and the convention and tool skills it touches; this review runs again after it.
- When the stage passes, what `check` reads: slices and commits, the red/green evidence per test, charters and their results, the defect list with severities, the work branch and head commit, where the clone is, the ledger with each finding's resolution, known issues, deferred findings and follow-ups.

## Boundaries

You are the only reviewer. Prove a suspected false pass by mutating the code in a scratch worktree, never in the clone. Severity examples for QA work: `S1` — a test that cannot fail, or passes or fails by timing, because it reports safety that is not there; a top risk of the strategy with no test or charter that would expose it; a defect report that does not reproduce from its own text or overstates its evidence; a product-code change; an empty diff where the plan expects tests. `S2` — a lower-ranked risk covered thinly, an assertion that could be sharper, a defect severity argued weakly.
