# Clarify

Learn the target well enough to rank its risks, and settle with the user every decision that changes the result, following `skill-grilling`.

## Input

The brief of `define`, the transcript, the code, contracts, documentation and existing tests of the target, its defect and change history, and the diff when the target is another run's change. The `tools` action and its tool fixed skills let you run the system and read its data for facts the code cannot give. Apply `upstream-decisions` to the claims the brief lists.

## Output

What `finalize` builds on: the risks you found with their evidence; what the existing tests cover and miss (run them on the base to know their state); the upstream claims verified, refuted or taken as given; the decisions (each with its choice and who made it — the user, or you as an assumption with the reason): for example which environments to exercise, whether defects are filed, the flakiness bar, how much exploratory time; what is out of scope.

## Boundaries

- Facts — what the code does, what the tests cover, how the system behaves when you run it locally — are yours to find, not the user's.
- A defect noticed now is recorded for `do` with its evidence; it is not a question unless it changes the scope.
- Exercise only what this run started or what the task names as safe to exercise; anything shared is read-only until the approved plan lists more.
