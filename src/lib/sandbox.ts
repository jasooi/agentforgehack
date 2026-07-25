import { Daytona } from "@daytonaio/sdk";

/**
 * Honest Daytona integration: when an agent needs to RUN code it wrote
 * (e.g. compositing a Campaign Visual from the spec + the real source image),
 * run it in an isolated, disposable sandbox instead of on your server.
 *
 * This is optional — the core pipeline works without it. Turn it on for the
 * "the agent wrote and safely executed its own code" beat in the demo.
 *
 * Reads DAYTONA_API_KEY from env.
 */
export async function runInSandbox(
  code: string,
  language: "typescript" | "python" = "python",
): Promise<{ exitCode: number; output: string }> {
  const daytona = new Daytona();
  const sandbox = await daytona.create({ language });
  try {
    const res = await sandbox.process.codeRun(code);
    return { exitCode: res.exitCode ?? 0, output: res.result ?? "" };
  } finally {
    await sandbox.delete().catch(() => {});
  }
}
