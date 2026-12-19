# Tools and infrastructure (action)

The tool fixed skills (`skill-postgres`, `skill-redis`, `skill-github`, `skill-hurl`, `skill-gopls`, `skill-browser`, `skill-kubectl`, `skill-gcloud`, `skill-atlassian`) hold what is easy to get wrong with each command-line tool. Use them when they give better evidence than reading code: a query plan, a lock wait, a cache key, a real HTTP exchange, a browser run, a CI log, a pod's events. Not every machine has every tool (`command -v`); a missing one is a limit to record, not a failure.

Who may change what — the invariant behind the tools, because the run cannot ask before each write:

- Reading what the task or the repository names needs no permission; keep it small with filters, limits and timeouts, since the target may be shared.
- What this run started — its clone, its working folder, containers and services it started for tests — it may change freely, and removes before the step ends (`work-item`).
- Anything else is an outward action: a write to a shared or remote database, cache, cluster, cloud project, ticket or channel, and any GitHub write beyond the approved push and pull request. It happens only when the approved plan lists it; otherwise it is a change of scope to ask about. Production stays read-only unless the task grants more.
- Access failures are reported, not worked around: no logging in, switching accounts, widening scopes or creating keys.
- Secrets stay out of commands, results and commits; quoted output shows `<REDACTED>` in their place.
