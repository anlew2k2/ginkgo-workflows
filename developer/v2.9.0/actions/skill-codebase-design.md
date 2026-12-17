# Codebase design (fixed skill)

Applies to: designing and judging the modules a change builds or touches — their interfaces, depth and seams — in `plan`, `do` and the code review. For the practice it covers, this fixed skill replaces any installed skill of the same kind.

Source: `codebase-design` with its deepening notes, and the survey idea of `improve-codebase-architecture`, from mattpocock/skills at commit 61703f8 (MIT licence, © Matt Pocock).

Agents speed up coding and so accelerate software entropy. Invest in the design every day: build **deep modules** — a lot of behaviour behind a small interface, placed at a clean seam, testable through that interface — for leverage to callers, locality to maintainers and testability for everyone.

## Vocabulary

Use these terms exactly; don't substitute "component", "service", "API" or "boundary".

- **Module:** anything with an interface and an implementation, at any scale: a function, type, package, or a slice across tiers.
- **Interface:** everything a caller must know to use the module correctly: the signature, but also invariants, ordering constraints, error modes, required configuration and performance characteristics.
- **Implementation:** the module's body of code.
- **Depth:** leverage at the interface: how much behaviour a caller or test can exercise per unit of interface it must learn. **Deep** means much behaviour behind a small interface; **shallow** means the interface is nearly as complex as the implementation.
- **Seam** (Michael Feathers): a place where behaviour can be altered without editing in that place; where a module's interface lives.
- **Adapter:** a concrete thing that satisfies an interface at a seam.
- **Leverage:** what callers get from depth. **Locality:** what maintainers get: change, bugs and verification concentrate in one place.

## Principles

- **Depth is a property of the interface, not the implementation.** A deep module may be built from small parts with **internal seams** for its own tests; they are not part of its interface.
- **The deletion test.** Imagine deleting the module. If complexity vanishes, it was a pass-through. If complexity reappears across its callers, it earns its keep.
- **The interface is the test surface.** Callers and tests cross the same seam. Wanting to test _past_ the interface means the module has the wrong shape.
- **One adapter means a hypothetical seam; two adapters mean a real one.** Don't add a seam (a port, an interface type) unless something actually varies across it, such as production and test.
- **Design for testability:** accept dependencies instead of creating them, return results instead of producing side effects, keep the surface small. When designing an interface, ask: can I reduce the methods, simplify the parameters, hide more inside?

## Dependencies of a module

How a module is tested across its seam depends on what it depends on: **in-process** code is tested through the interface directly; a **local-substitutable** dependency (a real database in a container) runs in the tests; a **remote but owned** service gets a port with a production adapter and an in-memory adapter; a **true external** service gets an injected port and a mock adapter in tests.

## In this workflow

- `plan`: the specification's implementation decisions name the modules built or changed and their interfaces in this vocabulary, and place the test seams as high as possible and as few as possible — ideally one.
- `do`: build to that shape. Replace, don't layer: when a deepened module's interface has tests, delete the old tests of the shallow parts it absorbed.
- Review: judge the change's design with the deletion test and these principles. Where the code the change touches shows friction (understanding one concept needs many small modules, a shallow interface, a pure function extracted for tests while the bugs hide in how it is called, coupling leaking across a seam, code untestable through its interface), report the **deepening opportunity** as a `follow-up` with its files, problem, proposed shape and benefit. It is a survey for the user, not work for this run.
