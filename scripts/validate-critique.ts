/**
 * Validate a read-only Visual Critic response against the evidence packet.
 * Validation is deliberately side-effect free: it never edits source files.
 */
import { existsSync, readFileSync, mkdirSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";

const argv = process.argv.slice(2);
function flag(name: string): string | undefined { const i = argv.indexOf(name); return i === -1 ? undefined : argv[i + 1]; }
function required(name: string): string { const value = flag(name); if (!value) throw new Error(`Missing required flag ${name}`); return value; }
function read(path: string): any { if (!existsSync(path)) throw new Error(`File not found: ${path}`); return JSON.parse(readFileSync(path, "utf-8")); }
function isRecord(value: unknown): value is Record<string, any> { return !!value && typeof value === "object" && !Array.isArray(value); }
function isNumber(value: unknown): value is number { return typeof value === "number" && Number.isFinite(value); }
function nonEmpty(value: unknown): boolean { return typeof value === "string" && value.trim().length > 0; }

function validate(packet: any, critique: any): string[] {
  const errors: string[] = [];
  if (critique?.schemaVersion !== 1) errors.push("schemaVersion must be 1");
  if (!Array.isArray(critique?.issues)) errors.push("issues must be an array");
  const issues = Array.isArray(critique?.issues) ? critique.issues : [];
  const maxIssues = Number(packet?.authority?.maxIssuesPerIteration ?? 5);
  const minConfidence = Number(packet?.authority?.minimumConfidence ?? 0.7);
  if (issues.length > maxIssues) errors.push(`issues contains ${issues.length}; maximum is ${maxIssues}`);
  const allowedSelectors = new Set<string>(packet?.mapping?.allowedSelectors ?? []);
  const allowedNodeIds = new Set<string>(packet?.mapping?.allowedFigmaNodeIds ?? []);
  const allowedVisualIds = new Set<string>(packet?.mapping?.allowedVisualIds ?? []);

  issues.forEach((issue: any, index: number) => {
    const label = `issues[${index}]`;
    if (!isRecord(issue)) { errors.push(`${label} must be an object`); return; }
    if (!isNumber(issue.priority) || issue.priority < 1 || issue.priority > 5) errors.push(`${label}.priority must be 1..5`);
    if (!["high", "medium", "low"].includes(issue.severity)) errors.push(`${label}.severity must be high|medium|low`);
    if (!nonEmpty(issue.region)) errors.push(`${label}.region is required`);
    if (!nonEmpty(issue.figmaNodeId) || !allowedNodeIds.has(issue.figmaNodeId)) errors.push(`${label}.figmaNodeId is not in packet mapping`);
    if (!nonEmpty(issue.selector) || !allowedSelectors.has(issue.selector)) errors.push(`${label}.selector is not in packet mapping`);
    if (!["environment", "content", "asset", "layout", "geometry", "typography", "paint", "effect"].includes(issue.type)) errors.push(`${label}.type is unsupported or rasterization-only`);
    if (!isRecord(issue.expected) || !isRecord(issue.actual) || !isRecord(issue.delta)) errors.push(`${label} requires expected, actual, and delta objects`);
    const deltaEntries = isRecord(issue.delta) ? Object.entries(issue.delta) : [];
    if (deltaEntries.length === 0 || !deltaEntries.some(([, value]) => isNumber(value))) errors.push(`${label}.delta must contain at least one numeric value`);
    for (const [key, value] of deltaEntries) {
      if (!isNumber(value)) errors.push(`${label}.delta.${key} must be numeric`);
      if (!isRecord(issue.expected) || !isNumber(issue.expected[key])) errors.push(`${label}.expected.${key} must be numeric when delta.${key} is present`);
      if (!isRecord(issue.actual) || !isNumber(issue.actual[key])) errors.push(`${label}.actual.${key} must be numeric when delta.${key} is present`);
    }
    if (!nonEmpty(issue.rootCause)) errors.push(`${label}.rootCause is required`);
    if (!isNumber(issue.confidence) || issue.confidence < minConfidence || issue.confidence > 1) errors.push(`${label}.confidence must be ${minConfidence}..1`);
    if (!Array.isArray(issue.recommendedChanges) || issue.recommendedChanges.length === 0 || issue.recommendedChanges.length > 3) errors.push(`${label}.recommendedChanges must contain 1..3 changes`);
    for (const [changeIndex, change] of (issue.recommendedChanges ?? []).entries()) {
      if (!isRecord(change) || !nonEmpty(change.target) || !nonEmpty(change.property) || change.from === undefined || change.to === undefined) errors.push(`${label}.recommendedChanges[${changeIndex}] requires target, property, from, and to`);
      else if (!allowedSelectors.has(change.target)) errors.push(`${label}.recommendedChanges[${changeIndex}].target is not in packet mapping`);
    }
    if (!Array.isArray(issue.doNotChange)) errors.push(`${label}.doNotChange must be an array`);
    if (Array.isArray(issue.affectedVisualIds)) {
      for (const visualId of issue.affectedVisualIds) if (!allowedVisualIds.has(visualId)) errors.push(`${label}.affectedVisualIds contains unknown ${visualId}`);
      if (issue.affectedVisualIds.length > 1 && issue.rootCauseScope?.kind !== "shared-parent") errors.push(`${label} repeats across children; rootCauseScope.kind must be shared-parent`);
      if (issue.affectedVisualIds.length > 1 && (!nonEmpty(issue.rootCauseScope?.selector) || !allowedSelectors.has(issue.rootCauseScope.selector))) errors.push(`${label}.rootCauseScope.selector must be a mapped common parent`);
    }
  });
  return errors;
}

function main(): void {
  const packetPath = resolve(required("--packet"));
  const critiquePath = resolve(required("--critique"));
  const outputPath = flag("--output") ? resolve(flag("--output")!) : undefined;
  const packet = read(packetPath);
  const critique = read(critiquePath);
  const errors = validate(packet, critique);
  const report = { schemaVersion: 1, valid: errors.length === 0, packet: packetPath, critique: critiquePath, issueCount: critique.issues?.length ?? 0, errors };
  if (outputPath) { mkdirSync(dirname(outputPath), { recursive: true }); writeFileSync(outputPath, JSON.stringify(report, null, 2) + "\n", "utf-8"); }
  console.log(JSON.stringify(report, null, 2));
  if (errors.length > 0) process.exit(1);
}

try { main(); } catch (error) { console.error(`[validate-critique] ${error instanceof Error ? error.message : String(error)}`); process.exit(1); }
