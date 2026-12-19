# Kubernetes with kubectl (fixed skill)

Applies to: reading a Kubernetes environment the task names, to understand or reproduce a problem.

- Passing `--context` and `--namespace` on every call avoids depending on, or changing, the machine's current context.
- Status and events (`describe`, `get events --sort-by=.lastTimestamp`) usually explain a failure faster than logs. Logs: `--since`, `--tail`, `--limit-bytes`, `-c <container>`, `--previous` for the instance that crashed.
- `--request-timeout` bounds a call, `--timeout` a wait; `top` is current usage, not the peak.
- `exec` and `debug` run whatever you give them and can change data; `auth can-i` explains a permission error.
- A resource managed by GitOps changes in its source repository; a live edit is reverted.
- Port-forwards bind to loopback and keep running until stopped.
