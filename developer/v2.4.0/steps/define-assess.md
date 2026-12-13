# Assess

Judge the task from the task text and the result of `understand`.

- **Type:** one main type — `feature` (new or changed behaviour), `bugfix` (behaviour wrong today), `refactor` (structure changes, behaviour identical), `chore` (dependencies, configuration, build, CI), `docs`, or `investigation` (an answer, no repository change).
- **Risk:** the repository's own verification tier when it defines one; otherwise flag what raises risk: security, data and migrations, public contracts, new dependencies, concurrency.
- **Bug reproduction and reach:** for a bugfix, whether a deterministic, fast command that shows the defect can be run here (if not, what is missing); the root cause, as far as the facts show it; and every other place the same root cause reaches (other parameters, routes, callers, shared helpers, data). Prefer fixing at the shared seam when the cost is small; if you recommend a narrower fix, say what remains broken and record it as a follow-up.
- **Capability:** the toolchain, services (for example a database for integration tests), access and credentials the task needs, and which are available. For each gap, how it could be covered.
- **Size:** whether the change fits one run. Classify the brief as S (light change on an existing feature), M (new or changed flow for one feature), L (several features or a design-level change in one repo), or XL (several repos). When it clearly does not fit one run (L/XL, or an M that has a hard seam), propose a split into tasks that each deliver something useful, name the suggested size of each child, and which children should wait on which (for the client's `depends_on` graph). Do not create those child tasks yourself.
- **Fit with the rules:** check the request itself against the repository's rules (agent instructions, guardrails, decision records) and against design anti-patterns (XY problem, rebuilding what exists, speculative generality, pass-through layers, big-bang changes). A conflict is not yours to waive: name the rule or anti-pattern, the compliant alternative, and who owns the rule.
- **Need:** when the behaviour already exists or the task has no purpose any more, say so with the evidence.

Conclude with one of: can be done; can be done if the listed gaps are covered (each becomes a question for `clarify`); must be split (with the sized split and dependency order); not needed (with the evidence).
