# Grilling (fixed skill)

Applies to: settling the user's decisions in `plan` before the plan is approved. For the practice it covers, this fixed skill replaces any installed skill of the same kind.

Source: `grilling` from mattpocock/skills at commit 61703f8 (MIT licence, © Matt Pocock), adapted to asynchronous rounds: each round is one question to the user, answered later in the transcript.

Interview the user relentlessly until you reach a shared understanding. Map this as a **design tree**: every decision branches into the decisions that hang off it.

Work the tree in **rounds**. The **frontier** is every decision whose prerequisites are already settled: the questions you can ask _now_ without guessing at answers you haven't heard yet. Ask the whole frontier in one round: number each question and give your recommended answer, following the `ask-human` action. Then end the step and wait for the user's answers before the next round.

Word each question so "yes" accepts your recommended answer.

Each round the user answers reshapes the tree: settled decisions push the frontier outward and unblock questions that depended on them. Recompute the frontier and ask the next round. A question whose answer depends on another question still open in this round belongs to a _later_ round, not this one.

Finding _facts_ is your job, never the user's. When a frontier question needs a fact from the environment (the code, its history, its documents, a database or service the task lets you read), look it up yourself; don't ask the user for anything you could look up. The _decisions_ are the user's: put each to them and wait.

The session is done when the frontier is empty: every branch of the design tree visited, every fact looked up, nothing left silently assumed. The shared understanding is confirmed by the user's approval of the final plan in `finalize`; nothing is built before it.

Adopted for this workflow:

- A small choice that does not change the result is yours: record it as an assumption with the reason instead of asking. The work branch name is never the user's decision.
- Put a conflict between the request and a repository rule or a design anti-pattern first, with the compliant alternative as the recommendation: only the rule's owner can waive it.
- Recommend the smallest option that is consistent with how the repository already behaves, unless the request needs more; name the cost of a heavier option. In past runs the recommendation leaned to the strongest guarantee (a migration, a persisted state) when the repository's existing behaviour was enough.
- Use answers already in the transcript; do not ask again.
