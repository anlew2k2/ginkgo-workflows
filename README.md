# ginkgo-workflows

Workflow definitions for Ginkgo, published as static files on GitHub Pages. This repository holds content (YAML and Markdown) plus one check script, `scripts/check.mjs`, that CI runs before publishing.

Each workflow is a folder `<slug>/<vX.Y.Z>/` with an `index.yaml` (structure only) and Markdown instructions for its stages, steps and actions. The root `index.yaml` lists the workflows and the `current` version new runs use; `versions.lock` records the content hash of every released version and only ever grows. The Ginkgo server checks each version against its lock line the first time it uses it, and rejects a version whose structure or hash is wrong.

| Workflow | Description |
| --- | --- |
| `developer` | A software change in one repository: questions first, one confirmed plan, test-first slices, independent code reviews, a real acceptance run, delivered as a pushed Git branch. |
| `universal` | Reference workflow for every role and fallback for tasks no role workflow covers: questions first, one confirmation of a complete plan, then an unattended run to a reviewed delivery. |
| `product-owner` | From a product request to a reviewed PRD; read-only. |

## Release a version

1. Copy the closest version folder (usually the current `universal`) to the new version and edit the copy. Released folders never change. A shared action (`shared/shared.yaml`) changes in `shared/` first and is copied from there.
2. Keep only the files `index.yaml` references, plus `README.md`, in the version folder.
3. Run `pnpm lock` to append the version's line to `versions.lock`, then `pnpm check`, and commit the folder with its lock line. Pushing to `main` publishes it once CI's check passes.
4. In a separate commit, add the workflow to `index.yaml` or point its `current` at the new version.

`pnpm check` checks the registry, the structure of every current version (the rules of the server's API 3.0 decoder), that a current version's copy of a shared action equals its source in `shared/` (listed in `shared/shared.yaml`) and that every review synthesis runs in a fresh session, unreferenced or non-content files, placeholders, likely secrets, and that every version folder matches its `versions.lock` hash (SHA-256 over `<path>\n<byte length>\n<content>\n` per file, sorted by path). With `CHECK_BASE=<ref>` it also refuses lock lines that changed or disappeared since that ref.

Install once with `pnpm install`. Serve the repository locally for a dev server (`GINKGO_WORKFLOWS_URL=http://127.0.0.1:4300`):

```sh
python3 -m http.server 4300 --bind 127.0.0.1
```

Everything here is public: never add secrets, internal hostnames or URLs, customer names or real data. Task-specific information belongs in the task, not in a workflow.
