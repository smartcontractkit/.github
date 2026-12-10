# Phase 1 handoff: Mark the pull request when analyze fails

## Done

- `actions/pr-triage/src/run.ts` now runs `pr-triage analyze` with
  `ignoreReturnCode: true`. A non-zero exit code becomes
  `pr-triage analyze exited with code <n>`; a rejection (child killed by a
  signal) keeps its error message.
- New exported `markFailed(binPath, inputs)` runs `pr-triage mark-failed` with
  `buildChildEnv(inputs)` and `ignoreReturnCode: true`. It returns early on
  `dryRun`, and any non-zero exit or rejection becomes a `core.warning` that
  names `MARK_FAILED_MIN_RELEASE`. `run()` calls it before `core.setFailed`, so
  the job always fails with the analyze error.
- `installBinary` still sits outside the mark path: a throw goes straight to
  `setFailed`, with no exec call.
- `src/__tests__/run.test.ts` covers: analyze exit 0, analyze exit 2 (mark
  shares the analyze env and drops `INPUT_RELEASE-TOKEN`), analyze rejection,
  dry-run skip, `mark-failed` non-zero exit, `mark-failed` rejection, and a
  failed install. `core.warning` was added to the mocked `@actions/core`.
- `dist/index.js` rebuilt with `pnpm build:affected`.
- `actions/pr-triage/README.md` gained a "Failures" section covering the mark,
  the best-effort warning, the `pr-triage` v0.0.3 minimum, and the dry-run skip.
- Added `.changeset/mark-failed-analysis-pr-triage.md` (minor).

## Deviations

- The design says a failed mark "becomes a `core.warning` naming the release
  that added the command". The sibling `pr-triage` change has not shipped, so no
  release tag exists yet. I used `v0.0.3` (the next tag after the current
  `v0.0.2`) in `MARK_FAILED_MIN_RELEASE`, the README, and the changeset. If the
  sibling change ships under a different tag, update the constant, the README
  sentence, and the changeset before merging.
- The design's dry-run rationale says fork pull requests set `dry-run`. In this
  repo's `reusable-pr-triage.yml`, fork pull requests are skipped by the
  `fork-skip` job instead. The skip is still correct for direct callers that
  pass `dry-run: true`; the README wording says only that dry runs write
  nothing.
- `check-types` is not part of the repo scripts; I ran
  `npx nx run pr-triage:check-types` manually. It passes.

## Open issues

- Merge this after the `pr-triage` release that carries `mark-failed`. Until
  then the code path is a warning-only no-op.
- The CLI's `mark-failed` behavior (skip rules, label clearing) is not verified
  here. The design's manual check on a scratch PR with a broken `.pr-triage/`
  rule still needs the released binary.

## Files touched

- `actions/pr-triage/src/run.ts`
- `actions/pr-triage/src/__tests__/run.test.ts`
- `actions/pr-triage/dist/index.js` (rebuilt)
- `actions/pr-triage/README.md`
- `.changeset/mark-failed-analysis-pr-triage.md`
- `changes/mark-failed-analysis/design.md` (tasks ticked)

## Next-phase notes

- This is the only phase in the design. After the sibling release, run the
  manual scratch-PR check from the design's Verification section.
- `MARK_FAILED_MIN_RELEASE` is exported so the tests can pin the warning hint;
  keep it in sync with the docs when the release tag is known.
