# Browser checks with chrome-devtools (fixed skill)

Applies to: running a web front end for real — reproducing a UI bug, proving an acceptance criterion in the browser, reading console and network, measuring performance — with the `chrome-devtools` CLI. Skip it when the change has no browser interface. For the practice it covers, this fixed skill replaces any installed skill of the same kind.

Source: `0-chrome` from Genex skills at commit 011b304, adapted to this workflow's `tools` policy. When `chrome-devtools` is missing and `agent-browser` is installed, run `agent-browser skills get core` and follow it instead.

- Run tools directly: `chrome-devtools <tool> [arguments] [flags]`; the background server starts by itself. `--help` on any tool gives its usage; `--output-format=json` gives JSON. Start headless (the default) and start with `--allowUnrestrictedPaths=false` so files stay in the temp directory.
- Loop: `new_page <url>` (or `list_pages` and `select_page <id>`), `take_snapshot <page>` to read the accessibility tree and get element `uid`s, then act with `click`, `fill`, `press_key`, `type_text`, `hover`, `handle_dialog`, adding `--includeSnapshot true` to see the result. `navigate_page <page> --url <url>` or `--type reload`.
- Evidence: `list_console_messages <page> --types error`, `list_network_requests <page> --resourceTypes fetch` and `get_network_request <page> --reqid <id>` to check the exact requests the UI sends (parameters, cancellations), `take_screenshot <page>` for before and after, `evaluate_script "() => document.title" --pageId <page>` for state.
- Conditions: `emulate <page> --networkConditions "Slow 3G"` or `--cpuThrottlingRate 4` to expose races and loading states; each `emulate` call replaces the previous settings, so pass them together.
- Performance: `performance_start_trace <page> --reload true --autoStop true` then `performance_analyze_insight`; `lighthouse_audit <page> --mode navigation`.
- Close the pages you opened and `chrome-devtools stop` when done. Screenshots and traces go to the run's working folder, never into the repository.
