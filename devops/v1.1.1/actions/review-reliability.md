# Lens: reliability

Does it behave when things go wrong and when it runs twice? Idempotency of apply and of every script; ordering and partial failure (what state is left when step three of five fails); retries and timeouts that hide or multiply failures; rollback that works as the plan says, tried where it can be; resource limits, health checks and graceful shutdown; changes that need a coordinated deploy of more than one component.
