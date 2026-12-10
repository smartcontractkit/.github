# Design: Mark a pull request whose pr-triage run crashed

## Key decisions

**Approach:** The action runs `pr-triage mark-failed` itself after a failed
analyze, because it already holds the binary path and the child environment, and
a step in the reusable workflow would miss repositories that call the action
directly.

**Touches:** `actions/pr-triage` only: `src/run.ts`, its tests, the rebuilt
`dist/`, and the README. The reusable workflow and the CLI are unchanged here.

**Done when:** A non-zero or killed analyze marks the pull request as not
analyzed before the step fails with the analyze error, and a failed mark only
warns.

## Context

`actions/pr-triage` is a TypeScript action. `run()` in `src/run.ts` reads
inputs, masks secrets, installs the release binary with `installBinary`, and
runs `exec.exec(binPath, buildArgs(inputs), { env: buildChildEnv(inputs) })`.
Any throw, including the non-zero exit `exec.exec` turns into a rejection, ends
in `core.setFailed`.

The `pr-triage` side (its `mark-failed-analysis` change) adds:

- an in-process failure publish on analysis errors, and
- `pr-triage mark-failed`, an Actions-only command that reads the event payload
  and `GITHUB_TOKEN`, marks the pull request's current head as not analyzed, and
  exits 0 when it marked or skipped. It skips when the owned report comment
  already reports that head, or when the failure mark for that head is already
  there, so it is safe to run twice.

```mermaid
flowchart LR
  R[run] --> I[installBinary]
  I --> E[exec analyze]
  E -->|reject| S[setFailed]
```

## Approach

`run()` runs `analyze` with `ignoreReturnCode: true` and treats a non-zero code,
or a rejection from `exec.exec` (a child killed by a signal), as a failed
analysis. On failure it calls a new `markFailed(binPath, inputs)` and then calls
`core.setFailed` with the analyze error, so the job's failure stays the analyze
step's.

```mermaid
sequenceDiagram
  participant Run as run()
  participant Bin as pr-triage
  Run->>Bin: analyze (ignoreReturnCode)
  Bin-->>Run: exit code / reject
  alt code 0
    Run-->>Run: done
  else non-zero or reject
    alt dry-run
      Run-->>Run: skip mark
    else
      Run->>Bin: mark-failed (same env)
      Bin-->>Run: exit code
      Note over Run: non-zero mark: core.warning only
    end
    Run-->>Run: setFailed(analyze error)
  end
```

`markFailed` rules:

- **Skip on dry run.** `inputs.dryRun` is set for fork pull requests and
  read-only callers, whose token cannot write.
- **Same environment.** It runs with `buildChildEnv(inputs)`, so the release
  token stays out of the child as it does for `analyze`.
- **Never masks the real error.** A failure of `mark-failed` itself, including
  "unknown command" from a pinned `version` older than the release that added
  it, becomes a `core.warning` naming the release that added the command. The
  step still fails with the analyze error.
- **No install, no mark.** A throw from `installBinary` goes straight to
  `setFailed`, as today.

The reusable workflow needs no edit: it calls the action, so a new action tag
carries the behavior.

Rejected:

- **An `if: failure()` step in `reusable-pr-triage.yml`.** It would need the
  binary path and token from the action's step, and it misses repositories that
  call the action directly.
- **Running `mark-failed` on every exit.** On success it would edit nothing but
  still cost an API round trip.

## Verification

- `run.test.ts` with `@actions/exec` mocked:
  - analyze exits 0: `mark-failed` is not run and `setFailed` is not called.
  - analyze exits 2: `mark-failed` runs with the same env as analyze (no
    `INPUT_RELEASE-TOKEN`), then `setFailed` carries the analyze exit message.
  - analyze rejects (signal): same as exit 2.
  - dry run with analyze exit 2: `mark-failed` is not run; `setFailed` is
    called.
  - `mark-failed` exits 1: `core.warning` is called with the release hint;
    `setFailed` still carries the analyze error.
  - `installBinary` throws: no exec call at all.
- After the first `pr-triage` release with `mark-failed`, run the reusable
  workflow on a scratch PR in a test repo with a broken `.pr-triage/` rule; the
  labels clear and the comment flips to "not analyzed".
- `pnpm lint:affected`, `pnpm test:affected`, `pnpm build:affected`, and
  `pnpm workflows:check` are green.

## Risks

- **Release order.** The action calls a command that only exists after the
  `pr-triage` change ships in a release. Until then every failure logs the
  warning and nothing else changes. Merge this after that release, or accept the
  warning window.
- **Clearing a good report.** The skip rules live in the CLI, which `pr-triage`
  tests with fake clients. This side only decides when to call it.
- **Masked failures.** A bug that made `markFailed` throw could replace the
  analyze error. The call is wrapped so its own errors become warnings, and the
  tests pin that `setFailed` always carries the analyze error.

## TODO

### Phase 1: Mark the pull request when analyze fails

Complexity: low (one extra child process in an existing function, following its
current env and error handling)

Risk: low (unit tests cover every exit path, and a failed mark only warns)

- [x] Run `analyze` with `ignoreReturnCode`, add `markFailed` with the dry-run
      skip and warning-only errors, and call it before `setFailed` on a non-zero
      exit or rejection; cover each path in `run.test.ts` and rebuild `dist/`.
- [x] Docs: describe failure marking and the minimum `pr-triage` release in
      `actions/pr-triage/README.md`, and add a minor changeset for
      `actions/pr-triage`.
