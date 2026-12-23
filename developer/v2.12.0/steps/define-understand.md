# Understand

A first, shallow look at the request: can it be done, should it be done, which repositories it changes, and may this run do exactly what is asked.

## Input

The task and what it links to, and `upstream.md` when the task depends on other tasks (read linked tickets with `skill-atlassian` and the repository and its pull requests with `skill-github`, within the `tools` policy), the repository's agent instructions, README and glossary, and only as much of the code tree as those four questions need.

## Output

What `brief` decides from:

- the request in your own words and its type (`feature`, `bugfix`, `refactor`, `chore`, `docs` or `investigation`);
- whether it is doable here and still needed, with evidence when the behaviour already exists;
- its scope and the repositories it must change — one run delivers one repository, so more than one ends the run in `brief`;
- the authority: access to `origin` and whether a branch can be pushed and a pull request opened, with any access problem diagnosed (`owner-defaults`); the outward actions the request implies and whether the task grants them; the repository rules it conflicts with and who owns each;
- the dependencies: for each task in `upstream.md`, what it delivered and whether that reached the base branch — a dependency's run ends when its pull request is open, so its code may not be merged yet;
- the decisions and facts the task hands in that the result rests on (`upstream-decisions`), to verify in `plan`;
- the open points `plan` must settle.

## Boundaries

- Stay shallow: `plan` reads the code in depth. Do not run the code or try a change.
- Write nothing to `origin` or any shared system, not even a probe you delete afterwards: a past run wrote and deleted a probe file in `origin`.
- A rule conflict is not yours to waive, and a request to break a rule is not a waiver unless the task says the requester owns the rule.
- Ask the user only what blocks the run (missing authority, access the run truly lacks after diagnosis, a rule conflict only its owner can settle, a request too ambiguous to classify). Everything else is an open point for `plan`.
