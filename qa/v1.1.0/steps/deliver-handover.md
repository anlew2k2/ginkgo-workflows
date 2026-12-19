# Handover

Deliver what the user approved and tell them what the tests now protect and what is broken.

## Input

The result of `check`, the approved plan, the transcript, the defect reports, and `skill-github` for the push, the pull request and any filing.

## Output

- Before pushing, any open pull request from this branch checked against the approved repository, base and checked head: a differing one stops delivery before the push, with the mismatch reported.
- When the run changed tests: the work branch pushed once to `origin` at the head `check` passed, and a pull request into the base branch with a short version of the report as its body; when the host cannot take a pull request, the push alone, said plainly.
- Each defect filed only where the approved plan lists it, once (check `actions.log` and the tracker for an existing filing first).
- The report the user reads: the outcome in a sentence or two and where it is; the top risks and how each is now covered or why not; each acceptance criterion with its evidence; the defects, most severe first, each with its one-line reproduction and where its full report is (filed issue, or the report included in full in this result when nothing was filed, because the run folder is deleted some days after the run); what was explored and found working; the known issues and deferred findings of the review ledger; deviations, assumptions and follow-ups; anything not done, stated plainly.

## Boundaries

When the clone does not hold the head commit `check` passed, fail without pushing. The approval authorizes exactly the listed actions. Do not merge. Keep the report about a page plus the defect reports.
