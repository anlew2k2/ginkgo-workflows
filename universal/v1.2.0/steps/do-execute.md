# Execute

Turn the confirmed plan in the result of `plan` into steps that carry it out, one at a time.

- **One step per work item**, in the plan's order. Each step depends on the one before it, so that only one runs at a time, and also on every earlier step whose output it reads. Give each step the `work-item` and `evidence` actions.
- **Content of a step:** copy the work item in full (what, where, tool or method, output, acceptance criteria served) and add the conventions and constraints from the specification that apply to it. A step must be doable from its content and the stage results alone.
- **Repositories:** a work item that changes a repository works in that repository's clone or worktree inside the working folder, on the branch the plan names, and commits there following the repository's conventions.
- **Self-review**, after the last work item: one step that depends on every work item, with the `quality-bar` and `evidence` actions and this goal: read the whole output of this task as its receiver will (the changes in each repository and the output outside repositories), refine it until it is correct and polished, without adding features or changing the scope, and list in its result the path and SHA-256 checksum of every final file of the output outside repositories.

When an earlier stage concluded that the task is not needed or must be split, return NO_OP with that reason.
