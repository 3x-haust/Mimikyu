import { cssVars, fonts } from "@axolotl/kit";

export const mkLight = {
  "page": "#f5f4ef",
  "sheet": "#fbfaf7",
  "panel": "#ecebe4",
  "sunk": "#e4e3db",
  "ink": "#121316",
  "ink-2": "#585a61",
  "ink-3": "#94969c",
  "line": "rgb(18 19 22 / 0.11)",
  "line-2": "rgb(18 19 22 / 0.2)",
  "grid": "rgb(18 19 22 / 0.045)",
  "btn": "#e3e2da",
  "btn-hover": "#d8d7ce",
  "ok": "#138a4b",
  "ok-soft": "rgb(19 138 75 / 0.12)",
  "miss": "#e62e5c",
  "miss-soft": "rgb(230 46 92 / 0.12)",
  "probe": "#2563eb",
  "probe-soft": "rgb(37 99 235 / 0.1)",
  "term": "#141518",
  "term-ink": "#e9e9ea",
  "term-dim": "#7d7f86",
  "art-1": "#121316",
  "art-2": "#d9d7cd",
  "art-3": "#c9c6b8",
  "inv": "#121316",
  "inv-ink": "#f5f4ef",
  "r": "22px",
};

export const mkDark: Partial<typeof mkLight> = {
  "page": "#0d0e10",
  "sheet": "#141518",
  "panel": "#18191c",
  "sunk": "#1f2024",
  "ink": "#ececec",
  "ink-2": "#9a9ca2",
  "ink-3": "#66686e",
  "line": "rgb(255 255 255 / 0.09)",
  "line-2": "rgb(255 255 255 / 0.18)",
  "grid": "rgb(255 255 255 / 0.04)",
  "btn": "#232428",
  "btn-hover": "#2c2d32",
  "ok": "#4bd78a",
  "ok-soft": "rgb(75 215 138 / 0.14)",
  "miss": "#ff5c82",
  "miss-soft": "rgb(255 92 130 / 0.14)",
  "probe": "#6b9bff",
  "probe-soft": "rgb(107 155 255 / 0.14)",
  "term": "#0a0a0c",
  "art-1": "#ececec",
  "art-2": "#2c2d31",
  "art-3": "#3a3b40",
  "inv": "#18191c",
  "inv-ink": "#ececec",
};

export const mk = { light: mkLight, dark: { ...mkLight, ...mkDark } };

export const mkCss = `
${cssVars({ ...mkLight, font: fonts.text, display: fonts.display, mono: fonts.mono })}
&[data-scheme="dark"] {
${cssVars(mkDark)}
}
`;
