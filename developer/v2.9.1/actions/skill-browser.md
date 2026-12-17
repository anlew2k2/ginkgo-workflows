# Browser checks with chrome-devtools (fixed skill)

Applies to: running a web front end for real — reproducing a UI bug, proving an acceptance criterion in the browser, reading console and network, measuring performance.

- `chrome-devtools <tool> [args] [flags]` drives a headless Chrome whose server starts on first use; `--help` on any tool shows its arguments, `--output-format=json` gives JSON. Starting with `--allowUnrestrictedPaths=false` keeps file outputs in the temp directory.
- The loop: `new_page <url>`, `take_snapshot <page>` for the accessibility tree and element `uid`s, then `click`, `fill`, `press_key`, `type_text` on a `uid`; `--includeSnapshot true` returns the page after the action.
- Evidence the UI cannot show: `list_console_messages <page> --types error`, `list_network_requests <page> --resourceTypes fetch` and `get_network_request <page> --reqid <id>` for the exact requests sent and cancelled, `take_screenshot`, `evaluate_script`.
- `emulate <page>` with `--networkConditions "Slow 3G"` or `--cpuThrottlingRate 4` exposes loading states and races; each call replaces the previous emulation, so pass all settings together.
- Performance: `performance_start_trace <page> --reload true --autoStop true`, then `performance_analyze_insight`; `lighthouse_audit <page> --mode navigation`.
- `chrome-devtools stop` ends the server. When `chrome-devtools` is missing and `agent-browser` exists, `agent-browser skills get core` prints its guide.
