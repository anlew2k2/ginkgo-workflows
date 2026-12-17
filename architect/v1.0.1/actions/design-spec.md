# Design specification (action)

The design tells implementers what to build and why, and lets a reviewer check every decision against its requirement. `developer` runs read it without the transcript, so it stands on its own. Proportionate: an S decision is an ADR and a few paragraphs; a small design is not padded to fill every heading.

Shape:

- **Context and problem:** what exists, what must change and why, with evidence from the code and the systems.
- **Requirements and quality attributes:** the functional requirements it serves (by their IDs when a PRD gives them) and the measurable qualities that drive the design — load, latency, availability, consistency, security, cost — with the numbers and where they come from.
- **Options and trade-offs:** the options a competent architect would weigh, including the smallest change that fits the existing design, each against the quality attributes; why the chosen one wins.
- **Design:** components and their responsibilities, in the vocabulary of `skill-codebase-design` (modules, interfaces, seams, depth); interactions for the main and failure paths.
- **Contracts:** each interface another component or team depends on (API, event, schema, file format), precise enough to implement both sides, with versioning and compatibility. A contract in a machine-readable format the repository already uses (OpenAPI, JSON Schema, SQL, protobuf) is written in it.
- **Data:** model, ownership, migrations, retention, and consistency between stores.
- **Failure modes:** what fails, how it is detected, what the system does, what the user sees; retries and idempotency; concurrency on shared state.
- **Security:** trust boundaries, authentication and authorisation, secrets, data exposure.
- **Operability:** observability, configuration, deployment and rollback, the one-way doors.
- **Testing strategy:** the seams to test at and what each catches; how the quality attributes will be measured.
- **ADRs:** one per decision that is hard to reverse, surprising, and the outcome of a real trade-off (`skill-domain-modeling`).
- **Implementation breakdown:** tasks a `developer` run can each deliver, sized and ordered by `breakdown-criteria` (S or M; an L only when it will be split again), each with its repository, goal, acceptance criteria, the contracts it owns or consumes, and `depends_on`. A task that needs another's code waits for that pull request to be merged; say so.
- **Risks, assumptions and open questions.**

Mark everything that does not exist yet as new; everything else names where it is.
