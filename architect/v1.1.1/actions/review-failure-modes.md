# Lens: failure modes, security and operations

What happens when things go wrong? Walk the main paths with a dependency down, slow or returning errors, with retries and duplicates, with concurrent writers on shared state, and with a hostile caller. Look for unhandled partial failure, a lost update or check-then-act on shared or persisted data, a missing trust boundary, an exposed secret, and a change with no rollback that does not say it is a one-way door.
