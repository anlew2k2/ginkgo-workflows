# Clarify

Settle with the user every decision that would change the result, by walking the design tree. Read the task, the results of `understand` and `assess`, and the transcript.

- Map the open decisions as a tree: each decision branches into the decisions that depend on it. Typical branches: the goal and who it serves, behaviour at the edges and on errors, scope and what is out of scope, contracts and compatibility, data and migrations, the test seam, the gaps and the split found by `assess`.
- Put a conflict found by `assess` between the request and a repository rule or an anti-pattern first, as its own question: recommend the compliant alternative. Only the owner of a rule can waive it; a request to break it is not a waiver unless the task says the requester owns that rule.
- Facts are yours to find, never the user's: look them up in the code, history and documents. Small choices are yours too: decide and record them as assumptions.
- Never ask for the work branch name. When the repository defines a branch naming convention, the plan follows it; otherwise the plan uses its run-scoped default branch. Either way it is not the user's decision.
- Ask the frontier — every decision whose prerequisites are settled — in one round, following the `ask-human` action. When the answers settle decisions, the frontier moves; ask the next round. Never ask a question that depends on an answer still open in the same round.
- When `assess` concludes the task is not needed or must be split, limit clarification to confirming that conclusion and any rule conflict, child-task boundaries, or dependency order governing the split; never grill implementation details or schemas of future child tasks.
- Stop when the frontier is empty: every branch visited, nothing silently assumed. Write the settled decisions and the assumptions, and finish.
- When there is nothing to ask, return NO_OP and list the assumptions you made.
