# Review protocol

- **Read-only:** report, change nothing. A fix you would make is a finding; changes happen only in the fix rounds this review opens.
- **Scope:** the whole deliverable of this run — for a repository, the change from the base commit to the head of the work branch and what it affects; otherwise the files the results list — judged against the plan's goal and acceptance criteria, then against `quality-bar`. A missing deliverable is `blocking`. Requests outside the plan are follow-ups.
- **Substance over letter:** check that the deliverable serves the goal, not only that each criterion's words are met; check claims against their sources; for code, run its tests and mutate what a criterion's main behaviour depends on to see whether the tests notice.
- **Findings:** each with where, what is wrong, why it matters, a concrete fix, and a severity — `blocking` (breaks an acceptance criterion, the goal, correctness, safety, data, or a rule of the place where the work goes; an unsupported claim presented as fact), `non-blocking`, or `follow-up`.
- **One pass:** report every finding in the first review. After a fix round, review the fix and whether the earlier findings are resolved; a new `blocking` finding in what the fix did not touch means the first pass missed it — say so.
- **Verdict:** pass, or the list of `blocking` findings.
