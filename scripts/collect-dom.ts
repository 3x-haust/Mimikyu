/**
 * Collect deterministic browser evidence for a visual-map.
 *
 * Usage:
 *   npx tsx scripts/collect-dom.ts --map designs/visual-map.json \
 *     --output diffs/v1_dom.json --port 3334 --viewport-width 1280 --viewport-height 900
 */
import { chromium, type Browser } from "playwright";
import { mkdirSync, readdirSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";
import { loadVisualMap, type VisualMapElement } from "./visual-contract.js";

const argv = process.argv.slice(2);
function flag(name: string): string | undefined {
  const index = argv.indexOf(name);
  return index === -1 ? undefined : argv[index + 1];
}

const mapPath = flag("--map");
const outputPath = flag("--output") ?? "diffs/dom-metrics.json";
const port = parseInt(flag("--port") ?? process.env.PORT ?? "3333", 10);
const viewportWidth = parseInt(flag("--viewport-width") ?? "1440", 10);
const viewportHeight = parseInt(flag("--viewport-height") ?? "900", 10);
const urlPath = flag("--url-path") ?? "/";

if (!mapPath) {
  console.error("Usage: npx tsx scripts/collect-dom.ts --map <visual-map.json> [--output FILE] [--port N] [--viewport-width W] [--viewport-height H]");
  process.exit(2);
}

const CACHE = `${process.env.HOME ?? ""}/Library/Caches/ms-playwright`;
async function launch(): Promise<Browser> {
  try {
    return await chromium.launch();
  } catch {
    const build = readdirSync(CACHE).find((entry) => entry.startsWith("chromium-"));
    if (!build) throw new Error("chromium not installed — run: npx playwright install chromium");
    const executablePath = `${CACHE}/${build}/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`;
    return chromium.launch({ executablePath });
  }
}

type DomElementMetric = {
  visualId: string;
  figmaNodeId: string;
  selector: string;
  region?: string;
  source?: VisualMapElement["source"];
  matched: boolean;
  matchCount: number;
  tagName?: string;
  text?: string;
  visible?: boolean;
  rect?: { x: number; y: number; width: number; height: number };
  style?: {
    fontFamily: string;
    fontSize: string;
    fontWeight: string;
    lineHeight: string;
    letterSpacing: string;
    color: string;
    backgroundColor: string;
    borderRadius: string;
    boxShadow: string;
    opacity: string;
    display: string;
    position: string;
  };
  error?: string;
};

async function settle(page: Awaited<ReturnType<Browser["newPage"]>>): Promise<void> {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const targetPath = urlPath.startsWith("/") ? urlPath : `/${urlPath}`;
  await page.goto(`http://localhost:${port}${targetPath}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    const height = document.body?.scrollHeight ?? 0;
    for (let y = 0; y <= height; y += 700) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 35));
    }
    window.scrollTo(0, 0);
  });
  await page.evaluate(async () => {
    for (const image of document.images) image.loading = "eager";
    await Promise.all([...document.images].map((image) =>
      image.complete
        ? image.decode().catch(() => {})
        : new Promise<void>((resolve) => {
            const timer = window.setTimeout(resolve, 8000);
            image.addEventListener("load", () => { window.clearTimeout(timer); resolve(); }, { once: true });
            image.addEventListener("error", () => { window.clearTimeout(timer); resolve(); }, { once: true });
          }),
    ));
  });
  await page.waitForTimeout(250);
}

async function main(): Promise<void> {
  const map = loadVisualMap(resolve(mapPath!));
  const browser = await launch();
  let metrics: DomElementMetric[] = [];
  let render: Record<string, unknown> = {};
  try {
    const page = await browser.newPage({ viewport: { width: viewportWidth, height: viewportHeight }, deviceScaleFactor: 1 });
    await settle(page);
    metrics = await page.evaluate((entries) => {
      const result: DomElementMetric[] = [];
      for (const entry of entries) {
        const nodes = [...document.querySelectorAll(entry.selector)];
        const element = nodes[0] as HTMLElement | undefined;
        if (!element) {
          result.push({
            visualId: entry.visualId,
            figmaNodeId: entry.figmaNodeId,
            selector: entry.selector,
            ...(entry.region ? { region: entry.region } : {}),
            ...(entry.source ? { source: entry.source } : {}),
            matched: false,
            matchCount: nodes.length,
            error: "selector did not match an element",
          });
          continue;
        }
        const rect = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        const visible = rect.width > 0 && rect.height > 0 && style.visibility !== "hidden" && style.display !== "none";
        result.push({
          visualId: entry.visualId,
          figmaNodeId: entry.figmaNodeId,
          selector: entry.selector,
          ...(entry.region ? { region: entry.region } : {}),
          ...(entry.source ? { source: entry.source } : {}),
          matched: true,
          matchCount: nodes.length,
          tagName: element.tagName.toLowerCase(),
          text: (element.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 500),
          visible,
          rect: {
            x: rect.x + window.scrollX,
            y: rect.y + window.scrollY,
            width: rect.width,
            height: rect.height,
          },
          style: {
            fontFamily: style.fontFamily,
            fontSize: style.fontSize,
            fontWeight: style.fontWeight,
            lineHeight: style.lineHeight,
            letterSpacing: style.letterSpacing,
            color: style.color,
            backgroundColor: style.backgroundColor,
            borderRadius: style.borderRadius,
            boxShadow: style.boxShadow,
            opacity: style.opacity,
            display: style.display,
            position: style.position,
          },
          ...(nodes.length > 1 ? { error: `selector matched ${nodes.length} elements; expected exactly one` } : {}),
        });
      }
      return result;
    }, map.elements);
    render = await page.evaluate(() => ({
      requestedViewport: { width: window.innerWidth, height: window.innerHeight },
      documentClientWidth: document.documentElement.clientWidth,
      scrollWidth: document.body?.scrollWidth ?? 0,
      scrollHeight: document.body?.scrollHeight ?? 0,
      overflowX: (document.body?.scrollWidth ?? 0) > document.documentElement.clientWidth,
      url: location.href,
    }));
    await page.close();
  } finally {
    await browser.close();
  }

  const errors = metrics.filter((metric) => !metric.matched || metric.matchCount !== 1 || metric.error);
  const output = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    mapPath: resolve(mapPath!),
    render,
    elements: metrics,
    errors: errors.map((metric) => ({ visualId: metric.visualId, selector: metric.selector, message: metric.error ?? "unusable DOM match" })),
  };
  const target = resolve(outputPath);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, JSON.stringify(output, null, 2) + "\n", "utf-8");
  console.log(JSON.stringify({ output: target, elements: metrics.length, errors: errors.length, render }, null, 2));
  if (errors.length > 0) process.exitCode = 1;
}

main().catch((error) => {
  console.error(`[collect-dom] ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
});
