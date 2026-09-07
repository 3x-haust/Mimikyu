/**
 * Compare two deterministic visual reports. A lower overall score OR a lower
 * region score is a regression. This command reports the failure and does not
 * mutate the worktree; the caller owns its patch-scoped recovery boundary.
 */
import { existsSync, readFileSync, mkdirSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";

const argv = process.argv.slice(2);
function flag(name: string): string | undefined { const i = argv.indexOf(name); return i === -1 ? undefined : argv[i + 1]; }
function required(name: string): string { const value = flag(name); if (!value) throw new Error(`Missing required flag ${name}`); return value; }
function read(path: string): any { if (!existsSync(path)) throw new Error(`File not found: ${path}`); return JSON.parse(readFileSync(path, "utf-8")); }

function main(): void {
  const beforePath = resolve(required("--before"));
  const afterPath = resolve(required("--after"));
  const before = read(beforePath);
  const after = read(afterPath);
  const overallDelta = Number(after.overall_match) - Number(before.overall_match);
  const keys = [...new Set([...Object.keys(before.regions ?? {}), ...Object.keys(after.regions ?? {})])];
  const regionDeltas = Object.fromEntries(keys.map((key) => [key, Number(after.regions?.[key] ?? NaN) - Number(before.regions?.[key] ?? NaN)]));
  const regressions = keys.filter((key) => !Number.isFinite(regionDeltas[key]) || regionDeltas[key] < 0);
  if (overallDelta < 0) regressions.unshift("overall");
  const report = {
    schemaVersion: 1,
    status: regressions.length === 0 ? "pass" : "fail",
    before: beforePath,
    after: afterPath,
    overall: { before: before.overall_match, after: after.overall_match, delta: Number(overallDelta.toFixed(3)) },
    regions: { before: before.regions ?? {}, after: after.regions ?? {}, delta: regionDeltas },
    regressions,
    recovery: { required: regressions.length > 0, scope: "builder-patch-only", discardUnrelatedWorktreeChanges: false },
  };
  const outputPath = flag("--output");
  if (outputPath) { const target = resolve(outputPath); mkdirSync(dirname(target), { recursive: true }); writeFileSync(target, JSON.stringify(report, null, 2) + "\n", "utf-8"); }
  console.log(JSON.stringify(report, null, 2));
  if (regressions.length > 0) process.exit(1);
}

try { main(); } catch (error) { console.error(`[visual-guard] ${error instanceof Error ? error.message : String(error)}`); process.exit(1); }
