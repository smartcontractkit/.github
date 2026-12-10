import * as core from "@actions/core";
import * as exec from "@actions/exec";

import { installBinary } from "./download";

export interface ActionInputs {
  version: string;
  githubToken: string;
  releaseToken: string;
  orgToken: string;
  dryRun: boolean;
  skipReviewerRequests: boolean;
  allowNonOrgReviewers: boolean;
  verbose: boolean;
  noAi: boolean;
  aiApiKey: string;
  aiBaseUrl: string;
  logLevel: string;
}

function boolInput(name: string): boolean {
  return core.getInput(name) === "true";
}

export function readInputs(): ActionInputs {
  return {
    // Empty means the latest release; installBinary resolves the tag.
    version: core.getInput("version").trim(),
    githubToken: core.getInput("github-token"),
    releaseToken: core.getInput("release-token"),
    orgToken: core.getInput("org-token"),
    dryRun: boolInput("dry-run"),
    skipReviewerRequests: boolInput("skip-reviewer-requests"),
    allowNonOrgReviewers: boolInput("allow-non-org-reviewers"),
    verbose: boolInput("verbose"),
    noAi: boolInput("no-ai"),
    aiApiKey: core.getInput("ai-api-key"),
    aiBaseUrl: core.getInput("ai-base-url"),
    logLevel: core.getInput("log-level").trim(),
  };
}

export function maskSecrets(inputs: ActionInputs): void {
  for (const secret of [
    inputs.githubToken,
    inputs.releaseToken,
    inputs.orgToken,
    inputs.aiApiKey,
  ]) {
    if (secret !== "") {
      core.setSecret(secret);
    }
  }
}

export function buildArgs(inputs: ActionInputs): string[] {
  const args = ["analyze"];

  if (inputs.dryRun) {
    args.push("--dry-run");
  }
  if (inputs.skipReviewerRequests) {
    args.push("--skip-reviewer-requests");
  }
  if (inputs.allowNonOrgReviewers) {
    args.push("--allow-non-org-reviewers");
  }
  if (inputs.verbose) {
    args.push("--verbose");
  }
  if (inputs.noAi) {
    args.push("--no-ai");
  }
  if (inputs.logLevel !== "") {
    args.push("--log-level", inputs.logLevel);
  }

  return args;
}

function setOrDelete(
  env: { [key: string]: string },
  name: string,
  value: string,
): void {
  if (value === "") {
    delete env[name];
  } else {
    env[name] = value;
  }
}

// The child environment is the runner's environment minus the release token,
// plus the tokens pr-triage itself reads. The release token stays out of the
// analyzed repository's reach: for JavaScript actions the runner exports every
// input as INPUT_<NAME>, so the input copy is removed alongside the explicit
// variable.
export function buildChildEnv(
  inputs: ActionInputs,
  base: NodeJS.ProcessEnv = process.env,
): { [key: string]: string } {
  const env: { [key: string]: string } = {};
  for (const [name, value] of Object.entries(base)) {
    if (value !== undefined) {
      env[name] = value;
    }
  }

  delete env["INPUT_RELEASE-TOKEN"];

  env.GITHUB_TOKEN = inputs.githubToken;
  setOrDelete(env, "PR_TRIAGE_ORG_TOKEN", inputs.orgToken);
  setOrDelete(env, "PR_TRIAGE_AI_API_KEY", inputs.aiApiKey);
  setOrDelete(env, "PR_TRIAGE_AI_BASE_URL", inputs.aiBaseUrl);

  return env;
}

// The first pr-triage release with `mark-failed`. A pinned earlier release
// exits non-zero for the unknown command, which only warns.
export const MARK_FAILED_MIN_RELEASE = "v0.0.3";

function markFailedWarning(detail: string): string {
  return (
    `Could not mark the pull request as not analyzed: ${detail}. ` +
    `The pr-triage mark-failed command needs ${MARK_FAILED_MIN_RELEASE} or ` +
    `newer; raise the version input if it is pinned below that release.`
  );
}

// Mark the current head as not analyzed after a crashed analysis. Any failure
// here only warns: the job still fails with the analyze error. Dry runs and
// read-only callers get the flag before reaching this, and their token cannot
// write, so skip the call.
export async function markFailed(
  binPath: string,
  inputs: ActionInputs,
): Promise<void> {
  if (inputs.dryRun) {
    return;
  }

  try {
    const exitCode = await exec.exec(binPath, ["mark-failed"], {
      env: buildChildEnv(inputs),
      ignoreReturnCode: true,
    });
    if (exitCode !== 0) {
      core.warning(markFailedWarning(`it exited with code ${exitCode}`));
    }
  } catch (error) {
    core.warning(
      markFailedWarning(error instanceof Error ? error.message : String(error)),
    );
  }
}

export async function run(): Promise<void> {
  try {
    const inputs = readInputs();
    maskSecrets(inputs);

    const binPath = await installBinary({
      version: inputs.version,
      githubToken: inputs.githubToken,
      releaseToken: inputs.releaseToken,
    });

    let analyzeError: string | undefined;
    try {
      const exitCode = await exec.exec(binPath, buildArgs(inputs), {
        env: buildChildEnv(inputs),
        ignoreReturnCode: true,
      });
      if (exitCode !== 0) {
        analyzeError = `pr-triage analyze exited with code ${exitCode}`;
      }
    } catch (error) {
      analyzeError = error instanceof Error ? error.message : String(error);
    }

    if (analyzeError !== undefined) {
      await markFailed(binPath, inputs);
      core.setFailed(analyzeError);
    }
  } catch (error) {
    core.setFailed(error instanceof Error ? error.message : String(error));
  }
}
