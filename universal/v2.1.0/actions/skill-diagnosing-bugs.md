# Diagnosing bugs (fixed skill)

Applies to: bugfixes and performance regressions — the diagnosis in `plan` (`clarify`), the fix in `do`.

The diagnosis is done in `clarify`, so the plan the user approves rests on a confirmed cause, not a guess.

- **Feedback loop first.** Before reading code to build a theory, get one command that goes red on this bug: it drives the real path and asserts the user's exact symptom, gives the same verdict every run, and runs in seconds. A failing test, an HTTP script (`skill-hurl`), a browser script (`skill-browser`), a replayed trace, a fuzz or bisection loop all qualify. Its first run and output go in the result. For a flaky bug, raise the reproduction rate until it is debuggable. Without such a command, say what you tried and ask the user for an environment that reproduces it or a captured artifact.
- **Minimise** the scenario until every remaining element is load-bearing: it narrows the hypotheses and becomes the regression test.
- **Several hypotheses, each with a prediction** ("if X, changing Y makes it disappear") before testing any; a single hypothesis anchors on the first plausible idea. Probe one variable at a time; for performance, measure a baseline before changing anything.
- **Root cause and reach.** A past run proposed fixing one parameter while the same cause broke every other one: the plan names every place the cause reaches.
- **Regression test at a seam that reproduces the real call pattern.** When only a shallower seam exists, a test there gives false confidence; record the missing seam as a finding instead.
- **Clean up:** tag temporary debug logs with a unique prefix so one search removes them; name the confirmed hypothesis in the commit message and the report.
- Commands and outputs end up in results: redact secrets (`<REDACTED>`) and build loops against environment variables.
