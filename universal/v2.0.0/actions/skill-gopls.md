# Go navigation with gopls (fixed skill)

Applies to: understanding and editing Go code precisely — definitions, references, implementations, call hierarchies, diagnostics, renames.

- Bare `gopls` starts a language server; always name a subcommand (`definition`, `references`, `implementation`, `call_hierarchy`, `check`, `rename`, `codeaction`, `workspace_symbol`).
- Positions are `file.go:line:column` with a 1-based line and a UTF-8 byte column; they shift after edits.
- Results follow the loaded workspace (`go.mod`/`go.work`, build tags): an empty answer after a package-loading error means nothing. Fix the query, not the module setup.
- `rename` and import fixes preview with `-diff` and apply with `-write`. `codeaction -exec` runs the first matching action, so narrow it by kind or title first.
- A call hierarchy shows static calls; interface dispatch and reflection can reach more.
