import { execFileSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const site = resolve(import.meta.dirname, "..");
const { chromium } = createRequire(resolve(site, "../../axolotl/package.json"))("playwright-core");
const url = process.env.SITE_URL || "http://localhost:4180";
const python = process.env.PYTHON || "python3";
const compare = resolve(site, "../scripts/compare.py");
const dir = mkdtempSync(join(tmpdir(), "mimikyu-hero-"));

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const ctx = await browser.newContext({ viewport: { width: 1440, height: 1200 }, deviceScaleFactor: 1 });
const lang = process.env.LANG_CODE || "ko";
await ctx.addInitScript((lang) => {
  localStorage.setItem("axolotl-prefs", JSON.stringify({ state: { mode: "dark", lang }, version: 0 }));
  localStorage.setItem("axolotl-consent", JSON.stringify({ state: { choice: "denied" }, version: 0 }));
}, lang);
const page = await ctx.newPage();
await page.goto(`${url}/mimikyu`, { waitUntil: "networkidle" });
await page.addStyleTag({ content: "[data-shot]{--bw:390px!important}.board{border-radius:0!important;box-shadow:none!important}" });
const buttons = page.locator("[data-shot] .runs button");
const count = await buttons.count();
for (let i = 0; i < count; i++) {
  await buttons.nth(i).click();
  await page.waitForTimeout(300);
  const design = join(dir, `design-${i + 1}.png`);
  const code = join(dir, `code-${i + 1}.png`);
  await page.locator('[data-board="design"]').screenshot({ path: design });
  await page.locator('[data-board="code"]').screenshot({ path: code });
  const out = execFileSync(python, ["-W", "ignore", compare, design, code, "--regions", "--output-dir", dir], { encoding: "utf8" });
  const r = JSON.parse(out);
  const regions = Object.values(r.regions ?? {}).map((v) => (typeof v === "number" ? v : v.match ?? v.match_rate));
  console.log(`${lang} run ${i + 1}: match ${r.overall_match}, regions [${regions.join(", ")}]`);
}
await browser.close();
