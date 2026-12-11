import { readFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { execFileSync } from "node:child_process";

const site = resolve(import.meta.dirname, "..");
const { chromium } = createRequire(resolve(site, "../../axolotl/package.json"))("playwright-core");
const url = process.env.SITE_URL || "http://localhost:4180";

const font = `-apple-system, BlinkMacSystemFont, "SF Pro Display", "Apple SD Gothic Neo", "Pretendard", system-ui, sans-serif`;
const mono = `ui-monospace, 'SF Mono', Menlo, monospace`;
const base = `*{margin:0;box-sizing:border-box}html,body{width:100%;height:100%}body{font-family:${font};-webkit-font-smoothing:antialiased}`;
const symbol = (ink, miss, size) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 32 32"><rect x="9" y="9" width="17" height="17" rx="1.5" fill="none" stroke="${miss}" stroke-width="2"/><rect x="5" y="5" width="17" height="17" rx="1.5" fill="${ink}"/></svg>`;

const jobs = [
  ["public/icon-32.png", 32, 32, `<body style="display:grid;place-items:center">${symbol("#121316", "#e62e5c", 30)}</body>`],
  ["public/icon-180.png", 180, 180, `<body style="background:#f4f5f6;display:grid;place-items:center">${symbol("#121316", "#e62e5c", 132)}</body>`],
  [
    "public/og/home.png",
    1200,
    630,
    `<body style="background:#08090a;color:#f4f5f6;position:relative;overflow:hidden">
      <div style="position:absolute;inset:72px 80px 64px;display:flex;flex-direction:column;justify-content:space-between">
        <div style="display:flex;align-items:center;gap:14px;font-size:26px;font-weight:600;letter-spacing:-0.01em">${symbol("#f4f5f6", "#ff6b98", 34)}Mimikyu</div>
        <p style="font-size:72px;font-weight:600;letter-spacing:-0.035em;line-height:1.12">AI가 시안을 멋대로 바꾸는 거,<br>이제 안 봐도 돼요.</p>
        <div style="display:flex;justify-content:space-between;padding-top:22px;border-top:1px solid rgb(255 255 255 / .1);font-size:20px;color:#8b8f97"><span>Figma 시안을 그대로 웹 코드로 옮겨요</span><span style="font-family:${mono};font-size:18px">axolotl.zip/mimikyu</span></div>
      </div>
    </body>`,
  ],
  [
    "public/og/home-en.png",
    1200,
    630,
    `<body style="background:#08090a;color:#f4f5f6;position:relative;overflow:hidden">
      <div style="position:absolute;inset:72px 80px 64px;display:flex;flex-direction:column;justify-content:space-between">
        <div style="display:flex;align-items:center;gap:14px;font-size:26px;font-weight:600;letter-spacing:-0.01em">${symbol("#f4f5f6", "#ff6b98", 34)}Mimikyu</div>
        <p style="font-size:78px;font-weight:600;letter-spacing:-0.035em;line-height:1.12">Stop your AI from<br>redesigning your Figma.</p>
        <div style="display:flex;justify-content:space-between;padding-top:22px;border-top:1px solid rgb(255 255 255 / .1);font-size:20px;color:#8b8f97"><span>Builds your Figma design as drawn</span><span style="font-family:${mono};font-size:18px">axolotl.zip/mimikyu</span></div>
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
    localStorage.setItem("axolotl-prefs", JSON.stringify({ state: { mode: s, lang: "ko" }, version: 0 }));
    localStorage.setItem("axolotl-consent", JSON.stringify({ state: { choice: "denied" }, version: 0 }));
  }, scheme);
  const page = await ctx.newPage();
  await page.goto(`${url}/mimikyu`, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "[data-shot] .body{grid-template-columns:528px 1fr!important}[data-shot] .canvas{gap:32px!important;padding:20px 24px 28px!important}[data-shot] .runs,[data-shot] .inspect h3 .mono{display:none!important}[data-shot] .inspect{max-width:260px}[data-shot] .misses li:nth-child(n+4):not(.narrow){display:none}[data-shot] .misses li.narrow{display:block}" });
  const frame = page.locator("[data-shot]");
  await frame.evaluate((el) => {
    el.style.width = "1080px";
    el.style.height = "700px";
    el.style.setProperty("--bw", "228px");
    el.style.borderRadius = "0";
    el.style.boxShadow = "none";
  });
  await page.waitForTimeout(1200);
  const png = join(site, `card-${scheme}.png`);
  await frame.screenshot({ path: png });
  execFileSync("cwebp", ["-quiet", "-q", "88", "-resize", "2160", "1400", png, "-o", join(site, "public", `card-${scheme}.webp`)]);
  rmSync(png);
  await ctx.close();
}
await browser.close();
console.log("share images written");
