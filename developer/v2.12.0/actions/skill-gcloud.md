# Google Cloud with gcloud (fixed skill)

Applies to: reading Google Cloud resources, logs and access the task names, to understand or reproduce a problem.

- The CLI's credentials and Application Default Credentials are different identities; a library failing on access may use the other one.
- `--project`, the location flags, `--account` and `--configuration` select the target per call without changing global defaults. A fully qualified resource path can name another project than `--project`.
- Logs: `gcloud logging read '<filter>' --limit 50 --freshness 1h --format json`. `--format` and `--limit` keep output small; limits do not bound the size of one entry.
- A timeout or `--async` does not stop the cloud operation; check its status before retrying.
- Some reads are writes: `container clusters get-credentials` rewrites kubeconfig and its current context; a Pub/Sub pull affects delivery.
- For data inside workloads, use `kubectl`, `psql` or `redis-cli`.
