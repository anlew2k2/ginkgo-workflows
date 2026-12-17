# Understand

A first, light look: what must be designed and why, does a design already exist, how big is it, and may this run deliver it where the task expects.

## Input

The task and what it links to (a PRD, tickets with `skill-atlassian`, repositories with `skill-github`, within the `tools` policy), the agent instructions, README, glossary and ADRs of the repositories it names, and only as much of the code as those questions need.

## Output

What `scope` decides from:

- the design problem in your own words: what must change, for whom, and the requirements it starts from;
- whether a design or decision already covers it (an ADR, a spec, the code), with the evidence;
- the scope and a size by `scope-criteria`, with the criterion that decides it;
- the authority: delivery (`delivery`) and any other outward action;
- the claims and decisions the task hands in that the design would rest on (`upstream-decisions`), to verify in `plan`;
- the open points `plan` must settle.

## Boundaries

Stay shallow. Ask the user only what blocks the run; everything else is an open point for `plan`.
