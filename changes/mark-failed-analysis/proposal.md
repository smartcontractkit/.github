---
slug: mark-failed-analysis
status: implementing
created: "2026-12-01"
tickets:
  - jira:DX-5819
complexity: low
risk: low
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
