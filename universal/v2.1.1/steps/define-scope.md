# Scope

Decide whether the task goes on as one run; when it is too big, suggest a breakdown for the user to decide.

## Input

The result of `understand`, the transcript, and the `breakdown-criteria` action.

## Output

The size with the criterion that decides it, and one of:

- **S or M:** the clarified brief `plan` starts from (request, deliverable, authority found, upstream claims to verify, open points, out of scope so far); the stage closes as passed.
- **L or XL:** a suggested breakdown put to the user; an approved breakdown ends with the **Split** block and finishes the run; a kept single run goes to `plan` with that decision recorded.
- **Not needed, or blocked** by a rule or authority the user did not grant: the conclusion for the user with the evidence and the next step; the stage closes and the run finishes.

## Boundaries

You suggest, the user decides, and the client creates the child tasks.
