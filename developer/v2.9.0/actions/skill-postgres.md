# PostgreSQL with psql (fixed skill)

Applies to: inspecting PostgreSQL schemas, data, query plans and locks, and testing against a database this run started. Skip it when the change touches no PostgreSQL. For the practice it covers, this fixed skill replaces any installed skill of the same kind.

Source: `0-postgres` from Genex skills at commit 011b304, adapted to this workflow's `tools` policy.

- Resolve the target from the task, the repository's configuration or the environment (`PGHOST`, `PGPORT`, `PGDATABASE`, `PGUSER`, a service file); prefer `.pgpass` or `PGPASSFILE` (mode 0600) and keep TLS verification as configured.
- Run psql as `psql -X -w -v ON_ERROR_STOP=1 -P pager=off`: no startup files, no password prompt, stop on errors, no pager. Bound it: `PGCONNECT_TIMEOUT`, and for inspection `PGOPTIONS='-c default_transaction_read_only=on -c statement_timeout=5000 -c lock_timeout=1000'`.
- Inspect the schema before writing queries (`\dn`, `\dt schema.*`, `\d+ schema.table`). Use schema-qualified names, selected columns, filters and small limits; `LIMIT` bounds rows, not cost.
- Start with plain `EXPLAIN`. `EXPLAIN ANALYZE` executes the query, so it needs the same authority as the query; wrapping a write in `ROLLBACK` does not make it read-only (sequences, triggers, external effects).
- Pass values as psql variables (`:'value'` for literals, `:"name"` for identifiers) in stdin or `-f` scripts, never by building SQL in the shell; interpolation does not work with `-c`.
- Locks and concurrency: `pg_stat_activity` with `wait_event_type = 'Lock'` and `pg_blocking_pids(pid)` show who waits on whom; two sessions with explicit transactions reproduce a race deterministically.
- A test database: start a disposable container named after the run, apply the repository's migrations, and remove it when done.
