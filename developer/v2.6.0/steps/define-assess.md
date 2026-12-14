# Assess

Judge the task from the task text and the result of `understand`.

- **Type:** one main type — `feature` (new or changed behaviour), `bugfix` (behaviour wrong today), `refactor` (structure changes, behaviour identical), `chore` (dependencies, configuration, build, CI), `docs`, or `investigation` (an answer, no repository change).
- **Risk:** the repository's own verification tier when it defines one; otherwise flag what raises risk: security, data and migrations, public contracts, new dependencies, concurrency.
- **Bug reproduction and reach:** for a bugfix, whether a deterministic, fast command that shows the defect can be run here (if not, what is missing); the root cause, as far as the facts show it; and every other place the same root cause reaches (other parameters, routes, callers, shared helpers, data). Prefer fixing at the shared seam when the cost is small; if you recommend a narrower fix, say what remains broken and record it as a follow-up.
- **Capability:** the toolchain, services (for example a database for integration tests), access and credentials the task needs, and which are available. When a required service lacks an environment connection string, check whether a local container runtime is available to run a disposable, run-scoped instance before treating it as a gap.
- **Size:** classify the brief from the top down — XL, then L, then M, then S — and never size it down while a criterion of a larger size holds. State which criterion decided the size.
  - **XL:** at least 2 repositories to change, or one repository with at least 2 independently accepted L-sized epics (or an estimate of 9 or more M/S tasks). Must split into 2–8 L tasks.
  - **L:** one repository with at least 2 independent delivery streams, a design seam that touches at least 2 streams, more than 7 slices, or an M with a hard seam that must be delivered separately. Size L => must split, into 2–6 (at most 8) M/S tasks.
  - **M:** one repository, one coherent delivery, 1–7 slices, at most one high-risk area and at most one migration, beyond the limits of S. Do not split. A hard seam that must be delivered separately makes it L: reclassify before splitting.
  - **S:** one repository, a light change to existing behaviour, at most 2 slices and about 200 production lines, low risk (no schema, migration, auth, concurrency, data-integrity or public-contract change). Do not split.
- **Split rules:** one level at a time. XL splits into L tasks only and L into M/S tasks only; never XL straight into M/S, never children of mixed sizes. When a branch of an XL is not L-sized, merge scopes or size the parent down to L. A single child is valid only when the task being split is itself a small L branch of an XL tree.
  - **XL → L hand-off:** each L child holds only its repository or epic scope, goal, the contract it owns or consumes, epic-level acceptance criteria, out of scope, and its dependencies with contracts first. Never M/S lists, slices, schemas or internal design: each L is split in its own run. L children that depend on other L children are split later, once those are done.
  - **L → M/S hand-off:** the prefactor or shared-seam child comes first; the graph is shallow and wide (a critical path of at most 3 tasks) and children that do not touch the same hot files do not depend on each other, so they can run in parallel. Each child brief stands alone: repository, base, acceptance criteria, verification tier and the artifacts it takes from its dependencies, without the parent's internal detail.
  - Do not create the child tasks yourself; the client creates them.
- **Fit with the rules:** check the request itself against the repository's rules (agent instructions, guardrails, decision records) and against design anti-patterns (XY problem, rebuilding what exists, speculative generality, pass-through layers, big-bang changes). A conflict is not yours to waive: name the rule or anti-pattern, the compliant alternative, and who owns the rule.
- **Need:** when the behaviour already exists or the task has no purpose any more, say so with the evidence.

Conclude with one of: can be done; can be done if the listed gaps are covered (each becomes a question for `clarify`); must be split (with the sized split and dependency order); read-only investigation deliverable in `define` (no repository change or multi-step experiment needed); not needed (with the evidence).

When the conclusion is must be split, add a section titled **Split** holding one fenced `json` block, before the end of your result, in this shape:

```json
{"split": {"parent_size": "L", "children": [{"id": "shared-seam", "title": "Extract the shared seam", "size": "M", "depends_on": []}, {"id": "feature-a", "title": "Feature A on the seam", "size": "S", "depends_on": ["shared-seam"]}]}}
```

`parent_size` is `L` or `XL`; each child has a short unique `id` (lowercase letters, digits and hyphens), a `title`, its `size`, and `depends_on` naming only sibling ids.
