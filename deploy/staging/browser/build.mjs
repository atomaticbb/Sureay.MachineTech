import { spawnSync } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { fileURLToPath } from "node:url";
import chromium, { inflate } from "@sparticuz/chromium";

const production = process.argv[2] === "--production";
if (process.argv.length > (production ? 3 : 2)) {
  throw new Error("Usage: node build.mjs [--production]");
}
const project = fileURLToPath(new URL("../../../", import.meta.url));
const scratch = await mkdtemp(join(tmpdir(), "sureay-staging-chromium-"));
process.env.TMPDIR = scratch;
try {
  const executable = await chromium.executablePath();
  const env = { ...process.env, PUPPETEER_EXECUTABLE_PATH: executable };
  let probe = spawnSync(executable, ["--version"], { env, encoding: "utf8" });
  if (probe.status !== 0 && probe.stderr?.includes("error while loading shared libraries")) {
    // Minimal Linux images may lack NSS. The pinned browser package ships its matching libraries.
    const archive = new URL("../../bin/al2023.tar.br", import.meta.resolve("@sparticuz/chromium"));
    const dir = await inflate(fileURLToPath(archive));
    env.LD_LIBRARY_PATH = [join(dir, "lib"), env.LD_LIBRARY_PATH].filter(Boolean).join(delimiter);
    probe = spawnSync(executable, ["--version"], { env, encoding: "utf8" });
  }
  if (probe.status !== 0) throw probe.error ?? new Error(probe.stderr || "Chromium failed to start");
  console.log(probe.stdout.trim());
  if (production) {
    env.NODE_ENV = "production";
    env.PRERENDER_LANGS = "all";
  }
  const scripts = production ? ["build", "test:seo"] : ["build:staging"];
  for (const script of scripts) {
    const result = spawnSync("pnpm", ["run", script], { cwd: project, env, stdio: "inherit" });
    if (result.error) throw result.error;
    if (result.status !== 0) {
      process.exitCode = result.status ?? 1;
      break;
    }
  }
} finally {
  await rm(scratch, { recursive: true, force: true });
}
