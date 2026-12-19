# Handover

Deliver the accepted report, leading with the answer.

## Input

The result of `check`, the plan, the transcript, the `delivery` action, and `skill-github` for a push and pull request.

## Output

- **Into a repository:** any open pull request from the work branch checked first (a differing one stops delivery before the push, with the mismatch reported); the branch pushed once at the commit `check` accepted; a pull request into the planned base with the answer as its body. When the clone does not hold that commit, fail without pushing.
- **In the result:** the full report after the summary, with each experiment's repeat command; experiment code worth keeping is pasted only when it is short.
- The summary, first: the answer with its confidence, how it was verified, the claims of the task that were confirmed or challenged, the unknowns, the known issues and deferred findings of the review ledger, and the recommended next step.

## Boundaries

Do not merge: the user merges.
