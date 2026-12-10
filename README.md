# ginkgo-workflows

Workflow definitions for Ginkgo, published as static files on GitHub Pages.

Each workflow is a folder `<slug>/<vX.Y.Z>/` with an `index.yaml` (structure only) and Markdown instructions for its stages, steps and actions. The root `index.yaml` lists the workflows and the `current` version new runs use; `versions.lock` records the content hash of every released version and only ever grows. The Ginkgo server reads the registry and the worker downloads version files from the published site, checking each version against its hash.

| Workflow | Description |
| --- | --- |
| `developer` | From intake to a reviewed and verified change delivered on an integration branch. |
| `product-owner` | From a product request to a reviewed PRD; read-only. |

## Use

```sh
pnpm install
pnpm check                      # typecheck, lint, size, imports, tests, then the content rules
pnpm serve                      # http://127.0.0.1:4300 (PORT, HOST)
pnpm hash developer v1.0.0      # content hash of a version
```

## Release a version

1. Copy the latest version folder to a new version and edit the copy. Released folders never change.
2. `pnpm lock`, then `pnpm check`, and commit the new folder with its lock line. CI publishes it.
3. In a separate commit, point `current` in `index.yaml` at the new version.

Everything here is public: never add secrets, internal hostnames or URLs, customer names or real data. Task-specific information belongs in the task, not in a workflow.
