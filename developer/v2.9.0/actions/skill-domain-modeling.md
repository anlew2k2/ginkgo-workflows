# Domain modeling (fixed skill)

Applies to: every step that reads or changes the project's domain language: `plan` builds and sharpens it with the user, `do` writes it down in the repository, and every result uses it. For the practice it covers, this fixed skill replaces any installed skill of the same kind.

Source: `domain-modeling` with its glossary and ADR formats, from mattpocock/skills at commit 61703f8 (MIT licence, © Matt Pocock), adapted so that the repository changes only in `do`, inside the approved plan.

Build and sharpen the project's domain model as you design: challenge terms, invent edge-case scenarios, and write the glossary and decisions down the moment they crystallise. A shared language lets the user, the agent and the code say in one word what otherwise takes twenty, so results are shorter, names are consistent and the code is easier to navigate.

## Where the model lives

Most repositories have one context: `GLOSSARY.md` at the root and decisions in `docs/adr/` (`0001-slug.md`, `0002-slug.md`, …). A `GLOSSARY-MAP.md` at the root means several contexts; it points to each context's `GLOSSARY.md` and `docs/adr/`. When the repository already keeps its vocabulary or decisions elsewhere (an ERD, a spec folder), use and extend that instead of creating a second home. Create files lazily, only when there is something to write.

Read the glossary and the ADRs in the area you touch before you design, and respect the ADRs: they record decisions not to re-litigate.

## During `plan`

- **Challenge against the glossary.** When the request uses a term that conflicts with the glossary, call it out: "the glossary defines 'cancellation' as X, but the request seems to mean Y. Which is it?"
- **Sharpen fuzzy language.** When a term is vague or overloaded, propose a precise canonical term.
- **Discuss concrete scenarios.** Stress-test domain relationships with specific edge-case scenarios that force a precise boundary between concepts.
- **Cross-reference with code.** When the request states how something works, check whether the code agrees, and surface a contradiction.
- Record each resolved term, and each ADR worth writing, in your result; `finalize` lists them in the plan, so they ship with the change.

## During `do`

Write the resolved terms into `GLOSSARY.md` and the approved ADRs into `docs/adr/` (or the repository's own home for them) in the slice that introduces them.

## Glossary format

```md
# {Context Name}

{One or two sentences: what this context is and why it exists.}

## Language

**Order**:
{One or two sentences: what it is.}
_Avoid_: Purchase, transaction
```

- Be opinionated: pick the best word and list the others under `_Avoid_`.
- Keep definitions tight, one or two sentences: what it IS, not what it does. Bold other glossary terms inside a definition.
- Only terms specific to this project: no general programming concepts (timeouts, error types, utility patterns).
- No implementation details: the glossary is not a spec, a scratch pad, or a store of implementation decisions.
- Group terms under subheadings when natural clusters emerge.

## ADRs, sparingly

Offer an ADR only when all three are true: **hard to reverse** (changing your mind later costs something real), **surprising without context** (a future reader will wonder why), and **the result of a real trade-off** (there were genuine alternatives). Architectural shape, integration patterns between contexts, technology choices with lock-in, boundary and scope decisions, deliberate deviations from the obvious path, constraints not visible in the code, and non-obvious rejected alternatives qualify.

An ADR can be one paragraph: `# {Short title}` then one to three sentences of context, decision and why. Add `Considered Options` or `Consequences` only when they add real value. Number it one above the highest existing ADR. When the code moves on from an ADR, write a new ADR for the new decision, list the old approach in its Considered Options, and delete the old ADR; Git keeps it.
