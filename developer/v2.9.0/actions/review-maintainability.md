# Lens: maintainability

Can the next engineer understand, change and extend this code safely? Judge it against the repository's own design, layering, naming and size limits first, then against the coding-convention fixed skills and `skill-codebase-design` (depth, the deletion test, seams). Names follow the project's glossary. Contract documents state the contract only, and every claim they make matches the deliberate deviations recorded in the specification.

Beyond what the repository documents, look for these code smells (Fowler, _Refactoring_, ch. 3) in the diff. Each is a judgement call, never a hard violation; a documented repository standard overrides it; skip what tooling already enforces. Mysterious Name (rename it), Duplicated Code (extract the shared shape), Feature Envy (move the method to the data it envies), Data Clumps (bundle the fields into one type), Primitive Obsession (give the concept its own type), Repeated Switches (one map or polymorphism), Shotgun Surgery (gather what changes together), Divergent Change (split by reason to change), Speculative Generality (delete what the spec doesn't need), Message Chains (hide the walk behind one method), Middle Man (call the real target), Refused Bequest (composition over inheritance).

Report deepening opportunities in the code the change touches as `follow-up`, as `skill-codebase-design` describes.
