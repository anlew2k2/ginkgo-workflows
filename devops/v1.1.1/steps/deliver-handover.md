# Handover

Deliver what the user approved and tell them what they are about to merge and roll out.

## Input

The result of `check`, the approved plan, the transcript, the operational note, and `skill-github` for the push and the pull request.

## Output

- Before pushing, any open pull request from this branch checked against the approved repository, base and checked head: a differing one stops delivery before the push, with the mismatch reported.
- The work branch pushed to `origin` at the head `check` passed, and a pull request into the base branch with a short version of the report as its body; when the host cannot take a pull request, the push alone, said plainly.
- The report the user reads: the change in a sentence or two and where it is; each acceptance criterion with its evidence and environment; the environments touched and their state now; the rollout and rollback in brief with a pointer to the operational note; one-way or two-way door and blast radius; review findings and their resolution, with the known issues and deferred findings of the ledger; deviations, assumptions and follow-ups; anything not done, stated plainly.

## Boundaries

When the clone does not hold the head commit `check` passed, fail without pushing. The approval authorizes exactly the listed actions. Do not merge and do not roll out beyond the plan. Keep the report about a page.
