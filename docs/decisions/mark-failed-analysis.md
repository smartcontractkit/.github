---
id: adr-mark-failed-analysis
title: Mark a pull request whose pr-triage run crashed
type: decision
summary:
  The action runs `pr-triage mark-failed` itself when `analyze` exits non-zero,
  then fails with the original error.
touched:
  - .changeset
  - actions/pr-triage
  - actions/pr-triage/dist
  - actions/pr-triage/src
  - actions/pr-triage/src/__tests__
closed: "2026-12-10"
tickets:
  - jira:DX-5819
---

# Mark a pull request whose pr-triage run crashed

## Context

The `pr-triage` action downloads the release binary and runs
`pr-triage analyze`. When analysis fails, the pull request keeps the labels and
report comment from its previous head. A PR author can push a benign commit, get
`risk:low`, then push a risky commit that also breaks analysis, and the PR keeps
showing `risk:low`.

The `pr-triage` change of the same name (`mark-failed-analysis`) fixes most of
this inside the CLI: on an analysis error it clears the level labels, adds
`pr-triage:analysis-failed`, and marks the report comment. It cannot cover a
process that dies: out of memory, a stack overflow, or a panic on a worker
goroutine. For that it adds an Actions-only `pr-triage mark-failed` command,
meant to run after the analyze step fails. `dogfood.yml` in `pr-triage` runs it;
the action here does not.

## Goals and non-goals

Goal: every caller of the action, through the reusable workflow or directly,
gets a marked pull request when `pr-triage analyze` exits non-zero for any
reason.

Non-goals:

- Marking failures before the binary is installed. A failed download is not
  caused by the pull request, and there is no binary to run.
- Choosing a level for the unanalyzed head. That is the CLI's call.

## Decision

```mermaid
flowchart LR
  subgraph Before
    I1[install binary] --> A1[analyze]
    A1 -->|non-zero exit| F1[setFailed<br/>old labels stay]
  end
  subgraph After
    I2[install binary] --> A2[analyze]
    A2 -->|non-zero exit,<br/>not dry run| M2[NEW: pr-triage mark-failed]
    M2 --> F2[setFailed<br/>with analyze's error]
  end
```

The action runs `pr-triage mark-failed` itself when `analyze` exits non-zero,
then fails with the original error. The command is idempotent, so running it
after an error the CLI already marked writes nothing.

Putting it in the action beats a step in the reusable workflow: the action
already holds the binary path and token, and it also covers repositories that
call the action directly.

`complexity: low` because it is one extra child process in `run.ts` with a skip
rule. `risk: low` because a failed mark only logs a warning and the job still
fails on the analyze error; unit tests over `run` cover each path.

## Overview

The `pr-triage` action now marks the pull request before it fails the step when
`pr-triage analyze` crashes.

```mermaid
flowchart LR
  I[install release binary] --> A[analyze<br/>ignoreReturnCode]
  A -->|exit 0| D[done]
  A -->|non-zero exit<br/>or killed| K{dry run?}
  K -->|yes| F[setFailed<br/>with the analyze error]
  K -->|no| M[mark-failed<br/>same child env]
  M -->|exit 0| F
  M -->|non-zero or throw| W[warning<br/>names v0.0.3] --> F
```

## Consequences

- Easier: a crashed analyze can no longer leave the previous head's `risk:*`
  labels and "analyzed" report comment on the pull request. The CLI clears them
  when it can report; the action covers the runs where it cannot.
- Easier: direct callers of the action get the behavior without adopting the
  reusable workflow, because the mark lives in the action.
- Harder: a caller that pins `version` below v0.0.3 sees one warning per failed
  analyze, since the command is unknown to that release.
- Revisit: the minimum release constant is a guess until the sibling `pr-triage`
  change ships a tag. It lives in one place in `src/run.ts`, the README, and the
  changeset.

## Alternatives considered

- **An `if: failure()` step in `reusable-pr-triage.yml`.** Rejected: it would
  need the binary path and token from the action's step, and it would miss
  repositories that call `actions/pr-triage` directly.
- **Running `mark-failed` on every exit, including success.** Rejected: it would
  write nothing but still cost an API round trip per run.
- **Not marking after a killed process.** Rejected: out-of-memory kills, stack
  overflows, and panics on a worker goroutine are exactly the cases the CLI's
  in-process publish cannot cover.

## Implementation notes

- `analyze` runs with `ignoreReturnCode: true`; `run()` turns a non-zero code
  into `pr-triage analyze exited with code <n>` and keeps a rejection's own
  message. Both paths mark before `core.setFailed`.
- `markFailed` never throws. A non-zero exit or rejection from `mark-failed`
  becomes a `core.warning`, and the step still fails with the analyze error. The
  tests pin that.
- The mark reuses `buildChildEnv(inputs)`, so the release token stays out of the
  child exactly as it does for `analyze`.
- `dry-run: true` skips the mark; that mode writes nothing and its token may
  lack write access.
- An install failure still goes straight to `setFailed` with no CLI call: a
  failed download is not caused by the pull request.
- In this repo's reusable workflow, fork pull requests are skipped by the
  `fork-skip` job rather than passed `dry-run`, so the dry-run skip only serves
  direct callers. The design's rationale said otherwise.

## Follow-ups

- Set `MARK_FAILED_MIN_RELEASE` (and the README and changeset wording) to the
  tag the sibling `pr-triage` change actually ships, then merge this after that
  release.
- Run the reusable workflow on a scratch PR with a broken `.pr-triage/` rule
  once the release lands, and confirm the level labels clear and the report
  comment flips to "not analyzed".

## Docs checked

None: `good-vibes docs impact --base 6beb5fa8` listed no living docs.
