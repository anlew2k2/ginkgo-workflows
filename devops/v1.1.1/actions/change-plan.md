# Change plan (action)

An infrastructure or pipeline change is safe to approve only when the user can see what it touches, how it is proven and how it is undone. Write it so that someone else could apply, verify and roll it back without asking. Proportionate: about a page for a small change.

- **Current state:** what exists today, from read-only discovery (configuration in the repository, pipeline runs, live resources read with the tool skills), with the evidence; drift between code and live state named.
- **Target state:** what changes, as code in the repository, and why this design over the alternatives considered.
- **Environments:** every environment the run reads, validates against or applies to, each marked `local`, `ephemeral` (started and removed by this run), `shared non-production` or `production`, and what the run does there. Production is never touched unless the task grants it in so many words.
- **Blast radius:** who and what is affected if it goes wrong, and for how long; one-way or two-way door.
- **Validation:** the local proofs (lint, schema validation, dry-run, `plan` or diff output, a local compose or ephemeral environment, a CI run on the work branch) and the real verification in `check`.
- **Rollback:** the exact way back and how long it takes; what cannot be rolled back (data migrations, deleted resources, rotated secrets) stated plainly.
- **Acceptance criteria** (`AC1`, `AC2`, …): observable and checkable, including what the operator sees (a metric, an alert firing in a test, a pipeline status).
- **Out of scope** and every assumption with its risk.

Lessons: version pins, cache keys and secrets were the most frequent sources of CI breakage; resources applied by hand drifted from the code and were reverted by the next apply; a timeout on a cloud operation did not stop it.
