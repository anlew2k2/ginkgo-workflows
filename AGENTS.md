# AGENTS.md — ginkgo-workflows

Public content repository of Ginkgo workflows, served by GitHub Pages. ginkgo-server and ginkgo-worker never import code from here; the contract is the file format (spec v3 `workflows.md`, server `docs/protocol.md` §1).

## Commands

| Command | Does |
| --- | --- |
| `pnpm check` | typecheck + lint (oxlint type-aware) + format check + size check + import check + unit tests + content check. Keep it green. |
| `pnpm format` | Prettier (`.prettierrc.json`, width 160), `.ts` files only; workflow content (Markdown, YAML) is never formatted, because published versions are hashed. |
| `pnpm check:content [--base <ref>]` | Content rules only (`scripts/check.ts`). Base for the append-only lock check: `--base`, else `CHECK_BASE`, else `HEAD` and `HEAD~1`. |
| `pnpm lock` | Append `versions.lock` lines for versions not locked yet; refuses versions that break a rule. |
| `pnpm hash <slug> <version>` | Print a version's `sha256:` content hash. |
| `pnpm serve` | Serve the publishable tree on `PORT` (4300) / `HOST` (127.0.0.1). |
| `pnpm build:site` | Copy the publishable tree into `_site/` (gitignored). |

Node ≥ 24 runs the TypeScript directly (type stripping); there is no build step.

## Layout

```
index.yaml                 registry: workflows: [{slug, current}]
versions.lock              <slug>/<version> sha256:<hex>, append-only
<slug>/<vX.Y.Z>/           README.md (first paragraph = description), index.yaml, stages/, steps/, actions/
scripts/*.ts               command entry points
scripts/lib/core/          pure formats and rules (imports only core, yaml, node:crypto)
scripts/lib/io/            file system and Git reads
scripts/lib/app/           use cases: check, lock, publish, serve, build
test/                      vitest; fixture trees are written to temp folders by test/helpers/fixture.ts
.github/workflows/pages.yml  check on push/PR, deploy Pages from main
```

## Rules

- A released version folder is immutable. Change = copy to a new version, `pnpm lock`, commit; switch `current` in a separate commit (WF22).
- Never edit existing `versions.lock` lines; never delete a version.
- Workflow text is English, says what to do in that stage or step, and does not restate engine mechanics the worker's locked prompts cover (output JSON, push rules, branch names, placeholders). No `{{` anywhere in workflow files.
- Public repository: no secrets, tokens, internal hostnames or URLs, customer or personal names, real data.
- Code: TypeScript strict, ESM, `.ts` relative imports, no enums/namespaces/parameter properties, no `any`, decode external data at boundaries, wrap errors with `{ cause }`. Files ≤ 512 lines. Exact dependency versions.
- Commits: conventional messages; never push from an agent session.
