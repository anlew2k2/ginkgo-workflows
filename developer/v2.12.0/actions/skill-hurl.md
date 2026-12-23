# HTTP checks with Hurl (fixed skill)

Applies to: exercising an HTTP service for real — reproducing a bug, proving an acceptance criterion — with `.hurl` files.

- A response without an explicit `HTTP <status>` line and `[Asserts]` proves only that the transfer finished.
- `[Captures]` and cookies live within one file; dependent requests belong in the same file.
- `--test` runs files in parallel; `--jobs 1` keeps files that share state in order. Entries inside a file always run in sequence.
- Hurl has no dry run: `hurlfmt --check` checks syntax only. `--connect-timeout` and `--max-time` bound each request, not the suite.
- Variables come in through `--variable` or `--variables-file`, credentials through `--secrets-file`, so they stay out of the files and the output.
- Retries and `--repeat` replay requests with side effects.
- Distinguish a connection or TLS failure, an HTTP error and a failed assertion when reporting; reports (`--report-junit`, `--report-html`) belong in the working folder, not the repository.
