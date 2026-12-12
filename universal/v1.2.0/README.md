# Universal

Takes any task, in any role, through five fixed stages (define, plan, do, check, deliver): every question to the user comes first and ends in one confirmation of a complete plan, then the work runs to a reviewed delivery without asking again. It is the reference workflow that role workflows clone and adapt, and the fallback for tasks no role workflow covers.

## Stages

1. `define` — understand what the user wants: `understand`, `assess`, `clarify` (asks the user), `specify`, `close`.
2. `plan` — leave no black box: `approach` (asks the user), `detail`, `preflight`, `close` (the user confirms the complete plan).
3. `do` — carry out the confirmed plan: `execute` (one step per work item, then a self-review), `close`.
4. `check` — independent read-only reviews: `review-spec`, `review-quality`, `review-compliance` (each on its own, without the others' findings), `close` (up to five fix rounds).
5. `deliver` — hand over and report: `handover`, `report`, `close`.

Every step runs, in order; a step that does not apply returns NO_OP with its reason. Everything runs one step at a time.

## Asking the user

The user is asked only before the plan is confirmed: in `clarify`, in `approach`, and at the confirmation in `plan.close`, which always happens. After the confirmation nothing is asked again, unless the confirmed scope must change. A problem that cannot be solved within the confirmed scope ends the run as failed, with a report.

## Repositories

Ginkgo does no Git. When the task changes a repository, the steps do it themselves: in a clone or worktree inside the run's working folder, on a branch that follows the repository's conventions, delivered by push or pull request as the confirmed plan lists.

## Output

Steps hand each other paths, not content: output is kept as files in the run's working folder and results list their paths and checksums. Only the final report may carry the output itself, when the plan delivers it that way.

## Actions

- `ask-human` — one round of numbered questions with options and a recommendation; "yes all" accepts every recommendation.
- `evidence` — what counts as evidence.
- `work-item` — how to carry out one work item of the confirmed plan.
- `quality-bar` — what correct and polished output means.
- `review-protocol` — how independent reviewers review and grade findings.
