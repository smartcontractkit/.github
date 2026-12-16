# Design: Add a reusable Panoptikon review workflow

## Key decisions

- **Approach:** port `pilot-review.yml` from `smartcontractkit/panoptikon` into
  `workflows/reusable-panoptikon-review/`, after the panoptikon change
  `telemetry-job-isolation` has split telemetry into its own job. Add a
  `run-triage` input, a `panoptikon-version` override, a `dx-api-base-url`
  default, attestation checks on every download, and SHA pins for third-party
  actions. Add an org workflow template that is the one copy of the caller.
  Ruled out: a reusable workflow in the panoptikon repository behind a release
  tag (see the proposal), a separate telemetry-only reusable workflow (two
  owners for one pipeline), a shared download action (another versioned package
  for about 15 lines), and passing the bundle between jobs as an artifact (the
  quick job can replace artifacts).
- **Touches:** new `workflows/reusable-panoptikon-review/` (workflow, package,
  README, changelog), its synced copy in `.github/workflows/`, new
  `workflow-templates/ai-code-review.yml` and its `.properties.json`, and a
  changeset. No other workflow or action changes.
- **Done when:** a smoke caller in a test repository runs the branch ref with
  triage on and with triage off. Both runs produce the review, label, telemetry
  and (with `post: true`) post results that the pilot workflow produces today,
  and the quick job holds no DX or mirror secret. Adding the caller from
  **Actions → New workflow** gives a working file with no edits besides secrets.

## Context

The source is `smartcontractkit/panoptikon/.github/workflows/pilot-review.yml`
after `telemetry-job-isolation`. Its jobs and trust boundaries:

```mermaid
flowchart LR
  TR["triage\nuses reusable-pr-triage@v0\ncontents r, PR w, issues w, id-token w"] --> GA["gate\nactions r, id-token w\npanoptikon-gate"]
  GA -->|"panoptikon-event-<pr>-<sha>"| QU["quick\ncontents r, actions r, id-token w\nPR checkout, npm, uv, quick-agent\nFIREWORKS key"]
  QU -->|"panoptikon-review-<pr>-<sha>-a<n>"| LA["label\ncontents r, PR w, issues w"]
  QU --> PO["post (opt-in)\ncontents r, actions r, PR w, id-token w"]
  QU --> TE["telemetry\nid-token w\nDX + mirror secrets"]
```

Constraints the worker must keep:

- **Repository rules (`AGENTS.md`).** Edit the source under `workflows/`, never
  the synced copy. Pass `${{ }}` values to `run:` through `env:`. Write step
  outputs with `| tee -a "$GITHUB_OUTPUT"`. Pin third-party actions to a full
  commit SHA. Add a changeset. Keep each PR under 400 authored lines.
- **Shell.** `AGENTS.md` prefers TypeScript. The ported steps stay shell,
  because they only download, check and invoke the Go binaries, which hold the
  logic. A rewrite would change a proven workflow and add a build for no
  behavior change.
- **Permissions.** A called workflow cannot exceed what the calling job grants.
  The nested `reusable-pr-triage` call needs its own four permissions. The
  caller must grant the union: `contents: read`, `actions: read`,
  `pull-requests: write`, `issues: write` and `id-token: write`.
- **Context.** In a called workflow, `vars` and `secrets` belong to the caller.
  `github.event` is the caller's `pull_request` event.
- **Names the pilot collector depends on.** These must stay the same: the
  artifact names `panoptikon-review-…`, `panoptikon-reviewed-…` and
  `panoptikon-post-…`, and the caller path
  `.github/workflows/ai-code-review.yml`. The panoptikon doc
  `docs/reference/workflow-contract.md` lists them with the asset names and CLI
  commands.
- **Tags.** `push-main.yml` creates `reusable-panoptikon-review/v<semver>` and
  the moving major tag `reusable-panoptikon-review/v0` from `package.json`.
- **Order across repositories.** The default pin must be the first panoptikon
  release with build provenance attestation (panoptikon change
  `panoptikon-org-workflow`, Phase 1). Until that release exists, the worker
  uses its candidate tag through `panoptikon-version` in the smoke caller.
- **Visibility.** This repository is public, and `panoptikon` and `quick-agent`
  are internal. Downloads use the `presets/panoptikon` GATI token.

## Approach

### Caller contract

```yaml
# workflow-templates/ai-code-review.yml (the one copy of the caller)
name: Panoptikon AI Code Review
on:
  pull_request:
    types: [review_requested]
permissions: {}
jobs:
  review:
    permissions:
      contents: read
      actions: read
      pull-requests: write
      issues: write
      id-token: write
    uses: smartcontractkit/.github/.github/workflows/reusable-panoptikon-review.yml@reusable-panoptikon-review/v0
    # Optional:
    # with:
    #   post: true          # post the review as a PR comment review
    #   run-triage: false   # the repository already runs pr-triage on every PR
    # Forward each secret by name. Never use `secrets: inherit`.
    secrets:
      PANOPTIKON_FIREWORKS_API_KEY: ${{ secrets.PANOPTIKON_FIREWORKS_API_KEY }}
      PR_TRIAGE_AI_API_KEY: ${{ secrets.PR_TRIAGE_AI_API_KEY }}
      DX_API_TOKEN: ${{ secrets.DX_API_TOKEN }}
```

| Input                  | Type    | Default                                            | Purpose                                                                                 |
| ---------------------- | ------- | -------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `review-bots`          | string  | `["Copilot","copilot-pull-request-reviewer[bot]"]` | Requested reviewer logins that start a review.                                          |
| `post`                 | boolean | `false`                                            | Post the review as one comment review.                                                  |
| `run-triage`           | boolean | `true`                                             | Run reusable pr-triage. `false` reads the existing `risk:` and `complexity:` labels.    |
| `panoptikon-version`   | string  | `""`                                               | Override the pinned release, for example `v0.0.19-rc.1`. Empty uses the workflow's pin. |
| `dx-api-base-url`      | string  | `https://chainlink.getdx.net`                      | GetDX instance root.                                                                    |
| `telemetry-mirror-url` | string  | `""`                                               | Optional internal collector URL.                                                        |

| Secret                         | Required | Used only by |
| ------------------------------ | -------- | ------------ |
| `PANOPTIKON_FIREWORKS_API_KEY` | yes      | quick        |
| `PR_TRIAGE_AI_API_KEY`         | no       | triage       |
| `DX_API_TOKEN`                 | no       | telemetry    |
| `TELEMETRY_MIRROR_TOKEN`       | no       | telemetry    |

Every input has a default. A future org ruleset that requires this workflow can
then run it with no per-repository inputs.

### Version selection

Workflow-level `env` sets
`PANOPTIKON_TAG: ${{ inputs.panoptikon-version || '<pinned tag>' }}` and keeps
`QUICK_AGENT_SHA` pinned. The gate's existing pin check gets one more rule: the
tag must match `^v[0-9]+\.[0-9]+\.[0-9]+(-rc\.[0-9]+)?$`. An override cannot
name a branch or `latest`.

### Download and verify (every job that runs a Panoptikon binary)

```mermaid
sequenceDiagram
  participant J as job
  participant G as invoke-gati-v2
  participant R as panoptikon release
  J->>G: presets/panoptikon (OIDC)
  G-->>J: short-lived read token
  J->>R: gh release download (tar.gz + .sha256)
  J->>J: sha256sum -c
  J->>R: gh attestation verify --repo smartcontractkit/panoptikon --signer-workflow .../release.yml
  alt checksum or attestation fails
    J-->>J: exit 1 (job fails, no binary runs)
  else both pass
    J->>J: extract under $RUNNER_TEMP, test -x
  end
```

The gate, quick, post and telemetry jobs each repeat this block. A job never
runs a binary that another job produced. The quick job can replace any artifact
of the run through the runtime token. The bundle stays outside the workspace for
every job except quick, which needs `tool/` in the workspace as today.

### Triage on and off

```mermaid
flowchart TD
  EV["pull_request review_requested"] --> C{"requested reviewer in review-bots\nand same-repo head\nand author not a bot?"}
  C -->|no| SKIP["no jobs run"]
  C -->|yes| RT{"run-triage?"}
  RT -->|true| TR["triage job\n(reusable-pr-triage)"]
  TR -->|"success"| TI["tiers = triage outputs"]
  TR -->|"failure"| FC["gate skipped (fail closed)"]
  RT -->|false| LB["gate step: read labels\nfrom the event"]
  LB -->|"exactly one risk:* and one complexity:*"| TI2["tiers = label values"]
  LB -->|"missing or duplicate"| NO["::notice:: and run_quick=false\n(job succeeds)"]
  TI --> GATE["panoptikon-gate --risk-tier --complexity"]
  TI2 --> GATE
```

- The eligibility check moves from the triage job's `if` into a shared
  expression on both triage and gate. Then triage-off runs keep the same fork,
  bot and reviewer filters.
- The gate's `if` is
  `always() && <eligible> && (needs.triage.result == 'success' || (!inputs.run-triage && needs.triage.result == 'skipped'))`.
- The label read is one step. It passes `$GITHUB_EVENT_PATH` to `jq` and never
  interpolates label text into the script. It writes the two tier values to
  `$GITHUB_OUTPUT` only after it has checked each against `^[a-z]+$`.

### Telemetry job

Port the job from `telemetry-job-isolation` without change, except:

- `DX_API_BASE_URL` comes from `inputs.dx-api-base-url`, and
  `TELEMETRY_MIRROR_URL` from `inputs.telemetry-mirror-url`.
- The download block adds the attestation check.
- `continue-on-error: true` and `permissions: { id-token: write }` stay.

### Package, template and docs

- `package.json` copies `reusable-pr-triage`'s shape, with version `0.0.0`. The
  changeset is `minor`, so the first release is `0.1.0` and creates the `v0`
  tag.
- `workflow-templates/ai-code-review.yml` is the caller above.
  `ai-code-review.properties.json` gives the name, description and categories.
  The file name keeps the collector's known caller path.
- The README follows `reusable-pr-triage`'s sections and adds an onboarding
  checklist:
  1. Opt the repository in to `presets = ["panoptikon", "pr-triage"]` in its
     token catalog entry.
  2. Make the org secrets available to the repository: the Fireworks key, the
     pr-triage AI key, and `DX_API_TOKEN` with selected-repository access.
  3. Add the caller from **Actions → New workflow**.
  4. Request a Copilot review on a test pull request.

  The README also covers triage-off for repositories that run pr-triage on every
  pull request, turning the workflow off (disable it in the Actions tab), and a
  link to the panoptikon workflow contract. It does not copy the caller. It
  links the template file.

### Rejected options

- **A `panoptikon-download` action in this repository.** It would remove four
  copies of the download block, but it adds a package, a tag and a second
  release step for every change to the block. Revisit if a fifth job appears.
- **Reading the triage labels through the API with a wait.** Decision 2026-12-07
  in panoptikon rejected polling. The event labels are enough, and a missing
  label is a visible, green skip.
- **`vars.*` for the DX and mirror URLs.** Inputs make the contract explicit in
  the caller and the README. Variables would be a hidden fourth place to look.

## Verification

- `pnpm workflows:check` and lefthook's `actionlint`, `shellcheck` and
  `prettier` pass. `zizmor` on the new workflow reports no finding without a
  written ignore reason.
- Smoke caller in a test repository, calling this branch's workflow at the
  branch ref with `panoptikon-version` set to the attested candidate tag:
  1. **Triage on.** Triage runs once. The gate, quick, label and telemetry jobs
     succeed. `panoptikon-review-<pr>-<sha>-a1` and
     `panoptikon-telemetry-<pr>-<sha>-a1` exist, and the GetDX record arrives
     with no `dx-api-base-url` input set.
  2. **Triage off with labels.** Add `risk:low` and `complexity:low` by hand,
     set `run-triage: false`, and request a review. No triage job runs, and the
     gate logs the label tiers.
  3. **Triage off without labels.** The gate posts a notice, sets
     `run_quick=false`, and the run is green.
  4. **Post on.** `post: true` posts one review, and the post artifact exists.
  5. **Secret scope.** The quick job's logs and step environments show no `DX_`
     or `TELEMETRY_` value. The quick job definition references no such secret.
  6. **Fail-open.** A deliberately bad `dx-api-base-url` leaves the run green
     with one telemetry warning.
  7. **Tampered download.** Set `panoptikon-version` to an unattested older tag.
     The gate fails at the attestation check, and no binary runs.
  8. **Bad override.** `panoptikon-version: main` fails the pin check.
  9. **Fork pull request.** No job runs.
- Template: in the test repository, **Actions → New workflow** shows the
  template, and the file it creates matches the template byte for byte.

## Risks

- **The GATI token cannot read attestations.** `gh attestation verify` calls the
  attestations API of an internal repository. If `presets/panoptikon` lacks that
  read scope, every job fails at the check. Smoke step 1 shows it. The fix is a
  preset change in the token catalog, not a fallback to checksum only.
- **A wrong `if` on the gate runs a review without tiers, or skips every
  review.** Smoke steps 1 to 3 cover the three paths.
- **A caller grants too few permissions.** GitHub refuses the run at startup
  with a permissions error that names the job. The README lists the exact block,
  and the template carries it.
- **A Panoptikon release breaks the contract.** The default pin protects
  callers. A bump PR with a smoke run catches the break before callers get it.
- **Major tag moves are trusted.** Callers trust this repository's maintainers
  with `v0`. A high-assurance repository can pin a full commit SHA and let
  Renovate update it. The README says so.
- **Job-level `continue-on-error` hides a broken telemetry job.** The missing
  telemetry artifact and the warning line are the signal. The panoptikon weekly
  report follow-up counts runs without one.

## TODO

### Phase 1: Ship the review path

Layer: review-path (review and label pull requests, with optional triage)

Complexity: high (per-job permissions, OIDC minting, nested reusable triage, a
new triage-off branch and attestation checks must all stay correct together)

Risk: high (every adopting repository runs this path; only lint and a live smoke
run verify the job conditions and permissions)

- [ ] Add `workflows/reusable-panoptikon-review/` with `package.json` (version
      `0.0.0`), an empty `CHANGELOG.md`, and the workflow with the `triage`,
      `gate`, `quick` and `label` jobs ported from `pilot-review.yml`. Include
      the inputs and secrets from the contract tables, the version selection and
      pin rule, the download-and-verify block, the triage-off label read, the
      shared eligibility check, and SHA pins for every third-party action. Run
      the sync script so the copy in `.github/workflows/` matches. Add a `minor`
      changeset. Run smoke steps 1 to 3, 5 and 7 to 9.

### Phase 2: Add posting and isolated telemetry

Layer: post-telemetry (post reviews and send telemetry from an isolated job)

Complexity: high (the telemetry job's fail-open contract, artifact handoff and
secret boundary must hold across jobs, with no test that checks them)

Risk: high (an org-wide credential; a wrong secret reference leaks it to pull
request code, and only review and a live run can show it)

- [ ] Add the `post` job and the `telemetry` job as the design specifies,
      including the attestation check and the `dx-api-base-url` and
      `telemetry-mirror-url` inputs. Sync the copy. Run smoke steps 1, 4, 5
      and 6.

### Phase 3: Make adoption one click

Layer: adoption (adopt from the New workflow page and one README)

Complexity: low (a template, its properties file and a README in an existing
pattern)

Risk: medium (a wrong template breaks every new adopter, but only a live
template check verifies it)

- [ ] Add `workflow-templates/ai-code-review.yml` and
      `ai-code-review.properties.json`. Write
      `workflows/reusable-panoptikon-review/README.md` with the usage, the
      inputs, the secrets, the permissions, the onboarding checklist, triage
      off, turning the workflow off, SHA pinning for high-assurance callers, and
      a link to the panoptikon workflow contract. Run the template check from
      Verification.
