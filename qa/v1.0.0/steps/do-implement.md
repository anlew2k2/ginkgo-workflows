# Implement

Carry out the approved strategy in the run's clone: the tests, the exploratory charters and the defect reports.

## Input

The approved plan in the result of `plan`, the `work-item` and `tools` actions, `defect-report`, `skill-tdd` for writing tests, `skill-diagnosing-bugs` to minimise a defect's reproduction, the tool fixed skills the charters need, and the coding-convention fixed skills for the stacks the tests are written in. In a fix round, the findings the round names.

## Output

What the review reads:

- each slice with its commits; for every new or changed test, the evidence that it was seen red — against the pre-fix code, an older commit, or a seeded fault in a scratch worktree, reverted — and green on the head; tests that involve timing, rendering or concurrency run several times with the counts;
- each charter run: what was tried, with which tool and inputs, what held and what broke;
- the defect reports, each following `defect-report`, as files in the run folder, and for each defect the test that exposes it when the repository has a convention for known failures (an expected-failure or skip marker naming the defect); otherwise the reproduction stays in the report;
- the repository's verification for the touched tests; the work branch, head commit and where the clone is; deviations from the plan with the reason; follow-ups.

## Boundaries

Change tests, fixtures and test tooling only. When a test needs a product-code change to be possible (a missing seam), record it as a finding for the owner rather than making it. Seeded faults never reach a commit. Do not push. Leave nothing running that you started.
