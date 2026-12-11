import { readFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { execFileSync } from "node:child_process";

const site = resolve(import.meta.dirname, "..");
const { chromium } = createRequire(resolve(site, "../../axolotl/package.json"))("playwright-core");
const url = process.env.SITE_URL || "http://localhost:4180";

const font = `-apple-system, BlinkMacSystemFont, "SF Pro Display", "Apple SD Gothic Neo", "Pretendard", system-ui, sans-serif`;
const mono = `ui-monospace, "SF Mono", Menlo, monospace`;
const base = `*{margin:0;box-sizing:border-box}html,body{width:100%;height:100%}body{font-family:${font};-webkit-font-smoothing:antialiased}`;
const symbol = (ink, miss, size) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 32 32"><rect x="9" y="9" width="17" height="17" rx="4.5" fill="none" stroke="${miss}" stroke-width="2"/><rect x="5" y="5" width="17" height="17" rx="4.5" fill="${ink}"/></svg>`;
const grid = (c, s) => `linear-gradient(${c} 1px, transparent 1px) 0 0 / ${s}px ${s}px, linear-gradient(90deg, ${c} 1px, transparent 1px) 0 0 / ${s}px ${s}px`;

const jobs = [
  ["public/icon-32.png", 32, 32, `<body style="display:grid;place-items:center">${symbol("#121316", "#e62e5c", 30)}</body>`],
  ["public/icon-180.png", 180, 180, `<body style="background:#f5f4ef;display:grid;place-items:center">${symbol("#121316", "#e62e5c", 132)}</body>`],
  [
    "public/og/home.png",
    1200,
    630,
    `<body style="background:${grid("rgb(18 19 22 / .05)", 32)}, #f5f4ef;padding:68px 76px;display:flex;flex-direction:column;justify-content:space-between;color:#121316">
      <div style="display:flex;align-items:center;gap:14px">${symbol("#121316", "#e62e5c", 46)}<b style="font-size:34px;letter-spacing:-0.02em">Mimikyu</b></div>
      <div>
        <p style="font-size:104px;font-weight:700;letter-spacing:-0.055em;line-height:1.06">비슷하게 말고,<br><span style="position:relative;display:inline-block">똑같이.<span style="position:absolute;inset:-2px -8px 2px -4px;border:3px solid #e62e5c;border-radius:12px;transform:translate(9px,6px)"></span></span></p>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;font:500 22px ${mono};color:#585a61">
        <span>CTA x: expected 436.5 / <span style="color:#e62e5c">actual 373.0</span></span>
        <span>Figma → code · ≥ 99%</span>
      </div>
    </body>`,
  ],
];

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
for (const [out, width, height, body] of jobs) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${base}</style></head>${body}</html>`);
  await page.waitForTimeout(150);
  await page.screenshot({ path: join(site, out), omitBackground: out.endsWith("-32.png") });
  await page.close();
}

for (const scheme of ["light", "dark"]) {
  const ctx = await browser.newContext({ viewport: { width: 1400, height: 1000 }, deviceScaleFactor: 2, colorScheme: scheme });
  await ctx.addInitScript((s) => {
    localStorage.setItem("axolotl-prefs", JSON.stringify({ state: { mode: s, lang: "en" }, version: 0 }));
    localStorage.setItem("axolotl-consent", JSON.stringify({ state: { choice: "denied" }, version: 0 }));
  }, scheme);
  const page = await ctx.newPage();
  await page.goto(`${url}/mimikyu?phase=0`, { waitUntil: "networkidle" });
  const frame = page.locator("[data-shot]");
  await frame.evaluate((el) => {
    el.style.width = "1080px";
    el.style.height = "700px";
    el.style.aspectRatio = "auto";
    el.style.borderRadius = "0";
    el.style.boxShadow = "none";
  });
  await page.waitForTimeout(1200);
  const png = join(site, `card-${scheme}.png`);
  await frame.screenshot({ path: png });
  execFileSync("cwebp", ["-quiet", "-q", "88", "-resize", "1080", "700", png, "-o", join(site, "public", `card-${scheme}.webp`)]);
  rmSync(png);
  await ctx.close();
}
await browser.close();
console.log("share images written");
