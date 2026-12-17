# Clarify

Settle with the user every decision that changes the result, following the `skill-grilling` fixed skill.

## Input

The brief of `define`, the transcript, and the code, read as deep as the decisions need.

## Output

What `finalize` builds on: the decision tree (each decision, its choice, and who made it — the user, or you as an assumption with the reason), the facts it rests on with their evidence, and what is out of scope. When the depth shows the work is bigger than the scope `define` settled (L or XL by the `breakdown-criteria` action, and not already accepted by the user as one run), that conclusion with its evidence and a recommended breakdown, as a decision for the user: split, or keep one run when one repository can deliver it. Work found to need more than one repository is always this decision, whatever was accepted in `define`, because one run delivers one repository.

## Boundaries

- What the code, its history or its documents can answer is yours to answer, not the user's.
- For a bugfix, the output includes a reproduction, the root cause and every other place the same cause reaches: a past run proposed fixing one parameter while the same cause broke every other one. When reproducing needs access or data only the user has, ask for it.
