import { cssVars, fonts } from "@axolotl/kit";

export const mkLight = {
  "page": "#ffffff",
  "sunk": "#f4f4f5",
  "ink": "#0b0b0c",
  "ink-2": "#5c5c61",
  "ink-3": "#9c9ca1",
  "line": "rgb(0 0 0 / 0.1)",
  "line-2": "rgb(0 0 0 / 0.24)",
  "miss": "#e8336a",
  "miss-soft": "rgb(232 51 106 / 0.1)",
  "ok": "#11904d",
  "ok-soft": "rgb(17 144 77 / 0.1)",
  "term": "#0b0b0c",
  "term-ink": "#ededee",
  "term-dim": "#86868b",
  "art-1": "#0b0b0c",
  "art-2": "#e6e6e8",
  "art-3": "#c9c9cd",
  "art-4": "#d7d7da",
  "diff-bg": "#000000",
  "diff-filter": "invert(1)",
  "diff-blend": "screen",
};

export const mkDark: Partial<typeof mkLight> = {
  "page": "#0a0a0b",
  "sunk": "#141416",
  "ink": "#ededee",
  "ink-2": "#9b9ba1",
  "ink-3": "#626267",
  "line": "rgb(255 255 255 / 0.1)",
  "line-2": "rgb(255 255 255 / 0.24)",
  "miss": "#ff5c8c",
  "miss-soft": "rgb(255 92 140 / 0.14)",
  "ok": "#45d687",
  "ok-soft": "rgb(69 214 135 / 0.14)",
  "term": "#000000",
  "art-1": "#ededee",
  "art-2": "#222225",
  "art-3": "#3b3b40",
  "art-4": "#2e2e32",
  "diff-filter": "none",
  "diff-blend": "multiply",
};

export const mk = { light: mkLight, dark: { ...mkLight, ...mkDark } };

export const mkCss = `
${cssVars({ ...mkLight, mono: fonts.mono })}
&[data-scheme="dark"] {
${cssVars(mkDark)}
}
`;

export const RULER = 18;
