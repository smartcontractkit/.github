---
"pr-triage": minor
---

Mark the pull request when `pr-triage analyze` fails. On a non-zero exit or a
killed process, the action runs `pr-triage mark-failed` before failing the step,
so the CLI-cleared labels and the "not analyzed" report comment also land when
the CLI dies before it can publish them. The mark is skipped on `dry-run`, and a
failed mark only warns: the job still fails with the analyze error. The command
needs `pr-triage` v0.0.3 or newer; with an older pinned `version`, every failure
logs that warning.
