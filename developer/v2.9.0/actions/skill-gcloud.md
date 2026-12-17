# Google Cloud with gcloud (fixed skill)

Applies to: reading Google Cloud resources, logs and access the task names, to understand or reproduce a problem. Skip it otherwise. For the practice it covers, this fixed skill replaces any installed skill of the same kind.

Source: `0-gcloud` from Genex skills at commit 011b304, adapted to this workflow's `tools` policy.

- Reuse the configured authentication; CLI credentials and Application Default Credentials differ, so check which identity the failing tool uses. Never print tokens, keys or secret payloads, and avoid `--log-http`.
- Pass `--project` and the location flags explicitly; select an existing `--account` or `--configuration` without changing global defaults. A fully qualified resource path can name another project.
- Prefer `describe` on a named resource or a filtered `list`, with `--format` for the fields you need and `--limit` and time filters on lists and logs (`gcloud logging read '<filter>' --limit 50 --freshness 1h`); say when results are partial.
- A timeout or `--async` does not stop a cloud operation: check its status before retrying.
- Deployments, deletions, restarts, IAM and network changes, API enablement, secret access, Pub/Sub pulls and `get-credentials` (it rewrites kubeconfig) are writes, so outward actions unless the approved plan lists them. Never grant roles, create keys or enable APIs to get past an access failure.
- Use `kubectl`, `psql` or `redis-cli` for the data inside workloads; gcloud is for the resources.
