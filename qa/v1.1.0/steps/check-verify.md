# Verify

Prove, by running it, that the tests protect what the strategy says and that every defect report holds.

## Input

The approved plan and strategy, the result of `do`, the defect reports, the head of the work branch in the run's clone, and the `tools` action with the tool fixed skills the reproductions need.

## Output

- The repository's full test suite on the head and, for the failures, on the base commit, so new failures are told from old ones, with each command and result; the new tests run several times with the counts.
- Mutation sanity on the riskiest new tests: for each, a fault seeded in a scratch worktree and the test seen red, reverted afterwards.
- Every defect reproduced again from its report's own text, on the commit it names, marked `reproduced` or `not reproduced` with the evidence.
- Each acceptance criterion as `pass` or `fail` with its evidence. Each `fail`, new suite failure the baseline does not explain, test that never turns red and defect that does not reproduce goes to `release` as a finding.

## Boundaries

Do not edit the clone or commit; stop what you started. A check that fails because of its own fixture or environment is not a result: fix the check and run it again.
