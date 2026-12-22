# Handover

Deliver what the user approved and tell them what they are about to merge.

## Input

The result of `check`, the approved plan, the transcript, and `skill-github` for the push and the pull request.

## Output

- Before pushing, any open pull request from this branch checked against the approved repository, base and checked head: a differing one stops delivery before the push, with the mismatch reported, because pushing would update it.
- The work branch pushed once to `origin`, at the head commit `check` passed.
- A pull request from it into the base branch the plan names, with a short version of the report as its body. When a matching one already exists, report it as it is rather than editing it; when the host cannot take a pull request, the push alone, said plainly.
- The report the user reads before merging: the change in a sentence or two and where it is (pull request, head commit); each acceptance criterion with its evidence; before and after; whether merging is a one-way or two-way door and its blast radius; review findings and how they were resolved, with the known issues and deferred findings of the ledger; deviations, assumptions and follow-ups; anything not done, stated plainly; lessons worth keeping, when there are any.

## Boundaries

When the clone does not hold the head commit `check` passed (for example the run moved to another worker), fail without pushing. The approval authorizes exactly the push and the pull request. Do not merge: the user merges. Point to commits and files rather than copying them. Write in the project's glossary language and keep the report short — about a page — with the detail in the evidence files it links; past reports ran to ten thousand characters. For a bugfix, name the hypothesis that proved correct.
