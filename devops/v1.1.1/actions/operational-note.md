# Operational note (action)

The note is what the operator keeps after the pull request is merged. Short, and true for the merged change:

- **Apply:** the exact commands or pipeline that roll it out, per environment, in order, with prerequisites (secrets, permissions, feature flags).
- **Verify:** how to see it worked — commands, dashboards, expected outputs.
- **Roll back:** the exact way back and when to use it.
- **Watch:** the signals that show trouble after the rollout, and their thresholds.
- **Owner notes:** costs, quotas, limits and follow-ups.

Point to files in the repository rather than copying them. When the repository keeps runbooks, the note goes there as part of the change.
