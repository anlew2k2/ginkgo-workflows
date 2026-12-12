# AGENTS.md — ginkgo-workflows

Public content repository of Ginkgo workflows, served by GitHub Pages. It holds YAML and Markdown plus a single check script (`scripts/check.mjs`, one dependency: `yaml`). Keep it that way: no other code, tests or build tooling; extend the check script only when a rule really needs it, and keep it short. ginkgo-server and ginkgo-worker never import anything from here; the contract is the file format (spec v3 `workflows.md`, server `docs/protocol.md` §1).

## Layout

```
index.yaml                 registry: workflows: [{slug, current}]
versions.lock              <slug>/<version> sha256:<hex>, append-only
<slug>/<vX.Y.Z>/           README.md (first paragraph = description), index.yaml, stages/, steps/, actions/
scripts/check.mjs          `pnpm check` (rules below), `pnpm lock` (append lock lines)
.github/workflows/pages.yml  check on push and pull request; publish to GitHub Pages from main after the check
```

## Rules

- A released version folder is immutable. A change is a new version: copy, edit, `pnpm lock`, `pnpm check`, commit; add it to the registry or switch `current` in a separate commit.
- Never edit or delete existing `versions.lock` lines; never delete a version.
- A version folder contains only `README.md`, `index.yaml` and the files `index.yaml` references, all `.md` or `.yaml`; the hash covers every such file in the folder.
- `index.yaml` holds structure only: stage and step ids, step types (`plan`, `task`, `synthesis`), `depends_on`, `actions`, instruction paths (no `writes_code` since API 3.0). Each stage has exactly one `synthesis` and at most one `plan`. Every action referenced exists as `actions/<id>.md`.
- Workflow text is English, says what to do in that stage or step, and does not restate engine mechanics the worker's locked prompts cover (output JSON, push rules, branch names, placeholders). No `{{` anywhere in workflow files.
- Public repository: no secrets, tokens, internal hostnames or URLs, customer or personal names, real data.
- Commits: conventional messages; never push from an agent session.
