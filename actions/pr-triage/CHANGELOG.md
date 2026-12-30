# pr-triage

## 0.5.0

### Minor Changes

- [#1845](https://github.com/smartcontractkit/.github/pull/1845)
  [`af4c70f`](https://github.com/smartcontractkit/.github/commit/af4c70f5301c428a888d8e96f0a0c6c84f724ada)
  Thanks [@kalverra](https://github.com/kalverra)! - Add a `command` input and
  telemetry inputs to the `pr-triage` action, and run `pr-triage telemetry emit`
  after analysis in `reusable-pr-triage` with `if: always()` and
  `continue-on-error: true`. The emit child receives only the telemetry sink
  environment. The workflow's new `telemetry` input (default `true`) lets a
  caller that already emits its own usage record for the same run, such as
  panoptikon, skip the emit step. Requires a `pr-triage` release with
  `telemetry emit` (v0.0.5 or newer). Set `DX_API_BASE_URL` and
  `TELEMETRY_MIRROR_URL` repository variables and pass `DX_API_TOKEN` and
  `TELEMETRY_MIRROR_TOKEN` secrets to deliver usage records; without them emit
  warns and the job stays green.

## 0.4.0

### Minor Changes

- [#1822](https://github.com/smartcontractkit/.github/pull/1822)
  [`0f2f18c`](https://github.com/smartcontractkit/.github/commit/0f2f18c46e42f12d2c8bc8fa8b24f98b3e1b50d3)
  Thanks [@kalverra](https://github.com/kalverra)! - Mark the pull request when
  `pr-triage analyze` fails. On a non-zero exit or a killed process, the action
  runs `pr-triage mark-failed` before failing the step, so the CLI-cleared
  labels and the "not analyzed" report comment also land when the CLI dies
  before it can publish them. The mark is skipped on `dry-run`, and a failed
  mark only warns: the job still fails with the analyze error. The command needs
  `pr-triage` v0.0.3 or newer; with an older pinned `version`, every failure
  logs that warning.

## 0.3.1

### Patch Changes

- [#1799](https://github.com/smartcontractkit/.github/pull/1799)
  [`933a1a9`](https://github.com/smartcontractkit/.github/commit/933a1a99431879c4bbbe0ea3cbd8cb58cb887704)
  Thanks [@kalverra](https://github.com/kalverra)! - Keep the checkout's git
  credential so `pr-triage` can fetch the base and head refs. With
  `persist-credentials: false`, the CLI's own `git fetch` ran unauthenticated
  and every run failed before analysis.

## 0.3.0

### Minor Changes

- [#1791](https://github.com/smartcontractkit/.github/pull/1791)
  [`5220530`](https://github.com/smartcontractkit/.github/commit/5220530ba8a97b46acff91b4854e05e7b3255be1)
  Thanks [@kalverra](https://github.com/kalverra)! - Default the action to the
  latest `smartcontractkit/pr-triage` release instead of a pinned version. Set
  the `version` input to pin a specific release.

## 0.2.0

### Minor Changes

- [#1787](https://github.com/smartcontractkit/.github/pull/1787)
  [`c8c26e2`](https://github.com/smartcontractkit/.github/commit/c8c26e217fcd3e7bafc324d4357e13c922f91853)
  Thanks [@kalverra](https://github.com/kalverra)! - feat: add a `pr-triage`
  action that downloads a pinned pr-triage Linux release binary, verifies its
  SHA-256 checksum against the release checksums, and runs `pr-triage analyze`
  with the tokens and flags the caller passes in.
