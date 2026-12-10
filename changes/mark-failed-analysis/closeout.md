# Close-out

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
