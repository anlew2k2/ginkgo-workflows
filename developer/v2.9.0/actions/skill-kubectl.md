# Kubernetes with kubectl (fixed skill)

Applies to: reading the state of a Kubernetes environment the task names — workloads, events, logs, resources — to understand or reproduce a problem. Skip it otherwise. For the practice it covers, this fixed skill replaces any installed skill of the same kind.

Source: `0-kubectl` from Genex skills at commit 011b304, adapted to this workflow's `tools` policy.

- Reuse the configured kubeconfig; always pass `--context` and `--namespace` and never change the current context. Do not print Secret values, raw kubeconfig or sensitive logs, and never bypass TLS verification.
- Read narrowly: named resources or label selectors; status and events before deeper checks (`get`, `describe`, `get events --sort-by=.lastTimestamp`). Bound logs with `--since`, `--tail`, `--limit-bytes`; pick the container; `--previous` for the last crashed instance; no unbounded watches. `auth can-i` explains a permission failure; never elevate.
- Set `--request-timeout` on calls and `--timeout` on waits. `top` shows current usage, not peaks.
- `exec` and `debug` are judged by what they run and can mutate; `apply`, `patch`, `delete`, `scale`, `rollout restart` and access changes are writes. All of them are outward actions unless the approved plan lists them; preview an approved manifest with `diff` or a server dry run, and update the GitOps source rather than the live object.
- Port-forward to loopback only, and stop it when done.
