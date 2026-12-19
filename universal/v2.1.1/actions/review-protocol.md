# Review protocol

A review exists so that the reader of the deliverable does not build, decide or ship the wrong thing, and it must end: with a pass, or with the user's decision on what it could not close. Three of ten failed runs were review loops that never converged: every round a fresh reviewer re-read the whole deliverable and blocked on new gaps, often in text the last fix had added.

## Reviewing

- **Read-only:** report, change nothing — no edit, commit, apply, deploy or publish; leave any clone at the head you found, with a clean status. A fix you would make is a finding.
- **Against reality:** judge the deliverable against the approved plan and its acceptance criteria, the user's decisions in the transcript, and what it describes. Read the code, contracts, data and sources, not only the text: a reviewer who reads only the text approves fluent errors. The repository's own rules override general practice.
- **Lenses say where to look; only this protocol sets severity.** Report under each lens, so a lens with no findings is visibly reviewed. Approve a deliverable that serves its reader even if it is not perfect.

## Fixing

A fix node changes the deliverable, and only for the ids its content names: the smallest change per id, nothing the finding does not ask for. It reports each id as `fixed` with its evidence, or `disputed` with the evidence against the finding. The read-only rule above is the reviewer's, not the fixer's.

## Findings

A finding has an id `R<round>-<n>`, kept for life: the same root cause keeps its id in every later round. Rounds are numbered through the run (the check stage goes on from the do stage's last round), so an id never repeats within a run. A finding states `where` (file and line, or section), `claim`, `evidence`, `impact` on the reader, `fix`, `severity`, `status` and `origin` (`initial`, `fix-diff`, `regression` or `missed`).

**Severity** answers one question: would the reader build, decide or ship the wrong thing?

- `S1` blocks: an approved acceptance criterion not met; a claim that is false, or unsupported where the reader acts on it; a security, data-loss or irreversible risk; a decision that was the user's, taken without the user; a repository rule broken.
- `S2` should fix: fixed only when it is quick and clearly right, otherwise deferred.
- `S3` follow-up: outside the scope, or for later.

Every `S1` names in its `claim` which case above it is (criterion unmet, false or unsupported claim, security/data/irreversible, the user's decision, repository rule); a finding that fits none is `S2`. Completeness, wording, style, polish and edge-case matrices are `S2` at most, unless the gap is itself one of the `S1` cases above. A detail the next role settles in its own run without changing the outcome does not block, however precisely you can state it: a past run failed after three fix rounds on such findings, each fix adding text in which the next round found new gaps.

**Status:** `open` → `fixed` (by the fixer) → `verified` or `reopened`; `open` → `disputed` (by the fixer, with evidence) → `upheld` or `withdrawn` (with the reason); an `S2` or `S3` not fixed → `deferred`, which the handover lists; an `S1` the user accepts → `accepted`, a known issue. A `verified` or `withdrawn` id is not raised again unless new execution evidence — a failing test or run, not a new reading — shows an acceptance criterion unmet, a security risk or data loss; it is then `reopened` under its own id with that evidence. An `accepted` id stays accepted.

## Rounds

- **The first round of a stage** reviews the whole deliverable once and reports every finding, because each round costs a whole review plus a fix.
- **Later rounds** review only the `fixed`, `open`, `reopened` and `disputed` ids, the fix's diff, and the regressions it directly caused. Outside that, raise only a hard `S1` — an acceptance criterion unmet, security, data, or a false claim the deliverable rests on — with `origin: missed`.
- **Fix rounds:** only an `S1` opens one; quick `S2` fixes may join it. The replan has one fix node, with the `review-protocol` action, whose content names each finding it fixes with its id, where, evidence and expected fix, and the checks to rerun, because the node does not see your result.

## Ledger

Every review result carries the whole ledger in one fenced `yaml` block, so the next round and the check stage continue it instead of starting over (a later review receives the earlier review results among its inputs):

```yaml
round: 2
fix_rounds: 1   # used in this stage
findings:
  - {id: R1-1, severity: S1, status: verified, origin: initial, where: "", claim: "", evidence: "", impact: "", fix: "", note: ""}
```

A question to the user carries no ledger: keep it in a file in the run folder, and name each residual finding by id with its claim in the question. A waiting run can move to another worker, so that file may be gone when the answer comes: then rebuild the ledger from the earlier review results in your inputs and the question text, and look again only at the ids the question names.

## Ending the stage

- **Pass** only when every `S1` is `verified`, `withdrawn` or `accepted`; the `S2` and `S3` still open become `deferred`.
- **At most 2 fix rounds per stage**, and fewer on no progress: an `S1` reopened, or no fewer open `S1` (`open`, `reopened` or `upheld`) than in the previous round. New `S1` with `origin: missed` are counted apart and alone do not mean no progress.
- **At the cap, on no progress, or with no replan left,** do not return `FAILED`: ask the user following `ask-human` (`NEEDS_HUMAN`) — each residual `S1` with its id, claim, evidence and impact; the options — accept it as a known issue, one more fix round (only while a replan is left), or stop the run — and your recommendation.
- **Act only on the answer to your own question:** the one whose heading names this step (`## Question #<n> — <stage>.<this step>`) and that stands under `# This run` when the transcript lists earlier runs. An answer from an earlier run or to another step never settles a finding id, because ids restart in every run and every stage decides its own. With that answer, and without reviewing again: accepted findings close the stage as passed, listed as known issues; one more fix round replans one round, after which this section applies again; stop fails the stage with the report.
- **Fail** only when the user chose to stop, or the obstacle is outside the deliverable (access lost, an external system down). Reaching a cap is the user's decision, not a failure.

## Check stage

The check stage's review verifies the plan's deliverable criteria and the deliverable's claims against reality, from the verification step's evidence, and continues the do stage's ledger. It does not apply the do stage's lenses again: ids that review closed (`verified`, `withdrawn`, `accepted`) stay closed unless new execution evidence reopens them as above. A test failure that traces to an existing id is recorded under that id, not raised as a new finding; an `accepted` one stays accepted.
