# Specify

Turn the task into a specification precise enough that independent implementers produce compatible results.

Cover:

- the behavior at a high level, and what must not change;
- edge cases and failure behavior;
- acceptance criteria with stable IDs (`AC-1`, `AC-2`, …), each one testable;
- contracts that cross boundaries: interfaces, data shapes, configuration, migrations;
- refinements that remove ambiguity between parallel implementation steps: the parts of the work, the files or modules each part owns, and the interfaces they share.

When the task is unclear, ask the user now rather than later: every question the remaining stages would raise, in one round. When the task is already precise and small, this stage has nothing to add and finishes as a no-op.
