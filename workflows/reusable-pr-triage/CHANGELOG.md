# reusable-pr-triage

## 0.4.0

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

- [#1796](https://github.com/smartcontractkit/.github/pull/1796)
  [`3b2bfb6`](https://github.com/smartcontractkit/.github/commit/3b2bfb65997b2776923791c11385a3f77f0f2c29)
  Thanks [@kalverra](https://github.com/kalverra)! - Default
  `release-token-profile` and `org-token-profile` to `presets/pr-triage`, so a
  caller only opts in with `presets = ["pr-triage"]` and sets neither input.

## 0.2.0

### Minor Changes

- [#1787](https://github.com/smartcontractkit/.github/pull/1787)
  [`c8c26e2`](https://github.com/smartcontractkit/.github/commit/c8c26e217fcd3e7bafc324d4357e13c922f91853)
  Thanks [@kalverra](https://github.com/kalverra)! - feat: add a
  `reusable-pr-triage` workflow that runs the `pr-triage` action with a
  full-history checkout, minimal permissions, GATI v2 token minting for private
  release downloads and organization membership reads, and clean skips for fork
  pull requests.
