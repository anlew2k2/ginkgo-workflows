# GitHub with gh (fixed skill)

Applies to: repositories, pull requests, issues and CI runs on GitHub, and the push and pull request the approved plan lists.

- `gh` uses the account the machine is logged in with; check `gh auth status` when access fails rather than logging in or switching accounts.
- `gh api` turns into a POST as soon as a `-f`/`-F` field is added; pass `--method GET` for reads. It has no `--repo` flag: put the owner and repository in the path. Native subcommands take `--repo OWNER/REPO`, which avoids acting on the wrong fork when there are several remotes.
- `--json` with `--jq` selects fields; lists stop at `--limit`, so say when a result is partial.
- CI: `gh pr checks <pr>`, then `gh run view <run> --log-failed` for the failed job only. A check failing on authentication or network is not a test failure.
- A pull request body goes through `--body-file`. A write that timed out may have succeeded: look before retrying, so nothing is created twice.
