# Verify plan

Plan verification steps from the acceptance criteria and the repository's checks: the full test suite, the build, lint and type checks, and targeted end-to-end or manual scenarios for behavior the tests do not cover. Run independent checks in parallel and give these steps the `run-tests` action.

A step that finds a failure fixes it within its scope, with the `commit-convention` action, and runs the check again.
