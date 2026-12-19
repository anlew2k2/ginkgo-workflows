# Understand

A first, shallow look at the request: what is under test and why, can it be done, should it be done, how big is it, and may this run do exactly what is asked.

## Input

The task and what it links to (tickets with `skill-atlassian`; the repository, its pull requests and CI with `skill-github`, within the `tools` policy), the repository's agent instructions, README, test layout and glossary, and only as much more as those questions need. Apply `upstream-decisions` to what the task already decided.

## Output

What `scope` decides from:

- the request in your own words and its kind (`strategy`, `regression`, `new-tests`, `exploratory`, `verify-change` of a branch or pull request, or a mix);
- the target: repository, base, and the branch or pull request under test; whether it exists and is reachable;
- whether it is still needed (for example the tests already exist), with evidence;
- a rough size (S, M, L or XL by `breakdown-criteria`) with the reason;
- the authority: push and pull request on `origin`; whether filing defects is granted; the environments it may exercise and whether they are shared; repository rules it conflicts with and their owners;
- the upstream claims to verify in `plan`, and the open points.

## Boundaries

- Stay shallow: do not run the suite or explore yet.
- Write nothing to `origin` or any shared system, not even a probe you delete afterwards.
- Ask the user only what blocks the run (missing access or authority, a rule conflict only its owner can settle, a request too ambiguous to classify). Everything else is an open point for `plan`.
