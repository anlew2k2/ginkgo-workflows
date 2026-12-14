# Review: maintainability

Judge whether the next engineer can understand, change and extend this code safely.

- **Design:** deep modules with small interfaces; no pass-through layers or shallow wrappers; dependencies point the right way; the change follows the repository's layering and does not add abstraction without a second caller.
- **Code smells:** mysterious names, duplicated code, long functions, long parameter lists, global or shared mutable data, divergent change, shotgun surgery, feature envy, data clumps, primitive obsession, repeated switches, speculative generality.
- **Naming and language:** names say what things are in the domain's terms, consistently with the code and glossary.
- **Size and focus:** production and test files and functions within the repository's limits (unless the repository explicitly exempts tests), each with one responsibility.
- **Readability:** straightforward control flow, guard clauses over deep nesting, no clever tricks; comments explain why, not what.
- **Consistency:** the repository's conventions for errors, logging, configuration, tests and structure are followed rather than reinvented.
- **Changeability:** a likely next change touches few places; configuration and constants live where the repository keeps them; dead code and leftovers (debug output, commented-out code, TODOs without a follow-up) are gone.
- **Documentation:** public interfaces, behaviour changes and decisions are documented where the repository documents them. Contract documents state the contract only (coordination notes belong in the report), and every claim they make ("as browsers do", "RFC compliant") matches the deliberate deviations recorded in the specification.
