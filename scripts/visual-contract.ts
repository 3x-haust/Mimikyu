import { existsSync, readFileSync } from "fs";

export interface VisualMapSource {
  file?: string;
  line?: number;
}
export interface VisualMapElement {
  visualId: string;
  figmaNodeId: string;
  selector: string;
  region?: string;
  source?: VisualMapSource;
}

export interface VisualMap {
  schemaVersion: 1;
  elements: VisualMapElement[];
}

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface VisualMapError {
  visualId?: string;
  selector?: string;
  code: string;
  message: string;
}

export function readJson(path: string): unknown {
  if (!existsSync(path)) throw new Error(`File not found: ${path}`);
  return JSON.parse(readFileSync(path, "utf-8"));
}

function asNonEmptyString(value: unknown, field: string, index: number): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`visual-map element ${index}: ${field} must be a non-empty string`);
  }
  return value.trim();
}

/**
 * Parse the opt-in visual map. The canonical shape is { schemaVersion: 1,
 * elements: [...] }. A simple object keyed by visual id is accepted as a
 * convenience, but is normalized to the canonical shape immediately.
 */
export function parseVisualMap(value: unknown): VisualMap {
  let elements: unknown;
  let schemaVersion = 1;

  if (value && typeof value === "object" && !Array.isArray(value)) {
    const record = value as Record<string, unknown>;
    if (Array.isArray(record.elements)) {
      elements = record.elements;
      if (record.schemaVersion !== undefined) schemaVersion = Number(record.schemaVersion);
    } else {
      elements = Object.entries(record).map(([visualId, entry]) => ({ visualId, ...(entry as object) }));
    }
  }

  if (schemaVersion !== 1) throw new Error(`Unsupported visual-map schemaVersion: ${schemaVersion}`);
  if (!Array.isArray(elements) || elements.length === 0) {
    throw new Error("visual-map must contain a non-empty elements array");
  }

  const seenVisualIds = new Set<string>();
  const seenSelectors = new Set<string>();
  const normalized: VisualMapElement[] = elements.map((raw, index) => {
    if (!raw || typeof raw !== "object") throw new Error(`visual-map element ${index} must be an object`);
    const item = raw as Record<string, unknown>;
    const visualId = asNonEmptyString(item.visualId, "visualId", index);
    const figmaNodeId = asNonEmptyString(item.figmaNodeId, "figmaNodeId", index);
    const selector = asNonEmptyString(item.selector, "selector", index);
    if (seenVisualIds.has(visualId)) throw new Error(`Duplicate visualId: ${visualId}`);
    if (seenSelectors.has(selector)) throw new Error(`Duplicate selector: ${selector}`);
    seenVisualIds.add(visualId);
    seenSelectors.add(selector);

    const source = item.source;
    if (source !== undefined && (!source || typeof source !== "object")) {
      throw new Error(`visual-map element ${visualId}: source must be an object`);
    }

    return {
      visualId,
      figmaNodeId,
      selector,
      ...(typeof item.region === "string" && item.region.trim() ? { region: item.region.trim() } : {}),
      ...(source ? { source: source as VisualMapSource } : {}),
    };
  });

  return { schemaVersion: 1, elements: normalized };
}

export function loadVisualMap(path: string): VisualMap {
  return parseVisualMap(readJson(path));
}

export function findMapElement(map: VisualMap, selector: string, figmaNodeId: string): VisualMapElement | undefined {
  return map.elements.find((entry) => entry.selector === selector && entry.figmaNodeId === figmaNodeId);
}
