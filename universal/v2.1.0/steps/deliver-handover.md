# Handover

Deliver what the plan says and tell the user what they receive.

## Input

The result of `check`, the plan, the transcript, and `skill-github` when delivery is a push and a pull request.

## Output

- For a repository: before pushing, any open pull request from this branch checked against the planned repository, base and checked head (a differing one stops delivery); the work branch pushed once at the head `check` passed and a pull request into the base branch.
- Other outward actions exactly as the plan lists them, once each (check `actions.log` first).
- The report: the outcome in a sentence or two and where it is; each acceptance criterion with its evidence; the known issues and deferred findings of the review ledger; deviations, assumptions and follow-ups; anything not done, stated plainly. When the deliverable is not delivered anywhere else, include it in full in this result, because the run folder is deleted some days after the run.

## Boundaries

When the clone does not hold the head `check` passed, fail without pushing. Do not merge. Keep the report short apart from a deliverable included in full.
