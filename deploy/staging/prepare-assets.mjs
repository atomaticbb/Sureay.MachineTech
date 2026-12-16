import { readFile, writeFile } from "node:fs/promises";

const publicDir = new URL("../../dist/public/", import.meta.url);
const index = new URL("index.html", publicDir);
const html = await readFile(index, "utf8");
if (!html.includes("<head>")) throw new Error("Missing <head> in staging build");
const robots = '<meta name="robots" content="noindex,nofollow" />';
if (!html.includes(robots)) {
  await writeFile(index, html.replace("<head>", "<head>\n    " + robots));
}
await writeFile(new URL("robots.txt", publicDir), "User-agent: *\nDisallow: /\n");
