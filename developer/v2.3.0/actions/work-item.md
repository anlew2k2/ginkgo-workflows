# Work item

Carry out this piece of the confirmed plan in the run's clone of the repository.

- **Where.** Work only in the clone or worktree inside your working folder, on the work branch the plan names; never in the user's own checkouts. Push nothing: the branch is pushed only at handover.
- **Stay in scope.** Do only what this step says and what traces to its acceptance criteria. Record anything else worth doing as a follow-up, without doing it.
- **Small deviations.** When the planned way does not work but another way reaches the same acceptance criteria within the same scope, without any irreversible or outward action the plan does not list, take it and record the deviation with its reason.
- **Scope changes.** When the acceptance criteria cannot be met within the confirmed scope, or an action the plan does not list is needed, ask the user, explaining why; this is the only question allowed after the plan is confirmed.
- **Repository rules.** Follow its agent instructions, conventions, layering, size limits and verification; update the documentation, configuration examples and changelog that describe the behaviour you change.
- **Commits.** Commit each coherent change that builds and passes its tests, following the repository's commit convention (read it from its contribution guide and recent history); add no trailer, footer or watermark the repository does not use; no generated output, secrets or scratch files.
- **Local resources.** Name every container, database, port or temporary service you start after this run (for example with the run id), never reuse or touch another run's, and stop and remove what you started before you finish; say in your result what you created and removed.
- **Honesty.** Never weaken, skip or delete a test, check or linter rule to make it pass. Report a pre-existing failure with evidence that it also fails on the base commit.
- **Blocked.** When something blocks the work and you cannot solve it within the scope, fail with a report: what you did, what blocked you, what you tried, and what a new run would need.
