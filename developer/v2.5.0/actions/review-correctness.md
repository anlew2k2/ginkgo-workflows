# Review: correctness and stability

Judge whether the code does the right thing for every input and keeps working when things go wrong.

- **Logic:** every path matches the specification; boundaries, empty and null values, off-by-one, overflow, precision, time zones and clocks.
- **Errors:** every error is handled or propagated with context; nothing is swallowed; failures leave a consistent state; partial work is rolled back or made safe to retry.
- **Resources:** connections, files, goroutines, threads and subscriptions are closed or stopped on every path, including errors and cancellation.
- **Timeouts and cancellation:** calls to networks, databases and other services have bounded time and honour cancellation.
- **Concurrency:** shared state is synchronized; no data races, deadlocks or ordering assumptions; concurrent requests and retries behave.
- **Idempotency and retries:** operations that may run twice (retries, redelivery, double submit) do not duplicate effects.
- **Data:** transactions and constraints keep data valid; migrations are reversible or safe; no unbounded queries or loads.
- **Contracts and compatibility:** inputs at boundaries are validated; existing consumers keep working.
- **Security at the boundary:** authentication and authorization where the code touches them, untrusted input, injection, secrets in logs.
- **Operability:** failures are observable (logs or errors with context), without leaking secrets or personal data.
