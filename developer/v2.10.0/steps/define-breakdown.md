# Breakdown

Decide whether the task goes on as one run; when it is too big, suggest a breakdown for the user to decide.

## Input

The result of `understand`, the transcript, and the `breakdown-criteria` action.

## Output

The size by the criteria, with the criterion that decides it, and one of:

- **S or M:** the clarified brief `plan` starts from (request, type, scope, authority found, open points, out of scope so far); the stage closes as passed.
- **L or XL:** a suggested breakdown by the criteria, with the reason for each boundary and, when one repository can deliver the scope, the option of one run with its cost and risk, put to the user. Work that must change more than one repository has no one-run option: when the user declines the split, the run finishes with that limit stated. When the user approves a breakdown: the breakdown written for the user (outcome first, the child briefs, the dependency order, and that only fully split leaf tasks start), ending with the **Split** block; the stage closes and the run finishes. When the user keeps one run: the brief for `plan`, recording that decision and the scope the user accepted for one run; the stage closes as passed.
- **Not needed, or blocked** by a rule or authority the user did not grant: the conclusion for the user with the evidence and the next step; the stage closes and the run finishes.

## Boundaries

Use what `understand` found; do not dig into the code. You suggest, the user decides, and the client creates the child tasks.
