---
"reusable-pr-triage": minor
"pr-triage": minor
---

Add a `command` input and telemetry inputs to the `pr-triage` action, and run
`pr-triage telemetry emit` after analysis in `reusable-pr-triage` with
`if: always()` and `continue-on-error: true`. The emit child receives only the
telemetry sink environment. The workflow's new `telemetry` input (default
`true`) lets a caller that already emits its own usage record for the same run,
such as panoptikon, skip the emit step. Requires a `pr-triage` release with
`telemetry emit` (v0.0.5 or newer). Set `DX_API_BASE_URL` and
`TELEMETRY_MIRROR_URL` repository variables and pass `DX_API_TOKEN` and
`TELEMETRY_MIRROR_TOKEN` secrets to deliver usage records; without them emit
warns and the job stays green.
