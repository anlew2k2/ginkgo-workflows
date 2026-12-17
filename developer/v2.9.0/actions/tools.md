# Tools and infrastructure (action)

The tool fixed skills (`skill-postgres`, `skill-redis`, `skill-github`, `skill-hurl`, `skill-gopls`, `skill-browser`, `skill-kubectl`, `skill-gcloud`, `skill-atlassian`) say how to use each command-line tool to read, reproduce and verify. Use a tool when it gives better evidence than reading code alone: a query plan, a lock wait, a cache key, a real HTTP exchange, a browser run, a CI log, a pod's events. A tool missing from the machine is not a failure: check with `command -v`, use another way, and record it.

Every tool skill follows one policy, which replaces the "ask before every write" checkpoint the tools have when a person drives them:

- **Read** what the task or the repository names, without asking: inspection of databases, caches, clusters, cloud resources, pull requests, CI runs and tickets, kept small with filters, limits and timeouts.
- **Write freely only what this run started:** its clone, files in its working folder, and the containers, databases and services it started for tests, named after the run and removed before the step ends (`work-item`).
- **Anything else is an outward action:** a write to a shared or remote database, cache, cluster, cloud project, ticket or channel, and any GitHub write beyond the approved push and pull request. Do it only when the approved plan lists it — the user's approval of the plan is the confirmation, and only for what it lists. Otherwise it is a question to the user, allowed only as a change of the approved scope. Production is read-only unless the task grants more.
- **Credentials:** reuse the configured authentication; never switch accounts, log in, widen scopes or create keys to get past an access failure — report it. Keep secrets out of command arguments, results, logs and commits, and write `<REDACTED>` for any that a quoted output carries.
- **Report** the target without secrets, the commands, the key results and any limit of coverage, as evidence (`evidence`).
