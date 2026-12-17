# Review protocol

- **Read-only:** report, change nothing — no apply, no deploy, no pipeline you were not asked to run. Leave the clone at the same head commit with a clean status; a fix you would make is a finding. Changes happen only in the fix rounds this review opens.
- **Scope:** the whole change of this run, from the base commit to the head of the work branch, the operational note, and what the change affects beyond the diff (pipelines that consume it, environments that apply it), judged against the approved change plan. An empty diff where the plan expects changes is `blocking`. The repository's own rules override general practice; requests outside the approved scope are follow-ups.
- **Findings:** each with file and line, what is wrong, why it matters, a concrete fix, and a severity — `blocking` (breaks an acceptance criterion, exposes a secret, widens access beyond need, cannot be rolled back as the plan says, is not idempotent, applies to an environment the plan does not list, or breaks a repository rule), `non-blocking`, or `follow-up` (outside the scope).
- **One pass:** report every finding in the first review; a round costs a whole review plus a fix.
- **After a fix round:** review the fix's diff and whether the earlier findings are resolved, and widen only to what the fix touched. A new `blocking` finding in what the fix did not touch means the first pass missed it; say so.
- **Verdict:** pass, or the list of `blocking` findings.
