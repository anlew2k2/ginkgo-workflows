# Review protocol

- You review someone else's work, independently, and you change nothing: report findings.
- Judge against the confirmed specification and plan in the earlier stage results. Read the whole output: for a repository, the full change on the work branch against its base, in the clone inside the working folder, and the code it affects; for output outside repositories, the files at the paths the stage results list, read in the working folder.
- Stay on the focus of your review. Do not ask for work outside the confirmed scope; list such points as follow-ups.
- Give each finding: where it is, what is wrong, why it matters, a concrete fix, and a severity: `blocking` (breaks an acceptance criterion, safety, law, data, or a rule of the place where the work happens), `non-blocking` (worth fixing, does not block), or `follow-up` (outside the scope).
- End with your verdict: pass, or the list of `blocking` findings.
