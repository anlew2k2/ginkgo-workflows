# Preflight

Check for blockers before anything is built. Read the plan in the result of `detail`. Check, do not change: nothing outside your working folder changes, and nothing is pushed.

- **Repository access:** `git ls-remote` on `origin`; clone it into your working folder if the plan needs a clone; check that pushing the work branch will be allowed without pushing, with `git push --dry-run` of a local branch only. Never write anything to the origin or any shared system in this step, not even a probe you delete afterwards.
- **Toolchain:** the language and tool versions the repository requires, and that its build, test, lint and type-check commands run.
- **Baseline:** run the repository's verification on the base commit and record what already fails, with evidence, so later failures can be told apart from pre-existing ones.
- **Services:** what the tests and the acceptance run need (for example a database for integration tests) and whether it is available. When an environment URL is unset, verify whether a local container runtime (such as Docker) can provide a disposable, run-scoped container with cleanup before escalating to the user.
- **Ethics and law:** personal data, licences of new dependencies, secrets, and the repository's policies.

Report each check with its evidence. For each check that fails, say whether the plan can avoid it (and how) or whether the user must decide or grant something at the confirmation. When the task changes no repository, return NO_OP with the reason.
