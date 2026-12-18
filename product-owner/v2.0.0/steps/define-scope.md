# Scope

Decide whether the request goes on as one PRD; when it is too big, suggest a split for the user to decide.

## Input

The result of `understand`, the transcript, and the `scope-criteria` action.

## Output

The size with its deciding criterion, and one of:

- **S or M:** the clarified brief `plan` starts from (outcome, users, scope, authority and delivery found, upstream claims to verify, open points, out of scope so far); the stage closes as passed.
- **L or XL:** a suggested split with the reason for each boundary and the option of one PRD with its cost, put to the user. When the user approves a split: the split written for the user, ending with the **Split** block; the stage closes and the run finishes. When the user keeps one PRD: the brief for `plan`, recording that decision; the stage closes as passed.
- **Not needed, or blocked** (no access, authority the user did not grant): the conclusion for the user with the evidence and the next step; the stage closes and the run finishes.

## Boundaries

You suggest, the user decides, and the client creates the child tasks.
