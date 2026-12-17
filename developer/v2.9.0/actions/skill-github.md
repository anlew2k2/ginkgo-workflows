# GitHub with gh (fixed skill)

Applies to: reading repositories, pull requests, issues, releases and CI runs on GitHub, and the push and pull request the approved plan lists. Skip it when the repository is not on GitHub. For the practice it covers, this fixed skill replaces any installed skill of the same kind.

Source: `0-github` from Genex skills at commit 011b304, adapted to this workflow's `tools` policy.

- Reuse the configured authentication (`gh auth status --hostname <host>`); never switch accounts, log in or change scopes. Use `git` for local history and branches.
- Pass `--repo OWNER/REPO` when the context is uncertain, and check the intended repository when several remotes or forks exist. Prefer native subcommands; use `gh api` for what they lack, with `--method GET` for reads (adding `-f` otherwise turns it into a POST) and an explicit repository path.
- Select fields with `--json` and `--jq`; bound lists with filters and `--limit`, and say when results are partial.
- CI: `gh pr checks <pr>`, then `gh run view <id> --log-failed` for the failed job only; tell failed or pending checks apart from authentication or network errors.
- The pull request: write the body to a file and pass `--body-file`; before retrying a failed write, check whether it already succeeded, so nothing is created twice; return its URL. Merging, force-pushing, deleting, re-running or dispatching workflows and changing access or secrets are outward actions the plan never lists: the user merges.
