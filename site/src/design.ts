import { cssVars, fonts } from "@axolotl/kit";

export const HEAD = `"Mimikyu Head", ${fonts.display}`;
export const WRONG = `"AppleMyungjo", "Batang", "Noto Serif KR", "Noto Serif CJK KR", Georgia, serif`;

const fontUrl = (w: number) => `/projects/mimikyu/fonts/mimikyu-head-${w}.woff2`;
export const headFontFace = [400, 500, 600]
  .map((w) => `@font-face { font-family: "Mimikyu Head"; font-style: normal; font-weight: ${w}; font-display: swap; src: url("${fontUrl(w)}") format("woff2"); }`)
  .join("\n");

export const mkLight = {
  "page": "#ffffff",
  "panel": "#f7f7f8",
  "canvas": "#efeff1",
  "raise": "#ffffff",
  "ink": "#0c0d0f",
  "ink-2": "#5f6168",
  "ink-3": "#93959c",
  "line": "rgb(12 13 15 / 0.08)",
  "line-2": "rgb(12 13 15 / 0.14)",
  "btn": "#0c0d0f",
  "btn-ink": "#ffffff",
  "btn-2": "rgb(12 13 15 / 0.05)",
  "miss": "#e2336b",
  "miss-soft": "rgb(226 51 107 / 0.09)",
  "ok": "#1a8f55",
  "board-shadow": "0 1px 2px rgb(0 0 0 / 0.06), 0 0 0 1px rgb(0 0 0 / 0.06)",
  "window-shadow": "0 30px 60px -30px rgb(20 20 30 / 0.18)",
};

export const mkDark: Partial<typeof mkLight> = {
  "page": "#08090a",
  "panel": "#0f1012",
  "canvas": "#0b0c0d",
  "raise": "#16171a",
  "ink": "#f4f5f6",
  "ink-2": "#8b8f97",
  "ink-3": "#5d6068",
  "line": "rgb(255 255 255 / 0.07)",
  "line-2": "rgb(255 255 255 / 0.12)",
  "btn": "#e9eaec",
  "btn-ink": "#08090a",
  "btn-2": "rgb(255 255 255 / 0.06)",
  "miss": "#ff6b98",
  "miss-soft": "rgb(255 107 152 / 0.12)",
  "ok": "#4cc38a",
  "board-shadow": "0 0 0 1px rgb(255 255 255 / 0.06), 0 12px 32px -12px rgb(0 0 0 / 0.8)",
  "window-shadow": "0 40px 80px -40px rgb(0 0 0 / 0.9)",
};

export const mk = { light: mkLight, dark: { ...mkLight, ...mkDark } };

export const mkCss = `
${cssVars({ ...mkLight, mono: fonts.mono, sans: fonts.text, display: HEAD, wrong: WRONG })}
&[data-scheme="dark"] {
${cssVars(mkDark)}
}
`;
