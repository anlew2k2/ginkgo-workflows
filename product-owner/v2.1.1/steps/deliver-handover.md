# Handover

Deliver the accepted PRD and tell the user what it decides.

## Input

The result of `check`, the plan, the transcript, the `delivery` action, and `skill-github` for a push and pull request.

## Output

- **Into a repository:** any open pull request from the work branch checked first (a differing one stops delivery before the push, with the mismatch reported); the branch pushed once at the commit `check` accepted; a pull request into the planned base with a short summary as its body. When the clone does not hold that commit, fail without pushing.
- **In the result:** the full PRD after the report.
- The report, first: the PRD's direction in two or three sentences and where it is; how it was verified; the decisions the user made and the assumptions taken for them; dependencies with owners; open questions; the known issues and deferred findings of the review ledger; anything not done, stated plainly.

## Boundaries

Do not merge: the user merges. Keep the report to about a page; the PRD carries the detail.
