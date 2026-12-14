# Execute

Turn the confirmed plan in the result of `plan` into steps that build it, one at a time, then have it reviewed.

- **One step per slice**, in the plan's order. Each step depends on the one before it, so that only one runs at a time. Give each slice step the `work-item`, `slice-tdd` and `evidence` actions.
- **No delivery in a slice:** a slice step never pushes or delivers, even when the plan wrote it that way; leave out any push from its content (the push belongs to `deliver.handover`).
- **Content of a slice step:** copy the slice in full (what to build, acceptance criteria, test seam and tests, where, validation command) and add the repository rules, the Git plan and the constraints from the specification that apply. A step must be doable from its content and the stage results alone.
- **Code reviews** after the last slice, in proportion to risk. When the change is small (about 200 production lines or fewer) and alters no schema, migration, authentication, authorization, concurrency, data integrity, or public contract (passive documentation updates alone do not escalate), add one combined review step with the actions `review-protocol`, `review-correctness`, `review-maintainability` and `review-tests`. Otherwise add three reviews, each depending on every slice and none on another review: `review-correctness` with the actions `review-protocol` and `review-correctness`; `review-maintainability` with `review-protocol` and `review-maintainability`; `review-tests` with `review-protocol` and `review-tests`. Each reviews the whole change of this run against the confirmed specification and plan.

When an earlier stage concluded that the task is not needed, must be split, or already finished early, return NO_OP with that reason.
