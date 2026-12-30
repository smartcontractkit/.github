# Reusable PR Triage

Runs [`pr-triage`](https://github.com/smartcontractkit/pr-triage) on the pull
request that triggered the workflow. It wraps the
[`pr-triage` action](https://github.com/smartcontractkit/.github/tree/main/actions/pr-triage)
with:

- a full-history checkout that keeps its git credential so `pr-triage` can fetch
  the base and head refs;
- the latest `pr-triage` release binary;
- the minimal permissions the analysis needs;
- short-lived token minting for the private release download and organization
  membership reads;
- fork pull request handling that skips instead of failing.

`pr-triage` writes the step outputs and the job summary itself.

## Usage

Opt in to the shared `pr-triage` token preset in your repository's token
configuration:

```toml
presets = ["pr-triage"]
```

The workflow defaults both profile inputs to `presets/pr-triage`, so the caller
sets neither.

```yaml
name: PR triage

on:
  pull_request:

permissions: {}

jobs:
  triage:
    permissions:
      contents: read
      pull-requests: write
      issues: write
      id-token: write
    uses: smartcontractkit/.github/.github/workflows/reusable-pr-triage.yml@reusable-pr-triage/v0
    secrets:
      PR_TRIAGE_AI_API_KEY: ${{ secrets.PR_TRIAGE_AI_API_KEY }}
      DX_API_TOKEN: ${{ secrets.DX_API_TOKEN }}
      TELEMETRY_MIRROR_TOKEN: ${{ secrets.TELEMETRY_MIRROR_TOKEN }}
```

The calling job must grant every permission the workflow declares, including
`id-token: write` for token minting, even when both profiles are empty. A
reusable workflow cannot request more than its caller grants.

## Inputs

| Input                    | Type    | Default             | Description                                                                                       |
| ------------------------ | ------- | ------------------- | ------------------------------------------------------------------------------------------------- |
| `release-token-profile`  | string  | `presets/pr-triage` | Token profile with `contents: read` on `smartcontractkit/pr-triage`. Empty downloads from public. |
| `org-token-profile`      | string  | `presets/pr-triage` | Token profile with organization `members: read`. Empty keeps lookups on the workflow token.       |
| `dry-run`                | boolean | `false`             | Read GitHub, write nothing.                                                                       |
| `skip-reviewer-requests` | boolean | `false`             | Write labels and the report comment, but do not request reviewers.                                |
| `verbose`                | boolean | `false`             | Print the full Markdown report.                                                                   |
| `no-ai`                  | boolean | `false`             | Skip the optional AI semantic request.                                                            |
| `ai-base-url`            | string  | `""`                | Provider endpoint for AI semantic signals. Empty uses the CLI default.                            |
| `log-level`              | string  | `""`                | Diagnostic log level (`debug`, `info`, `warn`, `error`, `disabled`).                              |
| `telemetry`              | boolean | `true`              | Emit the pr-triage usage record after analyze. Set `false` if the caller emits its own.           |

## Secrets

| Secret                   | Required | Description                                                                              |
| ------------------------ | -------- | ---------------------------------------------------------------------------------------- |
| `PR_TRIAGE_AI_API_KEY`   | no       | Provider API key for the optional AI semantic signals.                                   |
| `DX_API_TOKEN`           | no       | Bearer token for GetDX usage telemetry; pair with variable `DX_API_BASE_URL`.            |
| `TELEMETRY_MIRROR_TOKEN` | no       | Optional bearer token for the mirror webhook; pair with variable `TELEMETRY_MIRROR_URL`. |

## Usage telemetry

After `analyze`, the workflow calls the `pr-triage` action again with
`command: telemetry-emit`, `if: always()`, and `continue-on-error: true`. It
reads the caller's `DX_API_BASE_URL` and `TELEMETRY_MIRROR_URL` repository
variables and forwards the optional `DX_API_TOKEN` and `TELEMETRY_MIRROR_TOKEN`
secrets to the sink-only emit step. Without the GetDX pair, emit logs a warning
that the sink is disabled and the job stays green. Requires a `pr-triage`
release with `telemetry emit` (v0.0.5 or newer).

Set the `telemetry` input to `false` when the caller already emits its own usage
record for the same run, such as the panoptikon review workflow. The emit step
is then skipped completely: no local record, warning, or sink delivery.

## Outputs

| Output             | Description                                          |
| ------------------ | ---------------------------------------------------- |
| `risk-level`       | Risk level assigned to the pull request.             |
| `complexity-level` | Complexity level assigned to the pull request.       |
| `approvals`        | Number of approvals the analysis recommends.         |
| `reviewers`        | Reviewer logins the analysis recommends or requests. |
| `dependency-bump`  | `true` when the pull request is a dependency bump.   |
| `report-path`      | Path to the Markdown report the analysis wrote.      |

## Tokens

Pull request reads and writes use the calling repository's `GITHUB_TOKEN`. The
two minted tokens are scoped to the job and revoked when it ends.

Both inputs default to `presets/pr-triage`, a shared token preset that grants
`contents: read` on `smartcontractkit/pr-triage` and organization
`members: read`. A preset is one token configuration, so each minted token
carries both read scopes. Override either input to use separate profiles.

- `release-token-profile` only downloads the `pr-triage` binary. While
  `smartcontractkit/pr-triage` is private it needs `contents: read` there; once
  the repository is public, set the input to empty and the step is skipped.
- `org-token-profile` only answers organization membership lookups
  (`GET /orgs/{org}/members`), so membership stays readable with a repo-scoped
  pull request token. Without it, reviewer suggestions include people outside
  the organization.

## Fork pull requests

Fork pull requests cannot mint the release-read token.

- While `release-token-profile` is non-empty (the default), a fork pull request
  skips the analysis and the workflow posts a notice explaining why. It does not
  fail the job.
- Once `release-token-profile` is empty, fork pull requests run the analysis
  with the read-only workflow token. They skip org-token minting, allow
  reviewers outside the organization, and always run with `dry-run` on, because
  the read-only token cannot write labels, comments, or reviewer requests.

## Requirements

- A `pull_request` event. Fork detection reads
  `github.event.pull_request.head.repo.full_name`.
- A Linux runner. The action supports Linux `amd64` and `arm64` only.
- `fetch-depth: 0` comes from the workflow; callers do not check out first.
- The shared `pr-triage` token preset, opted in with `presets = ["pr-triage"]`,
  or overrides for both profile inputs.
- The `pr-triage/v0` action tag must exist.
