# PostgreSQL with psql (fixed skill)

Applies to: PostgreSQL the change touches — inspecting schemas, data, plans and locks, and testing against a database the run started.

- For unattended runs, `psql -X -w -v ON_ERROR_STOP=1 -P pager=off` skips startup files, never waits on a password prompt, stops at the first error and does not page. `PGCONNECT_TIMEOUT` bounds only the connection; for inspection, `PGOPTIONS='-c default_transaction_read_only=on -c statement_timeout=5000 -c lock_timeout=1000'` keeps a session from writing or hanging.
- `EXPLAIN ANALYZE` executes the statement, and a `ROLLBACK` around a write does not undo sequences, triggers or external effects; plain `EXPLAIN` is the read.
- psql variables (`:'value'`, `:"identifier"`) are interpolated in stdin and `-f` scripts but not in `-c`; they are the safe way to pass values, rather than building SQL in the shell.
- Who blocks whom: `pg_stat_activity` where `wait_event_type = 'Lock'`, with `pg_blocking_pids(pid)`. Two sessions with explicit transactions reproduce a race step by step.
- Credentials come from the environment, a service file or `.pgpass` (mode 0600), never the command line.
