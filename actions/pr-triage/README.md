# pr-triage

Runs [`pr-triage`](https://github.com/smartcontractkit/pr-triage) on the pull
request that triggered the workflow. The action downloads the latest Linux
release archive, verifies its SHA-256 against the release's `checksums.txt`, and
executes `pr-triage analyze`. With `command: telemetry-emit`, it executes
`pr-triage telemetry emit` instead. The CLI writes the step outputs and the job
summary itself. Pass `version` to pin a specific release instead of tracking the
latest one.

## Usage

```yaml
name: PR triage

on:
  pull_request:

permissions:
  contents: read
  pull-requests: write
  issues: write

jobs:
  triage:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0
          persist-credentials: true
      - id: triage
        uses: smartcontractkit/.github/actions/pr-triage@pr-triage/v0
        with:
          release-token: ${{ secrets.PR_TRIAGE_RELEASE_READ_TOKEN }}
          org-token: ${{ secrets.PR_TRIAGE_ORG_READ_TOKEN }}
      - run: echo "risk is ${{ steps.triage.outputs.risk-level }}"
```

`fetch-depth: 0` is required: the CLI resolves merge bases and reads a 90-day
file-hotness window. The checkout must also keep its git credential: `pr-triage`
runs `git fetch` for the base and head refs itself, so
`persist-credentials: false` leaves that fetch unauthenticated.

## Inputs

| Input                     | Default               | Description                                                                                   |
| ------------------------- | --------------------- | --------------------------------------------------------------------------------------------- |
| `version`                 | latest release        | `pr-triage` release tag (`vX.Y.Z`) to install. Pin this to avoid upgrades.                    |
| `command`                 | `analyze`             | CLI command to run: `analyze` or `telemetry-emit`.                                            |
| `github-token`            | `${{ github.token }}` | Token for every pull request read and write.                                                  |
| `release-token`           | `""`                  | Token with `contents: read` on `smartcontractkit/pr-triage`, for private release downloads.   |
| `org-token`               | `""`                  | Token with organization `members: read`, forwarded as `PR_TRIAGE_ORG_TOKEN`.                  |
| `dry-run`                 | `"false"`             | Read GitHub, write nothing.                                                                   |
| `skip-reviewer-requests`  | `"false"`             | Write labels and the comment, but do not request reviewers.                                   |
| `allow-non-org-reviewers` | `"false"`             | Suggest reviewers outside the repository owner's organization.                                |
| `verbose`                 | `"false"`             | Print the full Markdown report.                                                               |
| `no-ai`                   | `"false"`             | Skip the optional AI semantic request.                                                        |
| `ai-api-key`              | `""`                  | Provider key for AI semantic signals, forwarded as `PR_TRIAGE_AI_API_KEY`.                    |
| `ai-base-url`             | `""`                  | Provider endpoint for AI semantic signals, forwarded as `PR_TRIAGE_AI_BASE_URL`.              |
| `log-level`               | `""`                  | Diagnostic log level (`debug`, `info`, `warn`, `error`, `disabled`).                          |
| `analyze-outcome`         | `""`                  | Analyze step outcome (`success`, `failure`, `cancelled`, `skipped`) for `telemetry-emit`.     |
| `dx-api-base-url`         | `""`                  | GetDX API base URL for usage telemetry, forwarded as `DX_API_BASE_URL`.                       |
| `dx-api-token`            | `""`                  | GetDX bearer token, forwarded as `DX_API_TOKEN` only to `telemetry-emit`.                     |
| `telemetry-mirror-url`    | `""`                  | Optional telemetry mirror URL, forwarded as `TELEMETRY_MIRROR_URL`.                           |
| `telemetry-mirror-token`  | `""`                  | Optional mirror bearer token, forwarded as `TELEMETRY_MIRROR_TOKEN` only to `telemetry-emit`. |

## Outputs

| Output             | Description                                          |
| ------------------ | ---------------------------------------------------- |
| `risk-level`       | Risk level assigned to the pull request.             |
| `complexity-level` | Complexity level assigned to the pull request.       |
| `approvals`        | Number of approvals the analysis recommends.         |
| `reviewers`        | Reviewer logins the analysis recommends or requests. |
| `dependency-bump`  | `true` when the pull request is a dependency bump.   |
| `report-path`      | Path to the Markdown report the CLI wrote.           |

## Failures

When `pr-triage analyze` exits non-zero, or the process dies before it can
report, the action runs `pr-triage mark-failed` and then fails the step with the
analyze error. The command clears the level labels, adds
`pr-triage:analysis-failed`, and marks the report comment as not analyzed for
the pull request's current head. A crashed run can no longer leave the previous
head's `risk:*` labels on the pull request.

The mark is best effort. If it cannot run, the action logs a warning and still
fails with the analyze error. `mark-failed` first shipped in `pr-triage` v0.0.3,
so a `version` input pinned below that release logs the warning on every failure
and changes nothing else. Under the reusable workflow, leave `version` unset or
pin v0.0.3 or newer.

`dry-run: true` skips the mark, because that mode writes nothing and its token
may not have write access.

## Usage telemetry

Run the action again with `command: telemetry-emit` after `analyze` in the same
job. It reuses the run and report files the analyze step wrote and forwards
`analyze-outcome`:

```yaml
- id: triage
  uses: smartcontractkit/.github/actions/pr-triage@pr-triage/v0
- uses: smartcontractkit/.github/actions/pr-triage@pr-triage/v0
  if: always()
  continue-on-error: true
  with:
    command: telemetry-emit
    analyze-outcome: ${{ steps.triage.outcome }}
    release-token: ${{ secrets.PR_TRIAGE_RELEASE_READ_TOKEN }}
    dx-api-base-url: ${{ vars.DX_API_BASE_URL }}
    dx-api-token: ${{ secrets.DX_API_TOKEN }}
    telemetry-mirror-url: ${{ vars.TELEMETRY_MIRROR_URL }}
    telemetry-mirror-token: ${{ secrets.TELEMETRY_MIRROR_TOKEN }}
```

Pass the same `release-token` as the analyze step while
`smartcontractkit/pr-triage` is private; see [Tokens](#tokens).

The emit child gets only the sink environment and the metadata `telemetry emit`
reads. It drops `GITHUB_TOKEN`, `GH_TOKEN`, `PR_TRIAGE_ORG_TOKEN`,
`PR_TRIAGE_AI_API_KEY`, `PR_TRIAGE_AI_BASE_URL`, and every `INPUT_*` copy. The
command is fail-open: missing credentials or sink errors warn and exit 0.
`telemetry emit` first shipped in `pr-triage` v0.0.5, so a `version` pinned
below that logs an unknown-command failure and changes nothing else.

## Tokens

- `github-token` carries every pull request read and write. The calling job
  needs `contents: read`, `pull-requests: write`, and `issues: write`.
- `release-token` only downloads the action itself. While
  `smartcontractkit/pr-triage` is private, it needs `contents: read` there; once
  the repository is public, drop the input. It is never passed to the CLI's
  child process.
- `org-token` only answers organization membership lookups
  (`GET /orgs/{org}/members`), so membership stays readable when the pull
  request token is repo-scoped. Without it, pass
  `allow-non-org-reviewers: true`.

All token inputs are masked in the log.

## Platforms

Linux `X64` and `ARM64` runners only. Other platforms fail before download.
