# Go navigation with gopls (fixed skill)

Applies to: understanding and safely editing Go code — definitions, references, implementations, call hierarchies, diagnostics, renames. Skip it when the change has no Go code. For the practice it covers, this fixed skill replaces any installed skill of the same kind.

Source: `0-gopls` from Genex skills at commit 011b304, adapted to this workflow's `tools` policy.

- Always name a subcommand: bare `gopls` starts a language server. Run from the module or workspace (`go.mod`, `go.work`) with its toolchain and build tags; investigate package-loading errors before trusting an empty result, and never change modules or build settings just to make a query work.
- Find candidates with `rg` or `gopls workspace_symbol`, then ask the precise question: `definition`, `references`, `implementation`, `call_hierarchy`. Positions are `file.go:line:column` (1-based line, UTF-8 byte column); recompute them after edits. Results reflect the loaded build configuration; a call hierarchy does not prove every runtime path.
- `gopls check <files>` gives diagnostics; read the output as well as the exit status. Skip generated files (`*.pb.go` and similar).
- Edits: preview a rename or import fix with `-diff`, then apply with `-write` and review the diff. List `codeaction` results before running one with `-exec`, narrowed by kind or title. Run `gopls check` on the affected files afterwards.
