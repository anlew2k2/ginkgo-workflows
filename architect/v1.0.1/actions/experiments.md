# Experiments (action)

An experiment answers a question that reading cannot: does it work, how fast, how big, what breaks.

- Throwaway code and data live only in the run folder; nothing is written to a repository or a shared system unless the plan grants it. Containers and services the experiment starts are named after the run and removed before the step ends.
- Decide what result would change the answer before running it, so the experiment is not read to fit the expectation.
- Measure under stated conditions (versions, sizes, hardware, warm or cold), at more than one size when scale matters, and repeat what varies between runs. Report the spread, not only the best number.
- Keep the command or script that repeats it, so `check` can run it again.
- A failed or inconclusive experiment is a finding too; report it as it is.
