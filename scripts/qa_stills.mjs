// QA: render a set of stills from a composition and tile them into a contact sheet.
// node scripts/qa_stills.mjs <compositionId> <outDir> <frame,frame,...> [scale]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition, openBrowser } from "@remotion/renderer";
import { execSync } from "node:child_process";
import fs from "node:fs";
const [id, out, list, scale = "0.33"] = process.argv.slice(2);
const frames = list.split(",").map(Number);
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) fs.unlinkSync(`${out}/${f}`);
const serveUrl = await bundle({ entryPoint: "src/index.ts" });
const browser = await openBrowser("chrome", { browserExecutable: "/opt/pw-browsers/chromium_headless_shell" });
const comp = await selectComposition({ serveUrl, id, puppeteerInstance: browser });
for (const [i, frame] of frames.entries())
  await renderStill({ composition: comp, serveUrl, frame, output: `${out}/${String(i).padStart(3, "0")}.jpg`, imageFormat: "jpeg", scale: Number(scale), puppeteerInstance: browser });
await browser.close({ silent: true });
const cols = 4;
execSync(`ffmpeg -hide_banner -loglevel error -y -pattern_type glob -i '${out}/*.jpg' -vf "drawtext=text='%{n}':x=8:y=8:fontsize=28:fontcolor=yellow:box=1:boxcolor=black,tile=${cols}x${Math.ceil(frames.length / cols)}:padding=4" -frames:v 1 ${out}/sheet.png`);
console.log("sheet:", `${out}/sheet.png`);
