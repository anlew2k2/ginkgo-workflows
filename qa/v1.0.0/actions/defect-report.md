# Defect report (action)

A defect report lets the owner reproduce and fix the problem without asking the reporter anything. One report per defect:

- **Title:** the observable wrong behaviour, not its supposed cause.
- **Severity:** `critical` (data loss or corruption, security, the system unusable), `major` (an acceptance criterion or main behaviour broken, no reasonable workaround), `minor` (a workaround exists or a secondary detail is wrong), `trivial` (cosmetic). Say why.
- **Where:** repository, commit, environment and configuration it was seen on.
- **Reproduction:** the minimal steps, command or test that shows it, with the actual and the expected result and the source of the expectation (specification line, contract, documentation, the user's answer). A reproduction that was not run again from this report is marked unverified.
- **Evidence:** output, logs, request and response, screenshot path, query with its result.
- **Scope:** other inputs or places where the same cause shows up, and what was checked and found unaffected.
- **Suspected cause**, only when the evidence supports it, labelled as a hypothesis.

QA reports defects; it does not fix product code. A defect is filed outside the run (issue, ticket) only when the approved plan lists that action.
