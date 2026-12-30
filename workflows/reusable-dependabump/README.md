# Dependabump

This workflow inspects dependenabot vulnerabilities, and opens pull requests to
update dependencies.

Each dependency is bumped to the advisory's first patched version — the minimum
version that fixes it, not the latest release. The pull request body lists each
bump with the severity that triggered it, the module path, the fixed version,
and the advisory. The Slack notification gives the bump counts by severity, and
the per-dependency list is posted as a thread reply to keep the channel quiet.

## Pull request title

The optional `pr-title` input defaults to `dependabump`. Set it in the calling
job's `with` block to use a Conventional Commit title.

```yaml
with:
  pr-title: "chore(deps): bump vulnerable dependencies"
```

## Severity

The `severity` input is a comma-separated allowlist of Dependabot alert
severities to act on. It defaults to `critical,high,moderate`; add `low` or drop
levels as needed.

```yaml
with:
  severity: critical,high
```

The input validator only accepts `moderate` (not the API's `medium`) for the
middle level.

## Recommended usage

Example workflow:

```yaml
name: dependabump

on:
  workflow_dispatch:
  schedule:
    - cron: "0 0 * * 1-5" # every week-day at midnight

permissions: {}

jobs:
  dependabump:
    permissions:
      contents: write
      pull-requests: write
      actions: read
      security-events: read
      vulnerability-alerts: read
      id-token: write
    uses: smartcontractkit/.github/.github/workflows/reusable-dependabump.yml@reusable-dependabump/v2
    secrets:
      SLACK_TOKEN: ${{ secrets.DEPENDABUMP_SLACK_TOKEN }}
      SLACK_CHANNEL_ID: ${{ secrets.DEPENDABUMP_SLACK_CHANNEL_ID }}
```

## Private Go modules

If your modules depend on private repositories, set `gati-profile` to a GATI v2
profile with `contents: read` on them. git then uses its token for
`https://github.com/`.

```yaml
with:
  gati-profile: <your-profile>
  goprivate: github.com/smartcontractkit/<private-repo>
```

`goprivate` is optional. It is exported as `GOPRIVATE`, so matching modules skip
the public proxy and checksum database. Set it if a bump adds a private module
version that isn't already in `go.sum`, which would otherwise fail checksum
verification.

The job always requests `id-token: write`, so callers must grant it even without
`gati-profile`.

## Larger runner

After bumping, the workflow runs `gomods tidy`, which tidies every module in the
repository and downloads all of their dependencies. In a large monorepo that can
exceed the disk of `ubuntu-latest` (~14 GB free). Set `runs-on` to a runner with
a larger disk:

```yaml
with:
  runs-on: ubuntu24.04-8cores-32GB
```
