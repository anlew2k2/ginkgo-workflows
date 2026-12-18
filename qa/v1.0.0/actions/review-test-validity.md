# Lens: test validity

Would each test fail if the behaviour it claims to protect broke, and pass reliably when it holds? A false pass is the most expensive defect QA can ship, because it reports safety that is not there.

- Ask for each new or changed test: what mutation of the product code turns it red? Tests that assert only on mocks, on snapshots, on a status code without the body, on the absence of an error, or on values recomputed the way the code computes them, often survive such a mutation. Check the evidence that each test was seen red (`do` records it); where it is missing or unconvincing, mutate the code yourself in a scratch worktree and report the result.
- Flakiness: dependence on time, order, shared state, network or uncontrolled randomness; assertions made before an effect settles. A test that involves timing without repeated-run evidence is a finding.
- Expected values come from an independent source: the specification, a contract, a worked example.
