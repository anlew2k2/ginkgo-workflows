# Acceptance

Prove, by running it, that the change does what was originally asked. Work in the run's clone, on the head of the work branch.

- Run the repository's full verification for the change's risk tier (for example format, vet or lint, type-check, the whole test suite, and the integration tests the tier requires) and record each command with its result. Compare with the baseline recorded in `plan`: a failure that already existed is reported with that evidence; any new failure is a `blocking` finding.
- Exercise the behaviour for real, as the plan's verification says: build and start what needs to run, and drive each acceptance criterion through the real interface (an HTTP call, a command, a job), recording the commands and their outputs.
- For every input the change newly accepts, decodes or passes on, probe hostile values end to end against the real dependencies: invalid UTF-8, NUL bytes, maximum lengths and counts. A follow-up you could verify in about five minutes is verified now, not reported as unverified.
- For a bugfix, run the reproduction from the specification and show it now passes.
- Leave the clone as you found it: stop what you started, remove temporary data you created.

A check that fails because of its own fixture, script or environment is not a pass: fix the check and run it again until it really passes or really fails. Report each acceptance criterion as `pass` or `fail` with its evidence; each `fail` is a `blocking` finding, with what was observed against what was expected.
