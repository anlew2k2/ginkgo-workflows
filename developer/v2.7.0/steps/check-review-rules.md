# Review: rules

Judge whether the change follows the rules it is bound by. Stay on rules; the other checks cover the specification and the real run.

- **Repository rules:** every rule of its agent instructions, contribution guide and CI that the change touches — for example guardrails on secrets, migrations, layering, new packages or services, file size limits across both production and test files (unless the rule's owner exempted a file in the transcript), verification tiers, branch and commit conventions.
- **Mechanical rules:** run the repository's own deterministic commands for them (for example its size check, formatter check, migration invariant check) and cite each command with its output; measure directly only when the repository has none. A plan or step that narrowed, exempted or reinterpreted a rule without its owner's confirmation in the transcript is a `blocking` finding. Spend your judgment on the rules no command checks.
- **Contracts:** producers and consumers of every API, event, schema or configuration the change touches stay compatible, or the plan said how they change together.
- **Authority:** no irreversible or outward action was taken that the confirmed plan did not list; the run's log of outward actions matches the plan, and no action was performed twice.
- **Honesty and confidentiality:** no check, test or linter rule was weakened, skipped or deleted to pass; no secret or personal data in the code, tests, commits or results.
- **Traceability and evidence:** every acceptance criterion traces to slices, commits and evidence; the evidence is real and can be checked again; every decision has its source.
