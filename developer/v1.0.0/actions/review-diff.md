# Review the diff

Review the full diff from the base commit to the integration head, not only the latest step's changes.

1. Read the specification and its acceptance criteria first, then the diff file by file, then the code around it that the diff affects: callers, contracts, data, configuration.
2. Check correctness and edge cases; error handling; security (input validation, authorization, secret handling, injection); data safety and migrations; concurrency; performance on hot paths; tests that would fail if the behavior broke; readability and consistency with the repository's conventions; leftover debugging code or unrelated changes.
3. Record each finding with its file and line, its severity (high, medium or low), and a concrete fix.
