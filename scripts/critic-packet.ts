/**
 * Assemble one inspectable, provider-neutral packet for a read-only Visual Critic.
 * The packet references immutable evidence; this command never edits app source.
 *
 * Usage:
 *   npx tsx scripts/critic-packet.ts --figma-data DATA --visual-map MAP \
 *     --dom-metrics DOM --compare REPORT --design-image TARGET --screenshot ACTUAL \
 *     --output diffs/v1_critic-packet.json [--history diffs/history.json]
 */
import { existsSync, readFileSync, mkdirSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";
import { loadVisualMap, readJson, type VisualMap } from "./visual-contract.js";

const argv = process.argv.slice(2);
function flag(name: string): string | undefined {
  const index = argv.indexOf(name);
  return index === -1 ? undefined : argv[index + 1];
}
function required(name: string): string {
  const value = flag(name);
  if (!value) throw new Error(`Missing required flag ${name}`);
  return value;
}
function absolute(path: string): string { return resolve(path); }

function findNode(root: unknown, id: string): Record<string, unknown> | null {
  if (!root || typeof root !== "object") return null;
  const node = root as Record<string, unknown>;
  if (node.id === id) return node;
  for (const child of (node.children as unknown[]) ?? []) {
    const result = findNode(child, id);
    if (result) return result;
  }
  return null;
}
function loadHistory(path: string | undefined): unknown[] {
  if (!path || !existsSync(path)) return [];
  const value = readJson(path);
  return Array.isArray(value) ? value.slice(-5) : [];
}

function mapForPacket(map: VisualMap, dom: any): unknown[] {
  const domById = new Map<string, any>((dom?.elements ?? []).map((entry: any) => [entry.visualId, entry]));
  return map.elements.map((entry) => ({
    ...entry,
    observed: domById.get(entry.visualId) ?? null,
  }));
}

function main(): void {
  const figmaPath = required("--figma-data");
  const mapPath = required("--visual-map");
  const domPath = required("--dom-metrics");
  const comparePath = required("--compare");
  const designImage = required("--design-image");
  const screenshot = required("--screenshot");
  const outputPath = required("--output");
  const map = loadVisualMap(absolute(mapPath));
  const figma = readJson(absolute(figmaPath)) as any;
  const dom = readJson(absolute(domPath)) as any;
  const compare = readJson(absolute(comparePath)) as any;
  const targetDoc = figma.nodes ? Object.values(figma.nodes)[0] as any : figma;
  const relevantNodes = map.elements.map((entry) => ({
    figmaNodeId: entry.figmaNodeId,
    node: findNode(targetDoc?.document ?? targetDoc, entry.figmaNodeId),
  }));
  const packet = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    authority: {
      passFail: "deterministic-evaluators",
      critic: "read-only-advisor",
      builder: "applies-approved-issues-only",
      maxIssuesPerIteration: 5,
      minimumConfidence: 0.7,
    },
    target: {
      figmaData: absolute(figmaPath),
      designImage: absolute(designImage),
      rootNodeId: targetDoc?.document?.id ?? targetDoc?.id ?? null,
      mappedNodes: relevantNodes,
    },
    actual: {
      screenshot: absolute(screenshot),
      domMetrics: absolute(domPath),
      render: dom.render ?? null,
      elements: dom.elements ?? [],
      errors: dom.errors ?? [],
    },
    diff: {
      report: absolute(comparePath),
      overallMatch: compare.overall_match ?? null,
      regions: compare.regions ?? {},
      customRegions: compare.custom_regions ?? {},
      heatmap: compare.heatmap ? absolute(compare.heatmap) : null,
      overlay: compare.overlay ? absolute(compare.overlay) : null,
      sideBySide: compare.side_by_side ? absolute(compare.side_by_side) : null,
    },
    mapping: {
      schemaVersion: map.schemaVersion,
      elements: mapForPacket(map, dom),
      allowedVisualIds: map.elements.map((entry) => entry.visualId),
      allowedFigmaNodeIds: map.elements.map((entry) => entry.figmaNodeId),
      allowedSelectors: map.elements.map((entry) => entry.selector),
    },
    previous: { history: loadHistory(flag("--history")) },
  };
  const target = absolute(outputPath);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, JSON.stringify(packet, null, 2) + "\n", "utf-8");
  console.log(JSON.stringify({ output: target, mapped: map.elements.length, observed: (dom.elements ?? []).length, overallMatch: compare.overall_match ?? null }, null, 2));
}

try { main(); } catch (error) {
  console.error(`[critic-packet] ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}
