# ginkgo-workflows

Workflow definitions for Ginkgo, published as static files on GitHub Pages. This repository holds content only: YAML and Markdown, no code.

Each workflow is a folder `<slug>/<vX.Y.Z>/` with an `index.yaml` (structure only) and Markdown instructions for its stages, steps and actions. The root `index.yaml` lists the workflows and the `current` version new runs use; `versions.lock` records the content hash of every released version and only ever grows. The Ginkgo server checks each version against its lock line the first time it uses it, and rejects a version whose structure or hash is wrong.

| Workflow | Description |
| --- | --- |
| `universal` | Reference workflow for every role and fallback for tasks no role workflow covers: questions first, one confirmation of a complete plan, then an unattended run to a reviewed delivery. |
| `developer` | From intake to a reviewed and verified change delivered on an integration branch. |
| `product-owner` | From a product request to a reviewed PRD; read-only. |

## Release a version

1. Copy the closest version folder (usually `universal/v1.0.0`) to the new version and edit the copy. Released folders never change.
2. Keep only the files `index.yaml` references, plus `README.md`, in the version folder.
3. Append the version's line to `versions.lock` (command below) and commit the folder with its lock line. Pushing to `main` publishes it.
4. In a separate commit, add the workflow to `index.yaml` or point its `current` at the new version.

Content hash of a version: SHA-256 over `<path>\n<byte length>\n<content>\n` for every file of the version folder, sorted by path.

```sh
v=universal/v1.0.0
(cd "$v" && LC_ALL=C find . -type f \( -name '*.md' -o -name '*.yaml' \) | sed 's|^\./||' | LC_ALL=C sort \
  | while IFS= read -r f; do printf '%s\n%s\n' "$f" "$(wc -c < "$f" | tr -d ' ')"; cat "$f"; printf '\n'; done \
  | shasum -a 256 | sed "s|^\([0-9a-f]*\).*|$v sha256:\1|") >> versions.lock
```

Serve the repository locally for a dev server (`GINKGO_WORKFLOWS_URL=http://127.0.0.1:4300`):

```sh
python3 -m http.server 4300 --bind 127.0.0.1
```

Everything here is public: never add secrets, internal hostnames or URLs, customer names or real data. Task-specific information belongs in the task, not in a workflow.
