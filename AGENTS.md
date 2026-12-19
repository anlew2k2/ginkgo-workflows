# AGENTS.md — ginkgo-workflows

Public content repository of Ginkgo workflows, served by GitHub Pages. It holds YAML and Markdown plus a single check script (`scripts/check.mjs`, one dependency: `yaml`). Keep it that way: no other code, tests or build tooling; extend the check script only when a rule really needs it, and keep it short. ginkgo-server and ginkgo-worker never import anything from here; the contract is the file format (spec v3 `workflows.md`, server `docs/protocol.md` §1).

## Layout

```
index.yaml                 registry: workflows: [{slug, current}]
versions.lock              <slug>/<version> sha256:<hex>, append-only
<slug>/<vX.Y.Z>/           README.md (first paragraph = description), index.yaml, stages/, steps/, actions/
shared/                    canonical shared actions (shared.yaml lists them); not a workflow, never served to runs
scripts/check.mjs          `pnpm check` (rules below), `pnpm lock` (append lock lines)
.github/workflows/pages.yml  check on push and pull request; publish to GitHub Pages from main after the check
```

## Rules

- A released version folder is immutable. A change is a new version: copy, edit, `pnpm lock`, `pnpm check`, commit; add it to the registry or switch `current` in a separate commit.
- Never edit or delete existing `versions.lock` lines; never delete a version.
- A version folder contains only `README.md`, `index.yaml` and the files `index.yaml` references, all `.md` or `.yaml`; the hash covers every such file in the folder.
- `index.yaml` holds structure only: stage and step ids, step types (`plan`, `task`, `synthesis`), `depends_on`, `actions`, instruction paths, and an optional step `session` (no `writes_code` since API 3.0). Each stage has exactly one `synthesis` and at most one `plan`. Every action referenced exists as `actions/<id>.md`.
- Shared actions (`shared/shared.yaml`: the review protocol, asking the user, evidence, delivery, experiments and the fixed skills) are written once in `shared/<id>.md`. Every current version that has `actions/<id>.md` holds an exact copy, and `pnpm check` fails on a difference, because silently drifting copies of one contract made the review protocol exist in five variants. To change one, edit `shared/`, then copy it into a new version of every role that uses it. Released versions that are not current are exempt, and so is a current version older than its workflow's `applies_from` in `shared/shared.yaml` (the first version that adopted `shared/`), so a rollback of `current` to an older version still passes the check; a workflow missing from `applies_from` is checked in every version.
- A `synthesis` step whose actions include `review-protocol` sets `session: fresh` (`pnpm check` enforces it): a review must judge the run's work independently.
- Workflow text is English, says what to do in that stage or step, and does not restate engine mechanics the worker's locked prompts cover (output JSON, push rules, branch names, placeholders). No `{{` anywhere in workflow files.
- Public repository: no secrets, tokens, internal hostnames or URLs, customer or personal names, real data.

## Sessions

Since API 3.2 the worker runs a run's steps in one agent session, so the agent keeps what it learned and does not read it again: `session: continue` is the default. Set `session: fresh` only on a step that must judge the run's work independently, such as a code review or a release review; its replan synthesis runs fresh too, while fix nodes continue in the run's session. A fresh session starts with the step's inputs alone, so write its instruction as if nothing was learned before. A version that uses `session` needs a server on API 3.2 or later.

## Writing instructions

Instructions orient a capable agent; they do not operate it. An instruction that scripts what a good agent would do anyway costs tokens and narrows its judgment.

- **Give what the agent cannot know:** the purpose of the stage or step and what its result is for; where its inputs come from and who reads its output; the boundaries it must not cross (authority, outward actions, repository rules and their owners); this workflow's own criteria and contracts (sizes, the Split block, severities, the coding conventions); and lessons from past runs, each with its reason.
- **Leave out what a capable engineer already knows:** how to read code, write tests, debug or review in general. Do not script the order of work, the tools or the commands, unless another step or the engine depends on it.
- **Respect the agent's decisions:** state the outcome and the constraints, and let the agent choose how. A different path that meets the outcome within the constraints is not a deviation to correct; the agent records its choice and the reason.
- **Hard rules need a reason:** a "never", "always" or number stays only for an invariant (safety, authority, data, a contract another step or the engine relies on) or a measured failure, and the text says why. Anything else is a default the agent may depart from with a stated reason.
- **Prefer intent to checklists:** one sentence of purpose over a list of steps. Delete an instruction when removing it would not change a good agent's result.
- **Write a step as Input and Output:** one sentence of purpose, then `## Input` (what the step starts from: the task, which earlier results, the transcript), `## Output` (what it must deliver, how the stage ends, and who reads it) and, when needed, `## Boundaries` (authority, what it must not do, lessons with their reasons). How to get from input to output is the agent's decision. Stage files say the stage's purpose and boundaries in the same spirit.

## Fixed skills

A fixed skill is an action that carries a body of practice every provider must apply the same way: coding conventions, test-first development, grilling. Its id starts with `skill-`.

- It is part of the workflow version: its full text lives in `actions/skill-<name>.md`, hashed and locked with the version. A run never resolves it from the skills installed with a provider, because those differ by provider and machine and change without a version.
- It opens with its scope (`Applies to:`), so the agent knows when it binds. It carries no source line: it is this workflow's text.
- It gives what the agent cannot know or easily gets wrong — this workflow's contracts, the pitfalls of a tool, lessons from past runs with their reasons — not general engineering a capable agent already knows, and it states defaults with their reasons rather than commands; a hard rule stays only for an invariant (authority, outward actions, secrets, data).
- Steps attach the fixed skills they need in `index.yaml`. A skill whose scope does not match the work (for example another language) is skipped. The repository's own rules come first where they keep correctness, safety and compatibility.
- A skill changes only in a new workflow version. Keep other actions for this workflow's contracts (evidence, asking the user, severities, the Split block, the review protocol).
- Commits: conventional messages; never push from an agent session.
