import { readFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { execFileSync } from "node:child_process";

const site = resolve(import.meta.dirname, "..");
const { chromium } = createRequire(resolve(site, "../../axolotl/package.json"))("playwright-core");
const url = process.env.SITE_URL || "http://localhost:4180";

const font = `-apple-system, BlinkMacSystemFont, "SF Pro Display", "Apple SD Gothic Neo", "Pretendard", system-ui, sans-serif`;
const mono = `ui-monospace, 'SF Mono', Menlo, monospace`;
const base = () => `${head}*{margin:0;box-sizing:border-box}html,body{width:100%;height:100%}body{font-family:${font};-webkit-font-smoothing:antialiased}`;
const symbol = (ink, miss, size) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 32 32"><rect x="9" y="9" width="17" height="17" rx="1.5" fill="none" stroke="${miss}" stroke-width="2"/><rect x="5" y="5" width="17" height="17" rx="1.5" fill="${ink}"/></svg>`;

const head = [400, 500, 600]
  .map((w) => `@font-face{font-family:"Mimikyu Head";font-weight:${w};src:url(data:font/woff2;base64,${readFileSync(join(site, `public/fonts/mimikyu-head-${w}.woff2`)).toString("base64")}) format("woff2")}`)
  .join("");
const wrong = `'AppleMyungjo', 'Batang', 'Noto Serif KR', Georgia, serif`;
const og = (ask, before, word, after, foot, size) => `<body style="background:#08090a;color:#f4f5f6;position:relative;overflow:hidden">
      <div style="position:absolute;inset:64px 80px 60px;display:flex;flex-direction:column;justify-content:space-between">
        <div style="display:flex;align-items:center;gap:14px;font:600 26px/1 'Mimikyu Head';">${symbol("#f4f5f6", "#ff6b98", 34)}Mimikyu</div>
        <div>
          <div style="display:inline-flex;align-items:center;gap:14px;padding:14px 24px 14px 18px;border-radius:14px;background:#0f1012;box-shadow:inset 0 0 0 1.5px rgb(255 255 255 / .14);font:400 28px/1.3 'Mimikyu Head'"><span style="font:400 26px/1 ${mono};color:#5d6068">›</span>${ask}<span style="width:2.5px;height:34px;margin-left:-6px;background:#8b8f97"></span></div>
          <p style="margin-top:58px;font:500 ${size}px/1.2 'Mimikyu Head';letter-spacing:-0.012em">${before} <span style="position:relative;display:inline-block;padding:0 .06em;font-family:${wrong};font-weight:400;letter-spacing:0;box-shadow:0 0 0 1.5px #ff6b98">${word}<span style="position:absolute;left:-1.5px;bottom:calc(100% + 1.5px);padding:6px 10px 5px;border-radius:5px 5px 5px 0;background:#ff6b98;color:#fff;font:500 16px/1.2 ${mono};white-space:nowrap">fontFamily <span style="opacity:.8">IBM Plex Sans KR</span> <span style="opacity:.8">→</span> serif</span></span>${after}</p>
        </div>
        <div style="display:flex;justify-content:space-between;padding-top:22px;border-top:1px solid rgb(255 255 255 / .1);font-size:20px;color:#8b8f97"><span>${foot}</span><span style="font-family:${mono};font-size:18px">axolotl.zip/mimikyu</span></div>
      </div>
    </body>`;

const jobs = [
  ["public/icon-32.png", 32, 32, `<body style="display:grid;place-items:center">${symbol("#121316", "#e62e5c", 30)}</body>`],
  ["public/icon-180.png", 180, 180, `<body style="background:#f4f5f6;display:grid;place-items:center">${symbol("#121316", "#e62e5c", 132)}</body>`],
  ["public/og/home.png", 1200, 630, og("이거랑 똑같이 만들어.", "그래도 AI는", "폰트를", " 바꿉니다.", "Figma 시안을 그대로 웹 코드로 옮겨요", 76)],
  ["public/og/home-en.png", 1200, 630, og("Make it exactly like this.", "Your AI still changes the", "font", ".", "Builds your Figma design as drawn", 62)],
];

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
for (const [out, width, height, body] of jobs) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${base()}</style></head>${body}</html>`);
  await page.evaluate(() => document.fonts.ready);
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
  await page.evaluate(() => document.querySelectorAll("vite-error-overlay").forEach((e) => e.remove()));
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
