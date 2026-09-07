/**
 * Controlled replay benchmark for two isolated builds of the same portfolio
 * cover. The baseline is a separate rough React app and uses only the old
 * screenshot -> compare -> verify path. The improved build is the real
 * example/portfolio app and uses the mapped DOM/packet/critic path.
 *
 * This is local replay telemetry, not historical model billing.
 */
import { execFileSync, spawn, type ChildProcess } from "child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const baselineProject = resolve(root, "example/portfolio-baseline");
const improvedProject = resolve(root, "example/portfolio");
const targetDesign = resolve(improvedProject, "designs/cover.png");
const targetNode = "1344:25";
const reportPath = resolve(improvedProject, "diffs/benchmark-replay.json");

type Run = { label: string; seconds: number; output: string; exitCode: number };

function run(
  label: string,
  command: string,
  args: string[],
  cwd: string,
  env: Record<string, string> = {},
  allowFailure = false,
): Run {
  const started = performance.now();
  try {
    const output = execFileSync(command, args, {
      cwd,
      env: { ...process.env, ...env },
      encoding: "utf-8",
      stdio: ["ignore", "pipe", "pipe"],
    });
    return { label, seconds: Number(((performance.now() - started) / 1000).toFixed(3)), output: String(output), exitCode: 0 };
  } catch (error) {
    const failure = error as { stdout?: Buffer | string; stderr?: Buffer | string; status?: number };
    const output = `${failure.stdout?.toString() ?? ""}${failure.stderr?.toString() ?? ""}`;
    if (!allowFailure) throw error;
    return {
      label,
      seconds: Number(((performance.now() - started) / 1000).toFixed(3)),
      output,
      exitCode: failure.status ?? 1,
    };
  }
}

function waitForServer(port: number, timeoutMs = 15000): void {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      execFileSync("curl", ["-sSf", "-o", "/dev/null", `http://127.0.0.1:${port}`], { stdio: "ignore" });
      return;
    } catch {
      // Vite is still starting.
    }
  }
  throw new Error(`Server did not start on port ${port} within ${timeoutMs}ms`);
}

function startServer(project: string, port: number): { process: ChildProcess; seconds: number } {
  const started = performance.now();
  const child = spawn("pnpm", ["exec", "vite", "--host", "127.0.0.1", "--port", String(port)], {
    cwd: project,
    stdio: ["ignore", "pipe", "pipe"],
  });
  waitForServer(port);
  return { process: child, seconds: Number(((performance.now() - started) / 1000).toFixed(3)) };
}

function stopServer(child: ChildProcess): void {
  if (!child.killed) child.kill();
}

function readJson(path: string): any {
  return JSON.parse(readFileSync(path, "utf-8"));
}

function parseVerify(output: string): { mismatches: number | null; overlaps: number | null; unmatched: number | null } {
  const summary = output.match(/(\d+) mismatches, (\d+) unmatched/);
  const overlap = output.match(/overlaps: (\d+)/);
  return {
    mismatches: summary ? Number(summary[1]) : null,
    unmatched: summary ? Number(summary[2]) : null,
    overlaps: overlap ? Number(overlap[1]) : null,
  };
}

function newestCapture(project: string): string | null {
  const directory = resolve(project, "screenshots");
  const entries = readdirSync(directory)
    .filter((name) => /^v\d+\.png$/.test(name))
    .map((name) => ({ name, mtime: statSync(resolve(directory, name)).mtimeMs }))
    .sort((a, b) => b.mtime - a.mtime);
  return entries[0] ? resolve(directory, entries[0].name) : null;
}

function minRegion(compare: any): number {
  return Math.min(...Object.values(compare.regions ?? {}).map(Number));
}

function artifactList(paths: Array<string | null>): string[] {
  return paths.filter((path): path is string => Boolean(path)).filter((path) => existsSync(path)).map((path) => resolve(path));
}

function main(): void {
  mkdirSync(resolve(baselineProject, "diffs/benchmark-baseline"), { recursive: true });
  mkdirSync(resolve(improvedProject, "diffs/benchmark-improved"), { recursive: true });

  const baselineServer = startServer(baselineProject, 3341);
  const baselineRuns: Run[] = [];
  try {
    baselineRuns.push({ label: "baseline:server-start", seconds: baselineServer.seconds, output: "Vite ready", exitCode: 0 });
    baselineRuns.push(run(
      "baseline:screenshot",
      "npx",
      ["tsx", "../../scripts/screenshot.ts", "screenshots/benchmark-baseline.png", "1920", "1080", "/"],
      baselineProject,
      { PORT: "3341" },
    ));
    baselineRuns.push(run(
      "baseline:compare",
      "python3",
      ["../../scripts/compare.py", "../portfolio/designs/cover.png", "screenshots/benchmark-baseline.png", "--regions", "--bg-only", "--iteration", "1", "--output-dir", "diffs/benchmark-baseline", "--json-output", "diffs/benchmark-baseline/compare.json"],
      baselineProject,
    ));
    baselineRuns.push(run(
      "baseline:verify",
      "npx",
      ["tsx", "../../scripts/verify.ts", "../portfolio/designs/cover-figma-data.json", "--port", "3341", "--node-id", targetNode],
      baselineProject,
      {},
      true,
    ));
  } finally {
    stopServer(baselineServer.process);
  }

  const improvedServer = startServer(improvedProject, 3342);
  const improvedRuns: Run[] = [];
  try {
    improvedRuns.push({ label: "improved:server-start", seconds: improvedServer.seconds, output: "Vite ready", exitCode: 0 });
    improvedRuns.push(run(
      "improved:packet-loop",
      "npx",
      [
        "tsx", "../../scripts/mimikyu.ts", "designs/cover.png",
        "--width", "1920", "--height", "1080", "--port", "3342",
        "--skip-server", "--url-path", "/", "--verify", "designs/cover-figma-data.json",
        "--bg-only",
        "--node-id", targetNode, "--visual-map", "designs/visual-map.json",
        "--figma-data", "designs/cover-figma-data.json",
        "--dom-output", "diffs/benchmark-improved/dom.json",
        "--packet", "diffs/benchmark-improved/packet.json",
        "--json-output", "diffs/benchmark-improved/compare.json",
        "--critique", "../../scripts/fixtures/cover-valid-critique.json",
        "--critique-output", "diffs/benchmark-improved/critique-report.json",
      ],
      improvedProject,
    ));
  } finally {
    stopServer(improvedServer.process);
  }

  const baselineCompare = readJson(resolve(baselineProject, "diffs/benchmark-baseline/compare.json"));
  const improvedCompare = readJson(resolve(improvedProject, "diffs/benchmark-improved/compare.json"));
  const baselineVerify = parseVerify(baselineRuns.find((entry) => entry.label.endsWith("verify"))?.output ?? "");
  const improvedVerify = parseVerify(improvedRuns.find((entry) => entry.label.endsWith("packet-loop"))?.output ?? "");
  const improvedCapture = newestCapture(improvedProject);
  const improvedCaptureName = improvedCapture?.match(/v\d+\.png$/)?.[0] ?? null;
  const improvedIteration = improvedCaptureName?.match(/^v(\d+)\.png$/)?.[1] ?? null;
  const baselineArtifacts = artifactList([
    resolve(baselineProject, "screenshots/benchmark-baseline.png"),
    resolve(baselineProject, "diffs/benchmark-baseline/compare.json"),
    resolve(baselineProject, "diffs/benchmark-baseline/v1_diff_heatmap.png"),
    resolve(baselineProject, "diffs/benchmark-baseline/v1_diff_overlay.png"),
    resolve(baselineProject, "diffs/benchmark-baseline/history.json"),
  ]);
  const improvedArtifacts = artifactList([
    improvedCapture,
    resolve(improvedProject, "diffs/benchmark-improved/compare.json"),
    resolve(improvedProject, "diffs/benchmark-improved/dom.json"),
    resolve(improvedProject, "diffs/benchmark-improved/packet.json"),
    resolve(improvedProject, "diffs/benchmark-improved/critique-report.json"),
    improvedIteration ? resolve(improvedProject, `diffs/v${improvedIteration}_diff_heatmap.png`) : null,
    improvedIteration ? resolve(improvedProject, `diffs/v${improvedIteration}_diff_overlay.png`) : null,
  ]);
  const total = (runs: Run[]) => Number(runs.reduce((sum, entry) => sum + entry.seconds, 0).toFixed(3));
  const result = {
    schemaVersion: 2,
    generatedAt: new Date().toISOString(),
    controlledReplay: true,
    isolation: {
      baselineProject,
      improvedProject,
      separateBuilds: baselineProject !== improvedProject,
      sameTargetReference: targetDesign,
    },
    target: { fileKey: "3KULZpQdr4vnnAFFO42LEF", nodeId: targetNode, viewport: [1920, 1080] as [number, number] },
    validity: {
      independentGroundTruth: "Figma export PNG and figma-data.json are shared external reference inputs; compare.py and verify.ts score them deterministically.",
      causalClaim: "not supported",
      confound: "The two apps are separately authored artifacts, and the replay does not blind or randomize model work; results compare this baseline/improved pair and instrumentation overhead, not a causal estimate of protocol uplift.",
      criticInput: "deterministic fixture, not model-generated telemetry",
    },
    baseline: {
      protocol: "isolated rough build -> screenshot -> compare.py -> verify.ts",
      wallSeconds: total(baselineRuns),
      steps: baselineRuns,
      iterations: 1,
      overallMatch: baselineCompare.overall_match,
      backgroundMatch: baselineCompare.bg_match ?? null,
      minRegion: minRegion(baselineCompare),
      structuralMismatches: baselineVerify.mismatches,
      unmatchedTextNodes: baselineVerify.unmatched,
      criticalOverlaps: baselineVerify.overlaps,
      evidenceArtifactCount: baselineArtifacts.length,
      artifacts: baselineArtifacts,
    },
    improved: {
      protocol: "isolated mapped build -> screenshot -> compare.py -> DOM evidence -> packet -> critique validation -> verify.ts",
      wallSeconds: total(improvedRuns),
      steps: improvedRuns,
      iterations: 1,
      overallMatch: improvedCompare.overall_match,
      backgroundMatch: improvedCompare.bg_match ?? null,
      critiqueSource: "scripts/fixtures/cover-valid-critique.json (deterministic fixture; critic remains read-only)",
      minRegion: minRegion(improvedCompare),
      structuralMismatches: improvedVerify.mismatches,
      unmatchedTextNodes: improvedVerify.unmatched,
      criticalOverlaps: improvedVerify.overlaps,
      evidenceArtifactCount: improvedArtifacts.length,
      artifacts: improvedArtifacts,
    },
    tokenMeasurement: {
      exactPerRunBilling: "unavailable",
      metric: "No exact model-token counter is exposed by this local replay; context-token readings are not substituted for billing.",
      value: null,
    },
  };
  mkdirSync(dirname(reportPath), { recursive: true });
  writeFileSync(reportPath, JSON.stringify(result, null, 2) + "\n", "utf-8");
  console.log(JSON.stringify(result, null, 2));
}

main();
