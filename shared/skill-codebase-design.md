# Codebase design (fixed skill)

Applies to: the modules a change builds or touches — named in the plan, built in `do`, judged in the review.

Agents write code fast and so grow complexity fast; this skill gives `plan`, `do` and the review one vocabulary for the design, so the plan's design decisions and the review's findings mean the same thing.

- **Module:** anything with an interface and an implementation, at any scale. **Interface:** everything a caller must know — signature, invariants, ordering, error modes, configuration, performance. **Depth:** how much behaviour a caller or test gets per unit of interface it must learn; a deep module hides a lot behind a small interface, a shallow one is nearly as complex as what it wraps. **Seam:** where a module's interface lives, where behaviour can be swapped without editing in place. **Adapter:** what fills a seam.
- **The deletion test:** if deleting a module makes complexity vanish, it was a pass-through; if complexity reappears across its callers, it earns its keep.
- **The interface is the test surface.** Wanting to test past it means the module has the wrong shape.
- **A seam with one adapter is hypothetical.** Add a port or interface type when something really varies across it, usually production and test.
- How a module is tested follows its dependencies: in-process code directly through the interface; a database or cache with a real one in a container; an owned remote service through a port with an in-memory adapter; a third-party service through an injected port with a mock.

The specification names the modules built or changed and their interfaces in these terms, with test seams as high and as few as possible. When a deepened module's interface has tests, old tests of the shallow parts it absorbed are waste. Friction the review sees in code the change touches — one concept spread over many small modules, shallow interfaces, coupling across a seam, code untestable through its interface — is a deepening opportunity to report as `follow-up`, not work for this run.
