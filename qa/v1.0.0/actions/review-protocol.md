# Review protocol

- **Read-only:** report, change nothing. Leave the clone at the same head commit with a clean status; a fix you would make is a finding. Changes happen only in the fix rounds this review opens.
- **Scope:** everything this run produced — the test changes from the base commit to the head of the work branch, the exploratory results and the defect reports — judged against the approved test strategy and plan. An empty diff where the plan expects tests is `blocking`. The repository's own rules override general practice; requests outside the approved scope are follow-ups.
- **Findings:** each with file and line (or the report it concerns), what is wrong, why it matters, a concrete fix, and a severity — `blocking` (a test that cannot fail or fails by timing, a top risk of the strategy left uncovered, a defect report that does not reproduce or overstates its evidence, a product-code change, a broken repository rule), `non-blocking`, or `follow-up` (outside the scope).
- **One pass:** report every finding in the first review. A round costs a whole review plus a fix; in past runs each review round surfaced one gap that had been there from the start.
- **After a fix round:** review the fix's diff and whether the earlier findings are resolved, and widen only to what the fix touched. A new `blocking` finding in what the fix did not touch means the first pass missed it; say so.
- **Verdict:** pass, or the list of `blocking` findings.
