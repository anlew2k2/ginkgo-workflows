# Review plan

Plan the review in layers:

1. One read-only context step first: it collects the full diff from the base commit, the specification, the code affected beyond the diff (callers, contracts, data, configuration), and the checks to run.
2. Review-and-fix steps that depend on the context step and run in parallel, each with one focus (for example correctness and tests; security and data safety; design and readability) and its own set of files to fix. Give them the `review-diff`, `commit-convention` and `run-tests` actions.
3. When fixes are expected, a refactor step for the changed code that depends on the review steps.
