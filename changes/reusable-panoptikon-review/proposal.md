---
slug: reusable-panoptikon-review
status: designed
created: "2026-12-16"
summary:
  Add a versioned reusable Panoptikon review workflow and a workflow template,
  so a repository adopts Panoptikon with one short caller.
accepted_by:
  - Adam Hamrick
accepted_at: "2026-12-16T16:19:45Z"
tickets:
  - jira:DX-5947
complexity: high
risk: high
---

# Add a reusable Panoptikon review workflow

## Context

Panoptikon is an AI code reviewer that runs in adopting repositories' pull
request workflows. Each adopting repository keeps its own copy of a caller that
points at a mutable ref in the internal `smartcontractkit/panoptikon`
repository. Every copy repeats the permissions, secrets and variables, no shared
place reviews that contract, and the org-wide GetDX token is about to reach all
of them.

Today, to adopt, a repository needs:

- the copied caller, with a permissions block that covers every job;
- the secrets `PANOPTIKON_FIREWORKS_API_KEY` and `PR_TRIAGE_AI_API_KEY`, and
  optionally `DX_API_TOKEN` and `TELEMETRY_MIRROR_TOKEN`;
- the variable `DX_API_BASE_URL`, set by hand to the same value everywhere;
- a token catalog entry that opts the repository in to the `panoptikon` and
  `pr-triage` token presets.

The org wants Panoptikon on many repositories, and possibly on all of them. With
today's shape, each new repository adds one more copy to fix by hand, and no
shared place reviews the caller contract or the secret scoping.

The workflow always runs the reusable pr-triage workflow before it reviews. A
repository that already runs pr-triage on every pull request therefore runs it
twice and gets two triage reports.

The org-wide GetDX token makes secret scoping an org concern. The panoptikon
change
[telemetry-job-isolation](https://github.com/smartcontractkit/panoptikon/blob/DX-5947/reusable-telemetry/changes/telemetry-job-isolation/proposal.md)
moves the telemetry send to its own job in the pilot workflow first. This change
carries that boundary into the shared workflow.

```mermaid
flowchart LR
  R["adopting repo\ncopied caller"] -->|"mutable v0-pilot ref"| W["panoptikon repo\nreusable workflow"]
  W --> T["triage (always)"]
  T --> G["gate + quick + label + post"]
  G --> X["telemetry job"]
```

## Goals and non-goals

**Why now:** more repositories are asking to adopt, and the GetDX org secret is
rolling out. One reviewed workflow should decide which job gets which secret
before the org secret reaches many repositories.

**Success looks like:**

- This repository ships `reusable-panoptikon-review` in the `reusable-pr-triage`
  pattern: source, package metadata, README, changelog, changeset, synced copy
  and a `reusable-panoptikon-review/v0` tag.
- An org workflow template puts the caller on every repository's **Actions → New
  workflow** page. The README links to the template and does not copy it.
- The caller holds only the trigger, the permissions, any review options, and
  each secret forwarded by name. The README forbids `secrets: inherit`.
- The README lists every onboarding step in one checklist: the caller, the
  secrets, and the token catalog entry. No step lives only in the panoptikon
  docs.
- The workflow pins a Panoptikon release by default. A caller can override the
  version to test a new release before this repository bumps the default.
- Triage is an input. With triage off, the gate reads the `risk:` and
  `complexity:` labels already on the pull request. A missing label skips the
  review with a notice and does not fail the run.
- Only the telemetry job references the GetDX and mirror secrets. It has no pull
  request checkout and no model key. It downloads and verifies its own binary,
  reads the review artifact only as data, and cannot fail the run.
- Every job downloads Panoptikon assets with a SHA-256 check and verifies the
  build provenance attestation of the panoptikon release workflow.
- Every third-party action is pinned to a full commit SHA.
- `DX_API_BASE_URL` defaults to the org's GetDX instance.

**Non-goals:**

- Changing review logic, model routing, prompts, comment format, posting rules
  or the telemetry record.
- Moving the Panoptikon CLI, prompt bundle or evaluation harness here.
- Running Panoptikon on every repository now, or enforcing it with org rulesets.
  The design must not block a later rollout through required workflows.
- Editing adopting repositories' callers, provisioning org secrets, setting
  secret repository access, or adding token catalog entries. Those are human
  steps that the README lists.
- Enabling fork pull request reviews or using `pull_request_target`.
- Automating the default pin bump after a Panoptikon release. That is a
  follow-up.

## Decision

```mermaid
flowchart LR
  subgraph Before
    B1["adopting repo\ncopied caller"] -->|"v0-pilot ref"| B2["panoptikon repo\nreusable workflow"]
    B2 --> B3["triage always"]
  end
  subgraph After
    A0["workflow template"]:::new -.->|"New workflow page"| A1
    A1["adopting repo\nshort caller"] -->|"reusable-panoptikon-review/v0"| A2["this repo\nreusable-panoptikon-review"]:::new
    A2 --> A3["triage (optional)"]:::new
    A3 --> A4["gate + quick + label + post\n(no DX token)"]
    A4 --> A5["telemetry job\n(DX token, no PR checkout)"]
    A2 -->|"checksum + attestation"| A6["panoptikon releases"]
  end
  classDef new stroke-width:3px
```

Add a versioned reusable Panoptikon review workflow and an org workflow template
to this repository, following the `reusable-pr-triage` pattern. The workflow
runs the existing pipeline with the telemetry job split out, an optional triage
step, a pinned and attested Panoptikon release, and SHA-pinned actions. The
caller grants the permissions and forwards each secret by name. Panoptikon
releases stay in the panoptikon repository.

### What a caller changes

**Today.** A person copies this caller from the panoptikon repository into
`.github/workflows/ai-code-review.yml`. Then they set two repository variables
for the options, and `DX_API_BASE_URL` for telemetry:

```yaml
name: Panoptikon AI Code Review
on:
  pull_request:
    types: [review_requested]
jobs:
  pilot:
    permissions:
      contents: read
      actions: read
      pull-requests: write
      issues: write
      id-token: write
    uses: smartcontractkit/panoptikon/.github/workflows/pilot-review.yml@v0-pilot
    with:
      review_bots:
        ${{ vars.PANOPTIKON_REVIEW_BOTS ||
        '["Copilot","copilot-pull-request-reviewer[bot]"]' }}
      post: ${{ vars.PANOPTIKON_POST == 'true' }}
    secrets:
      PANOPTIKON_FIREWORKS_API_KEY: ${{ secrets.PANOPTIKON_FIREWORKS_API_KEY }}
      PR_TRIAGE_AI_API_KEY: ${{ secrets.PR_TRIAGE_AI_API_KEY }}
      DX_API_TOKEN: ${{ secrets.DX_API_TOKEN }}
      TELEMETRY_MIRROR_TOKEN: ${{ secrets.TELEMETRY_MIRROR_TOKEN }}
```

**After.** A person picks **Panoptikon AI Code Review** on the **Actions → New
workflow** page. The file it creates needs no edits and no repository variables:

```yaml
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

| Step                        | Today                                                            | After                                                 |
| --------------------------- | ---------------------------------------------------------------- | ----------------------------------------------------- |
| Get the caller              | Copy a file from the panoptikon repository                       | Pick the template on the **New workflow** page        |
| Workflow ref                | Mutable `v0-pilot`                                               | Versioned major tag `reusable-panoptikon-review/v0`   |
| Release pin                 | Set in panoptikon's workflow, changes without notice             | Set in the shared workflow, changes only by a release |
| Options                     | Repository variables `PANOPTIKON_REVIEW_BOTS`, `PANOPTIKON_POST` | Defaults; optional `with:` inputs in the caller       |
| Telemetry endpoint          | Repository variable `DX_API_BASE_URL`, set by hand               | Default to the org GetDX instance                     |
| Secrets                     | Four, forwarded by name                                          | Three, forwarded by name (mirror token is optional)   |
| Repo already runs pr-triage | Triage runs twice                                                | `run-triage: false`                                   |
| Setup instructions          | H-steps in panoptikon `docs/p1-plan.md`                          | One checklist in the shared workflow's README         |

**Why this way:** the strongest alternative is to keep the reusable workflow in
the panoptikon repository and have callers pin one of its release tags. That
fixes the mutable ref and keeps the workflow and binary in one release. It loses
on org-wide adoption: workflow templates come only from this repository, the
org's workflow owners review shared CI here, and adopters find all shared
callers in one README format. The cost is a second release step for each
Panoptikon release that callers should get. The version override input and the
panoptikon workflow contract keep that cost small. A separate telemetry-only
reusable workflow was rejected because it splits one pipeline across two owners.

This repository is public. The workflow names internal repositories, token
presets and the GetDX host, as `reusable-pr-triage` already does. None of these
is a credential.

**Complexity: high.** The worker must keep OIDC token minting, per-job
permissions, secret scoping, cross-job artifacts and fail-open telemetry correct
across nested reusable workflows. It must not add a path where artifact content
becomes a command.

**Risk: high.** The workflow handles an org-wide credential and runs on every
adopting repository's pull requests. `actionlint` and `pnpm workflows:check`
check syntax and sync only. Secret scoping and permissions need careful review
and a live smoke run before callers migrate.
