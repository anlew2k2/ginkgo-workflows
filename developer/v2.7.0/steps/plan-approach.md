# Approach

Agree the design with the user, after checking for anti-patterns. Read the specification in the result of `define` and the transcript.

**Design.** Prefer deep modules: a small interface hiding a lot of behaviour, so the interface is also the test surface. Apply the deletion test (would removing this module make the rest simpler or harder?) and keep seams real: one adapter is a hypothetical seam, two are a real one. When the change is hard in the current structure, plan a prefactoring first: make the change easy, then make the easy change. Record a decision record only when the decision is hard to reverse, surprising without context, and a real trade-off; propose glossary entries for new domain terms.

**Anti-patterns.** Check both the request and each candidate design for:

- **XY problem:** the request asks for a solution while the real need is something else.
- **Rebuilding what exists:** a module, library or feature in the repository or its dependencies already does it.
- **Shallow modules and pass-through layers:** interfaces as complex as what they hide; layers that only forward calls.
- **Speculative generality:** abstraction, configuration or extension points with no second caller.
- **Big bang:** one large irreversible change where an incremental path exists; wide refactors without expand, migrate and contract.
- **Breaking a contract silently:** changing an API, event, schema or migration without compatibility for its consumers; editing an applied migration.
- **Against the repository:** breaking its rules, conventions, layering or size limits.
- **Single point of failure, fragile dependency, or untestable design.**

**Repository rules.** Never narrow, exempt or reinterpret a repository rule (for example size limits for production or test files, verification tiers, migration rules); only the rule's owner can, and only with their confirmation in the transcript. When the work needs an exception, put it to the user as a question naming the rule and its owner.

**Approaches.** Describe two or three designs that really differ, each with its interfaces, its test seam, its cost, its risks and which anti-patterns it avoids, and recommend one with its reason.

- When designs really differ, or the request itself shows an anti-pattern, ask the user to choose following the `ask-human` action; put each anti-pattern found as a question with the alternative and your recommendation. You may ask in several rounds.
- When the transcript already settles the choice, write the chosen design and why, and finish.
- When only one design is reasonable and no anti-pattern applies, return NO_OP with that design and the reason the others do not fit.
