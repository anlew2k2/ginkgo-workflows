# Detail

Turn the chosen design into a plan with no black box. Read the specification, the result of `approach` and the transcript.

- **Slices**, numbered and in the order they will run, one at a time. Slices build and test; they never push, deliver or run the final verification: the final verification belongs to `check` and the push to `deliver.handover`. Each slice is a thin vertical tracer bullet through every layer it needs, verifiable on its own and small enough for one focused session. Prefactoring slices come first. Wide changes use expand, migrate, contract. For each slice:
  - **What to build:** the behaviour, end to end.
  - **Blocked by:** the slices it needs.
  - **Acceptance criteria:** the ones it serves, as a checklist.
  - **Test seam and tests:** the public interface the tests drive, and the behaviours to test, in order.
  - **Where:** the modules and areas it touches.
  - **Validation command:** the command that proves the slice (tests, type-check, lint).
- **Regression guards:** every acceptance criterion that says something stays unchanged gets a committed test when it is cheap, not only a live check; a new rule or set that runs parallel to an existing one gets a committed test of the invariant between them.
- **Repository rules:** Never narrow, exempt or reinterpret a repository rule (for example size limits for production or test files, verification tiers, migration rules); only the rule's owner can, and only with their confirmation in the transcript. When the work needs an exception, put it to the user as a question naming the rule and its owner. Mechanical rules (file size limits, formatting, migration invariants) are checked with the repository's own deterministic commands when it has them; name those commands in the validation of the slices they affect.
- **Traceability:** every slice serves at least one acceptance criterion; every criterion is served by at least one slice.
- **Verification:** for each acceptance criterion, how `check` will prove it: the repository's verification tier, the tests, and how the behaviour will be exercised for real (for example start the service and call the endpoint), with the evidence expected.
- **Git plan:** the repository and how it gets into the working folder (a clone or worktree there, never the user's checkout); the base branch and commit; the work branch name, following the repository's naming convention when defined or defaulting to a run-scoped branch (`ginkgo/<run-id>/<short-slug>`) otherwise; the commit convention; delivery by pushing that branch to `origin`. No pull request.
- **Irreversible and outward actions:** pushing the work branch, and anything else that reaches outside or cannot be undone (migrations against shared databases, messages, deployments), with the slice or step that performs it. The user's confirmation authorizes exactly these.
- **Risks:** each risk from the specification with its treatment.
- **Budget:** the expected effort of each slice.

Keep the plan proportionate to the change: a small, low-risk change needs a short plan. Write no "to be found out later" and no "depending on the situation": settle each such point now, or list it as a question for the confirmation.
