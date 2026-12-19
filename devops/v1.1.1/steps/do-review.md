# Infrastructure review

Review the whole change of this run independently, as the operator who will be paged for it, following `review-protocol`.

## Input

The approved change plan, the result of `implement` (and of any fix round), earlier review results with their ledger, the operational note, and the run's clone from the base commit to the head of the work branch. The lenses `review-security`, `review-reliability`, `review-operability` and `review-maintainability`, and the coding-convention fixed skills for any Go or Node.js code.

## Output

- Findings under each lens, with the ledger.
- When the protocol opens a fix round: one fix node naming the validation to rerun, with the `work-item`, `evidence`, `tools` and `operational-note` actions and the tool and convention skills it touches; this review runs again after it.
- When the stage passes, what `check` reads: slices and commits, validation results, deviations, the work branch and head commit, where the clone is, the ledger with each finding's resolution, known issues, deferred findings and follow-ups.

## Boundaries

You are the only reviewer. Run read-only validation (lint, plan, diff) yourself when the evidence of `implement` does not match the head you review; apply nothing. Severity examples for infrastructure: `S1` — a secret exposed; permissions, roles, network exposure or tokens wider than the work needs; a change that cannot be rolled back as the plan says; an apply that is not idempotent; an apply to an environment the plan does not list; an empty diff where the plan expects changes. `S2` — a log, metric or alert that would help diagnosis, a cost not stated, configuration that could be clearer.
