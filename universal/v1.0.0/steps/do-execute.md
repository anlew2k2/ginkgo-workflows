# Execute

Turn the confirmed plan in the result of `plan` into steps that carry it out, one at a time.

- **One step per work item**, in the plan's order. Each step depends on the one before it, so that only one runs at a time, and also on every earlier step whose output it reads. Give each step the `work-item` and `evidence` actions.
- **Content of a step:** copy the work item in full (what, where, tool or method, output, acceptance criteria served) and add the conventions and constraints from the specification that apply to it. A step must be doable from its content and the stage results alone.
- **Repositories:** a work item that changes a repository writes code to that repository. Split an item that changes several repositories into one step per repository, in order.
- **Self-review**, after the last work item: one step per repository changed, which writes code to that repository, and one more step when work items produced output outside repositories, which depends on every one of those items and writes the final version of that output in full in its result. Each self-review step has the `quality-bar` and `evidence` actions and this goal: read the whole output of this task as its receiver will, and refine it until it is correct and polished, without adding features or changing the scope.

When an earlier stage concluded that the task is not needed or must be split, return NO_OP with that reason.
