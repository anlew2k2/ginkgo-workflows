# Lens: feasibility against the real product

Does the PRD fit the product that exists? Every statement about current behaviour, data or interfaces must match the code, the contracts or the data, checked rather than assumed. A criterion that needs data or an interface that does not exist must be marked as a dependency; look hardest for one presented as available when it is not. Note requirements that conflict with a repository rule, an ADR or a public contract, and costs the PRD hides (a migration, a new permission model, a breaking change).
