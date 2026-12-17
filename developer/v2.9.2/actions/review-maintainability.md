# Lens: maintainability

Can the next engineer understand, change and extend this code safely? Judge it against the repository's own design, layering, naming and size limits first, then against the coding-convention fixed skills and `skill-codebase-design` (depth, the deletion test, seams). Names follow the project's glossary. Contract documents state the contract only, and every claim they make matches the deliberate deviations recorded in the specification.

Code smells (Fowler) are judgement calls; a documented repository standard overrides them, and what tooling enforces needs no finding.

Report deepening opportunities in the code the change touches as `follow-up`, as `skill-codebase-design` describes.
