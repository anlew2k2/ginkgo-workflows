# Redis with redis-cli (fixed skill)

Applies to: inspecting Redis keys, TTLs and server state, and testing against a Redis this run started. Skip it when the change touches no Redis. For the practice it covers, this fixed skill replaces any installed skill of the same kind.

Source: `0-redis` from Genex skills at commit 011b304, adapted to this workflow's `tools` policy.

- Resolve host, port, database index, authentication and TLS from the task, the repository's configuration or the environment; pass the password through `REDISCLI_AUTH`, never as an argument.
- Use one-shot commands with `-e` so command errors set the exit code; `-t` is the connection timeout, `-r` the repeat count, `-i` the interval. Bound the total runtime with the runner.
- Read by key type and size: fields, ranges and `TTL` rather than whole payloads. Use `SCAN` (iterate until cursor `0`; `COUNT` is a hint) instead of `KEYS` on any shared target, where `KEYS *` can block the server. Use `MONITOR` only for a bounded interval on a target you own.
- In a cluster, use `-c` and database `0`; scans and stats cover only the connected node.
- Mutating commands, scripts, `FLUSHDB`/`FLUSHALL` and configuration changes are writes: free on a Redis this run started, an outward action anywhere else.
