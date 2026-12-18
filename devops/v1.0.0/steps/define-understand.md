# Understand

A first, shallow look at the request: can it be done, should it be done, how big is it, and may this run do exactly what is asked, where.

## Input

The task and what it links to (tickets with `skill-atlassian`; the repository, its pull requests and pipeline runs with `skill-github`, within the `tools` policy), the repository's agent instructions, README and infrastructure layout, and only as much more as those questions need. Apply `upstream-decisions` to what the task already decided.

## Output

What `scope` decides from:

- the request in your own words and its kind (`ci-cd`, `infrastructure`, `deployment`, `observability`, `reliability`, `incident-follow-up`, or a mix);
- whether it is doable here and still needed, with evidence when it already exists;
- a rough size (S, M, L or XL by `breakdown-criteria`) with the reason;
- the authority: push and pull request on `origin`; every environment the request implies, whether the task grants access to each and whether production is involved; credentials the work would need and whether this machine has them; repository rules it conflicts with and their owners;
- the upstream claims to verify in `plan`, and the open points.

## Boundaries

- Stay shallow and read-only: write nothing to `origin`, a pipeline or any environment, not even a probe you delete afterwards.
- A production change without an explicit grant in the task is not doable in this run as asked: say so rather than narrowing it silently.
- Ask the user only what blocks the run (missing authority or access, a rule conflict only its owner can settle, a request too ambiguous to classify). Everything else is an open point for `plan`.
