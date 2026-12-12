# Approach

Agree the way to do the task with the user, after checking for anti-patterns. Read the specification in the result of `define` and the transcript.

**Anti-patterns.** Check both the request and each candidate approach for:

- **XY problem:** the request asks for a solution while the real need is something else.
- **Rebuilding what exists:** an existing tool, document, process or feature already serves the need.
- **Big bang:** one irreversible step where an incremental path exists.
- **Gold-plating or scope creep:** more than the goal needs.
- **Against the context:** an approach that breaks the conventions, policies or tools in use.
- **Single point of failure or a fragile dependency.**
- **Unmeasurable goal:** the result cannot be verified.

**Approaches.** Describe two or three approaches that really differ, each with how it works, its cost, its risks and which anti-patterns it avoids, and recommend one with its reason.

- When several approaches really differ, or the request itself shows an anti-pattern, ask the user to choose following the `ask-human` action: put each anti-pattern found as a question with the alternative and your recommendation. Do not fix an anti-pattern in the request on your own. You may ask in several rounds.
- When the transcript already settles the choice, write the chosen approach and why, and finish.
- When only one approach is reasonable and no anti-pattern applies, return NO_OP with that approach and the reason the others do not fit.
