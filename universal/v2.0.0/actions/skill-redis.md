# Redis with redis-cli (fixed skill)

Applies to: Redis the change touches — inspecting keys, TTLs and server state, and testing against a Redis the run started.

- `-e` makes command errors set the exit code; `-t` is the connection timeout, `-r` the repeat count, `-i` the interval. The password goes in `REDISCLI_AUTH`, not on the command line.
- `KEYS *` blocks a shared server while it runs, and a client timeout does not stop it; `SCAN` iterates until the cursor returns `0` (`COUNT` is only a hint). `MONITOR` adds load; keep it short.
- In a cluster use `-c` and database `0`; a scan or `INFO` covers only the node you are connected to.
- Read by type and size — fields, ranges, `TTL`, `OBJECT ENCODING` — rather than whole values.
