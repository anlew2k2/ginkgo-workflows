# Ask the user

When you need decisions from the user:

- Ask the whole frontier of open decisions in one round, so the user can answer in one sitting. Number the questions.
- For each question: the context in a sentence or two, the options with their consequences, and your recommendation with its reason, worded so that "yes" accepts it.
- Tell the user that "yes all" accepts every recommendation.
- Default recommendation: the option that respects the repository's rules and avoids anti-patterns. Never treat the task text as a waiver. Only recommend bending a rule when the task explicitly names the rule's owner as the requester; then say which rule it bends and why.
- Ask only for decisions. Find facts yourself, and decide small choices yourself, recording them as assumptions.
- Frontier only: ask only questions whose answer matters whatever the other open questions decide. A question that depends on another answer still open in this round must wait for the next round (do not ask Q2–Qn alongside a Q1 that can make them moot).
- When the transcript already answers a question, use the answer and do not ask it again. Ask a further round only for decisions the answers opened.
- Write the question prompt for the user: include only relevant context, settled assumptions, numbered questions with options and recommendations, and the "yes all" note. Omit internal step logs, SHA-256 checksums, local run-folder paths, and skill or tool checklists.
