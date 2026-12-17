# Understand

A first, light look: what is the question, what decision does it serve, is it already answered, how big is it, and may this run do what answering it takes.

## Input

The task and what it links to (tickets with `skill-atlassian`, repositories with `skill-github`, within the `tools` policy), the agent instructions, README and glossary of the repositories it names, and only as much as those questions need.

## Output

What `scope` decides from:

- the question in your own words, the decision it serves and who makes it;
- whether it is already answered (an ADR, a document, the code), with the evidence;
- the scope and a size by `scope-criteria`, with the criterion that decides it;
- the authority: delivery (`delivery`), and what experiments would need (services, data, accounts, cost);
- the claims and decisions the task hands in that the answer would rest on (`upstream-decisions`), to verify in `plan`;
- the open points `plan` must settle.

## Boundaries

Stay shallow. Ask the user only what blocks the run; everything else is an open point for `plan`.
