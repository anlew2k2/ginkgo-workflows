# Review: rules

Judge whether the change follows the rules it is bound by. Stay on rules; the other checks cover the specification and the real run.

- **Repository rules:** every rule of its agent instructions, contribution guide and CI that the change touches — for example guardrails on secrets, migrations, layering, new packages or services, file size limits across both production and test files (unless exempted), verification tiers, branch and commit conventions.
- **Contracts:** producers and consumers of every API, event, schema or configuration the change touches stay compatible, or the plan said how they change together.
- **Authority:** no irreversible or outward action was taken that the confirmed plan did not list; the run's log of outward actions matches the plan, and no action was performed twice.
- **Honesty and confidentiality:** no check, test or linter rule was weakened, skipped or deleted to pass; no secret or personal data in the code, tests, commits or results.
- **Traceability and evidence:** every acceptance criterion traces to slices, commits and evidence; the evidence is real and can be checked again; every decision has its source.
