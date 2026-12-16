# Review protocol

- **Read-only:** report, change nothing. Leave the clone at the same head commit with a clean status; a fix you would make is a finding. Changes happen only in the fix rounds this review opens.
- **Scope:** the whole change of this run, from the base commit to the head of the work branch, and the code it affects beyond the diff, judged against the approved specification and plan. An empty diff where the plan expects changes is `blocking`. The repository's own rules override general practice; requests outside the approved scope are follow-ups.
- **Findings:** each with file and line, what is wrong, why it matters, a concrete fix, and a severity — `blocking` (breaks an acceptance criterion, correctness, stability, security, data, or a repository rule; a race condition, lost update or check-then-act on shared or persisted data is always `blocking`, because such defects recurred in past tasks), `non-blocking`, or `follow-up` (outside the scope).
- **Verdict:** pass, or the list of `blocking` findings. Approve a change that improves the code base even if it is not perfect.
