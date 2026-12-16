import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import chromium, { inflate } from "@sparticuz/chromium";

export async function pinnedBrowserOptions() {
  const executablePath = await chromium.executablePath();
  try {
    execFileSync(executablePath, ["--version"], { stdio: "pipe" });
    return { executablePath };
  } catch (error) {
    if (!String(error.stderr).includes("error while loading shared libraries")) throw error;
    const archive = new URL("../../bin/al2023.tar.br", import.meta.resolve("@sparticuz/chromium"));
    const lib = path.join(await inflate(fileURLToPath(archive)), "lib");
    const LD_LIBRARY_PATH = [lib, process.env.LD_LIBRARY_PATH].filter(Boolean).join(path.delimiter);
    return { executablePath, env: { ...process.env, LD_LIBRARY_PATH } };
  }
}
