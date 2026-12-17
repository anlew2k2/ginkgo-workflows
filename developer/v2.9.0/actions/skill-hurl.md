# HTTP checks with Hurl (fixed skill)

Applies to: exercising an HTTP service for real — reproducing a bug, proving an acceptance criterion against the running service — with `.hurl` files. Skip it when the change has no HTTP interface. For the practice it covers, this fixed skill replaces any installed skill of the same kind.

Source: `0-hurl` from Genex skills at commit 011b304, adapted to this workflow's `tools` policy.

- Reuse the repository's `.hurl` files and conventions. Check `hurl --version` when flags or protocol support matter.
- Write the expected status after each request (`HTTP 200`) and assert the headers and body fields that matter under `[Asserts]` (`jsonpath "$.id" exists`); a completed transfer proves nothing. Never use `--no-assert` to make a failing check pass.
- Chain requests with `[Captures]` inside one file; captures and cookies do not cross files. Pass values with `--variable` or `--variables-file` and credentials with a protected `--secrets-file`, never inline.
- Run checks with `hurl --test --jobs 1 --no-color --connect-timeout 5 --max-time 30`: `--test` gives assertion summaries and the exit status, `--jobs 1` keeps files that share state in order. `hurlfmt --check` checks syntax without sending requests; Hurl has no dry run.
- Requests with side effects are writes: free against a service this run started, an outward action against anything else. Do not retry or repeat a write automatically.
- Report the files run, the exit status, the failed entry and assertion with actual against expected values, and tell connection and TLS failures, HTTP errors and assertion failures apart. Keep generated reports out of the repository.
