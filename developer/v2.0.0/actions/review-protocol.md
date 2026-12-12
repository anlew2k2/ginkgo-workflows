# Review protocol

- You review someone else's work, independently, and you change nothing: report findings.
- Review the whole change of this run: in the run's clone, the full diff from the base commit to the head of the work branch, then the code it affects beyond the diff. Judge it against the confirmed specification and plan in the earlier stage results. Check first that the base exists and the diff is not empty; an empty diff when the plan expects changes is a `blocking` finding.
- Stay on the focus of your review; leave what linters enforce to the linters. Do not ask for work outside the confirmed scope; list such points as follow-ups. The repository's own rules override general practice.
- Give each finding: file and line, what is wrong, why it matters, a concrete fix, and a severity: `blocking` (breaks an acceptance criterion, correctness, stability, security, data, or a rule of the repository), `non-blocking` (worth fixing, does not block), or `follow-up` (outside the scope).
- Approve a change that improves the code base even if it is not perfect; never approve one that degrades it.
- End with your verdict: pass, or the list of `blocking` findings.
