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
  ["public/icon-180.png", 180, 180, `<body style="background:#f5f4ef;display:grid;place-items:center">${symbol("#121316", "#e62e5c", 132)}</body>`],
  [
    "public/og/home.png",
    1200,
    630,
    `<body style="background:#fff;color:#0b0b0c;font-family:${mono};position:relative;overflow:hidden">
      <div style="position:absolute;left:0;right:0;top:0;height:26px;border-bottom:1px solid rgb(0 0 0 / .24);background:repeating-linear-gradient(90deg, rgb(0 0 0 / .24) 0 1px, transparent 1px 100px) 0 0/100% 100% no-repeat, repeating-linear-gradient(90deg, rgb(0 0 0 / .24) 0 1px, transparent 1px 50px) 0 100%/100% 10px no-repeat, repeating-linear-gradient(90deg, rgb(0 0 0 / .1) 0 1px, transparent 1px 10px) 0 100%/100% 6px no-repeat"></div>
      <div style="position:absolute;left:0;top:0;bottom:0;width:26px;border-right:1px solid rgb(0 0 0 / .24);background:repeating-linear-gradient(180deg, rgb(0 0 0 / .24) 0 1px, transparent 1px 100px) 0 0/100% 100% no-repeat, repeating-linear-gradient(180deg, rgb(0 0 0 / .24) 0 1px, transparent 1px 50px) 100% 0/10px 100% no-repeat, repeating-linear-gradient(180deg, rgb(0 0 0 / .1) 0 1px, transparent 1px 10px) 100% 0/6px 100% no-repeat;background-color:#fff"></div>
      <div style="position:absolute;left:84px;right:72px;top:76px;bottom:64px;display:flex;flex-direction:column;justify-content:space-between">
        <div style="display:flex;align-items:center;gap:14px;font-size:22px;font-weight:700;letter-spacing:.02em">${symbol("#0b0b0c", "#e8336a", 36)}MIMIKYU<span style="margin-left:auto;font-weight:500;font-size:18px;color:#9c9ca1;letter-spacing:0">Claude Code · Codex · pi</span></div>
        <p style="font-size:70px;font-weight:700;letter-spacing:-0.045em;word-spacing:-0.28em;line-height:1.16">AI가 시안을 <span style="color:#e8336a;position:relative;display:inline-block">멋대로<span style="position:absolute;left:4px;right:4px;bottom:-2px;height:10px;border:3px solid #e8336a;border-top:0"></span></span> 바꾸는 거,<br>이제 안 봐도 돼요.</p>
        <div style="display:flex;gap:28px;font-size:20px;color:#5c5c61;border-top:1px solid rgb(0 0 0 / .24);padding-top:18px">
          <span>CTA x: expected 436.5 / <span style="color:#e8336a">actual 373.0</span></span>
          <span style="margin-left:auto">overall_match <b style="color:#11904d">99.5%</b></span>
        </div>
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
  await page.goto(`${url}/mimikyu?p=0.42`, { waitUntil: "networkidle" });
  const frame = page.locator("[data-shot]");
  await frame.evaluate((el) => {
    el.style.width = "1080px";
    el.style.height = "700px";
    el.style.aspectRatio = "auto";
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
