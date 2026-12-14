import { useState, type CSSProperties } from "react";
import styled from "styled-components";

import { cssVars } from "@axolotl/kit";

import { mkDark } from "./design";
import { Symbol, useL, useLang } from "./marks";

type Lang = "ko" | "en";
type Node = {
  id: string;
  text: [string, string];
  x: number;
  y: number;
  size: number;
  weight: number;
  color: string;
  align?: "right" | "center";
  row?: number;
  below?: boolean;
  pay?: boolean;
};
type Drift = { pitch: number; titleSize: number; titleWeight: number; priceColor: string; thumbR: number; payDy: number; payR: number };

const INK = "#1d1d1f";
const DIM = "#86868b";
const MID = "#6e6e73";
const TOP = 196;
const PITCH = 88;

const items: { name: [string, string]; opt: [string, string]; price: [string, string]; tone: string; dot: string }[] = [
  { name: ["스톤웨어 머그", "Stoneware mug"], opt: ["샌드 · 1개", "Sand · 1"], price: ["18,000원", "$18"], tone: "#ece5da", dot: "#d6c8b3" },
  { name: ["핸드 드립 세트", "Pour-over set"], opt: ["유리 · 1개", "Glass · 1"], price: ["26,000원", "$26"], tone: "#e1e6df", dot: "#c3ccbf" },
  { name: ["리넨 코스터", "Linen coasters"], opt: ["오트 · 2개", "Oat · 2"], price: ["8,000원", "$8"], tone: "#ebe4e1", dot: "#d5c8c2" },
];

const nodes: Node[] = [
  { id: "nav", text: ["장바구니", "Bag"], x: 195, y: 60, size: 16, weight: 600, color: INK, align: "center" },
  { id: "title", text: ["주문 확인", "Review order"], x: 20, y: 108, size: 28, weight: 700, color: INK },
  { id: "count", text: ["상품 3개", "3 items"], x: 20, y: 146, size: 15, weight: 400, color: DIM },
  ...items.flatMap((it, i): Node[] => [
    { id: `name${i}`, text: it.name, x: 100, y: TOP + 20, size: 16, weight: 600, color: INK, row: i },
    { id: `opt${i}`, text: it.opt, x: 100, y: TOP + 44, size: 14, weight: 400, color: DIM, row: i },
    { id: `price${i}`, text: it.price, x: 370, y: TOP + 20, size: 16, weight: 600, color: INK, align: "right", row: i },
  ]),
  { id: "sub", text: ["상품 금액", "Subtotal"], x: 20, y: 496, size: 15, weight: 400, color: MID, below: true },
  { id: "subv", text: ["52,000원", "$52"], x: 370, y: 496, size: 15, weight: 400, color: MID, align: "right", below: true },
  { id: "ship", text: ["배송비", "Shipping"], x: 20, y: 526, size: 15, weight: 400, color: MID, below: true },
  { id: "shipv", text: ["무료", "Free"], x: 370, y: 526, size: 15, weight: 400, color: MID, align: "right", below: true },
  { id: "total", text: ["합계", "Total"], x: 20, y: 566, size: 18, weight: 700, color: INK, below: true },
  { id: "totalv", text: ["52,000원", "$52"], x: 370, y: 566, size: 18, weight: 700, color: INK, align: "right", below: true },
  { id: "pay", text: ["52,000원 결제하기", "Pay $52"], x: 195, y: 782, size: 17, weight: 600, color: "#ffffff", align: "center", pay: true },
];

const exact: Drift = { pitch: PITCH, titleSize: 28, titleWeight: 700, priceColor: INK, thumbR: 12, payDy: 0, payR: 14 };

type Score = { match: number; regions: number[] };

export const runs: { n: number; label: [string, string]; drift: Drift; score: Record<Lang, Score> }[] = [
  {
    n: 1,
    label: ["처음", "First build"],
    drift: { pitch: 94, titleSize: 30, titleWeight: 800, priceColor: MID, thumbR: 32, payDy: 12, payR: 28 },
    score: {
      ko: { match: 93.1, regions: [93.3, 100, 99, 89.6, 96.4, 93.7, 90.8, 86.1, 88.9] },
      en: { match: 93.9, regions: [94.4, 97.4, 99.6, 89.4, 95.4, 96.9, 91.2, 89.6, 91.5] },
    },
  },
  {
    n: 2,
    label: ["고치는 중", "Fixing"],
    drift: { ...exact, payDy: 3 },
    score: {
      ko: { match: 99.0, regions: [100, 100, 100, 100, 100, 100, 98.1, 94.5, 98] },
      en: { match: 99.4, regions: [100, 100, 100, 100, 100, 100, 98.7, 96.9, 98.7] },
    },
  },
  {
    n: 3,
    label: ["끝", "Done"],
    drift: exact,
    score: {
      ko: { match: 100, regions: [100, 100, 100, 100, 100, 100, 100, 100, 100] },
      en: { match: 100, regions: [100, 100, 100, 100, 100, 100, 100, 100, 100] },
    },
  },
];

function place(n: Node, d: Drift): Node {
  const out = { ...n };
  if (n.row !== undefined) out.y = n.y + n.row * d.pitch;
  if (n.below) out.y = n.y + 3 * (d.pitch - PITCH);
  if (n.pay) out.y = n.y + d.payDy;
  if (n.id === "title") {
    out.size = d.titleSize;
    out.weight = d.titleWeight;
  }
  if (n.id.startsWith("price")) out.color = d.priceColor;
  return out;
}

function placeDesign(n: Node): Node {
  return n.row !== undefined ? { ...n, y: n.y + n.row * PITCH } : n;
}

type Miss = { id: string; text: [string, string]; prop: string; exp: string; act: string };

function verify(d: Drift): Miss[] {
  const out: Miss[] = [];
  for (const n of nodes) {
    const e = placeDesign(n);
    const a = place(n, d);
    const add = (prop: string, exp: string, act: string) => out.push({ id: n.id, text: n.text, prop, exp, act });
    if (Math.abs(e.y - a.y) > 2) add("y", e.y.toFixed(1), a.y.toFixed(1));
    if (e.color !== a.color) add("color", e.color, a.color);
    if (Math.abs(e.size - a.size) > 0.5) add("fontSize", String(e.size), a.size.toFixed(1));
    if (e.weight !== a.weight) add("fontWeight", String(e.weight), String(a.weight));
  }
  return out;
}

const u = (n: number) => `calc(${n} * 100cqw / 390)`;

function Checkout({ lang, drift }: { lang: Lang; drift: Drift }) {
  const t = (v: [string, string]) => (lang === "ko" ? v[0] : v[1]);
  const below = 3 * (drift.pitch - PITCH);
  return (
    <div className="art" aria-hidden="true">
      <svg className="back" style={{ left: u(18), top: u(58), width: u(24), height: u(24) }} viewBox="0 0 24 24">
        <path d="M15 5l-7 7 7 7" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {items.map((it, i) => (
        <span
          key={it.tone}
          className="thumb"
          style={{ left: u(20), top: u(TOP + 12 + i * drift.pitch), width: u(64), height: u(64), borderRadius: u(drift.thumbR), background: it.tone }}
        >
          <i style={{ width: u(26), height: u(26), background: it.dot }} />
        </span>
      ))}
      <span className="rule" style={{ left: u(20), right: u(20), top: u(476 + below) }} />
      <span className="pay" style={{ left: u(20), right: u(20), top: u(764 + drift.payDy), height: u(56), borderRadius: u(drift.payR) }} />
      {nodes.map((raw) => {
        const n = place(raw, drift);
        const style: CSSProperties = {
          top: u(n.y),
          fontSize: u(n.size),
          lineHeight: u(Math.round(n.size * 1.25)),
          fontWeight: n.weight,
          color: n.color,
        };
        if (n.align === "right") style.right = u(390 - n.x);
        else if (n.align === "center") {
          style.left = "50%";
          style.transform = "translateX(-50%)";
        } else style.left = u(n.x);
        return (
          <span key={n.id} className="tx" style={style}>
            {t(n.text)}
          </span>
        );
      })}
    </div>
  );
}

export function Studio() {
  const L = useL();
  const lang = useLang();
  const [i, setI] = useState(0);
  const [view, setView] = useState<"design" | "code">("code");
  const run = runs[i];
  const score = run.score[lang];
  const misses = verify(run.drift);
  const failing = score.regions.filter((r) => r < 99).length;
  const done = score.match >= 99 && failing === 0 && misses.length === 0;
  const shown = misses.slice(0, 5);
  const t = (v: [string, string]) => (lang === "ko" ? v[0] : v[1]);

  const status = done
    ? L("모두 99% 넘고 틀린 값도 없어요. 여기서 멈춰요.", "Everything is over 99% and nothing is off. It stops here.")
    : score.match >= 99
      ? L("전체는 99%를 넘었지만 아직 다른 곳이 남아서 다시 고쳐요.", "Over 99% overall, but some parts are still off, so it fixes again.")
      : L("99%에 못 미쳐서 다시 고쳐요.", "Under 99%, so it fixes again.");

  return (
    <Window data-shot>
      <div className="bar">
        <div className="crumb">
          <Symbol className="sym" />
          <span className="c-name">{L("결제 화면", "Checkout")}</span>
          <span className="c-meta mono">390 × 844</span>
        </div>
        <div className="seg runs" role="group" aria-label={L("고친 단계", "Progress")}>
          {runs.map((r, k) => (
            <button key={r.n} type="button" aria-pressed={k === i} onClick={() => setI(k)}>
              {t(r.label)}
            </button>
          ))}
        </div>
      </div>
      <div className="body">
        <div className="canvas">
          <div className="seg views" role="group" aria-label={L("볼 화면", "Screen")}>
            <button type="button" aria-pressed={view === "design"} onClick={() => setView("design")}>
              Figma
            </button>
            <button type="button" aria-pressed={view === "code"} onClick={() => setView("code")}>
              {L("만든 화면", "Built page")}
            </button>
          </div>
          <figure className={view === "design" ? "board-wrap on" : "board-wrap"}>
            <figcaption>
              <span className="dot" />
              Figma
            </figcaption>
            <div className="board" data-board="design">
              <Checkout lang={lang} drift={exact} />
            </div>
          </figure>
          <figure className={view === "code" ? "board-wrap on" : "board-wrap"}>
            <figcaption>
              <span className="dot code" />
              <span className="mono">localhost:5173</span>
            </figcaption>
            <div className="board" data-board="code">
              <Checkout lang={lang} drift={run.drift} />
            </div>
          </figure>
        </div>
        <aside className="inspect" aria-live="polite">
          <section className="score">
            <h3>{L("일치율", "Match")}</h3>
            <p className="big">
              {score.match === 100 ? "100" : score.match.toFixed(1)}
              <span>%</span>
            </p>
            <p className={done ? "state ok" : "state"}>
              <span className="sdot" />
              {status}
            </p>
          </section>
          <section className="regions">
            <h3>
              {L("9칸으로 나눠서", "In nine regions")}
              <span className="mono">{L(`${9 - failing}/9 통과`, `${9 - failing}/9 pass`)}</span>
            </h3>
            <ol className="grid9">
              {score.regions.map((r, k) => (
                <li key={k} className={r < 99 ? "low" : undefined}>
                  {r === 100 ? "100" : r.toFixed(1)}
                </li>
              ))}
            </ol>
          </section>
          <section className="misses">
            <h3>
              {L("틀린 값", "Off values")}
              <span className="mono">{misses.length}</span>
            </h3>
            {misses.length === 0 ? (
              <p className="none">{L("시안과 다른 값이 없어요.", "Nothing differs from the design.")}</p>
            ) : (
              <ul>
                {shown.map((m) => (
                  <li key={m.id + m.prop}>
                    <span className="m-text">{t(m.text)}</span>
                    <span className="m-val mono">
                      <span className="m-prop">{m.prop}</span>
                      <span className="m-exp">{m.exp}</span>
                      <span className="m-act">{m.act}</span>
                    </span>
                  </li>
                ))}
                {misses.length > shown.length && <li className="more wide">{L(`${misses.length - shown.length}개 더`, `${misses.length - shown.length} more`)}</li>}
                {misses.length > 3 && <li className="more narrow">{L(`${misses.length - 3}개 더`, `${misses.length - 3} more`)}</li>}
              </ul>
            )}
          </section>
        </aside>
      </div>
    </Window>
  );
}

const Window = styled.div`
  ${cssVars(mkDark)}
  --bw: 292px;
  color: var(--ink);
  position: relative;
  border-radius: 14px;
  background: var(--panel);
  box-shadow: 0 0 0 1px var(--line-2), var(--window-shadow);
  overflow: hidden;
  font-family: var(--sans);
  [data-scheme="light"] & { box-shadow: 0 0 0 1px rgb(0 0 0 / 0.1), 0 40px 80px -36px rgb(20 20 30 / 0.4); }

  .bar { display: flex; align-items: center; justify-content: space-between; gap: 16px; height: 48px; padding: 0 10px 0 16px; border-bottom: 1px solid var(--line); }
  .crumb { display: flex; align-items: center; gap: 10px; min-width: 0; }
  .sym { width: 16px; height: 16px; color: var(--ink); flex: none; }
  .c-name { font-size: 13.5px; font-weight: 500; color: var(--ink); white-space: nowrap; }
  .c-meta { font-size: 11.5px; color: var(--ink-3); white-space: nowrap; }

  .seg { display: flex; gap: 2px; padding: 3px; border-radius: 9px; background: var(--btn-2); box-shadow: inset 0 0 0 1px var(--line); }
  .seg button { height: 26px; padding: 0 11px; border: 0; border-radius: 6px; background: none; color: var(--ink-2); font: 500 12.5px/1 var(--sans); cursor: pointer; transition: color 0.15s, background 0.15s; }
  .seg button:hover { color: var(--ink); }
  .seg button[aria-pressed="true"] { background: var(--raise); color: var(--ink); box-shadow: 0 0 0 1px var(--line-2), 0 1px 2px rgb(0 0 0 / 0.12); }

  .body { display: grid; grid-template-columns: minmax(0, 1fr) 300px; }
  .canvas { display: flex; justify-content: center; align-items: flex-start; gap: 64px; padding: 22px 32px 40px; background: var(--canvas); }
  .views { display: none; }
  .board-wrap { margin: 0; width: var(--bw); }
  .board-wrap figcaption { display: flex; align-items: center; gap: 7px; height: 22px; margin-bottom: 8px; color: var(--ink-3); font-size: 12px; }
  .board-wrap figcaption .mono { font-size: 11.5px; }
  .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--ink-3); }
  .dot.code { background: var(--ok); }

  .board { position: relative; container-type: inline-size; aspect-ratio: 390 / 844; background: #ffffff; border-radius: 4px; box-shadow: var(--board-shadow); overflow: hidden; }
  .art { position: absolute; inset: 0; font-family: var(--sans); letter-spacing: -0.01em; }
  .art > * { position: absolute; }
  .tx { white-space: nowrap; }
  .back { display: block; }
  .thumb { display: grid; place-items: center; }
  .thumb i { border-radius: 50%; }
  .rule { height: 1px; background: #e8e8ed; }
  .pay { background: ${INK}; }

  .inspect { border-left: 1px solid var(--line); display: flex; flex-direction: column; }
  .inspect section { padding: 18px 20px; border-bottom: 1px solid var(--line); }
  .inspect section:last-child { border-bottom: 0; }
  .inspect h3 { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 12px; font: 500 12px/1.2 var(--sans); color: var(--ink-3); }
  .inspect h3 .mono { font-size: 11.5px; }
  .big { font: 600 44px/1 var(--display); letter-spacing: -0.03em; color: var(--ink); font-variant-numeric: tabular-nums; }
  .big span { margin-left: 2px; font-size: 24px; color: var(--ink-3); letter-spacing: 0; }
  .state { display: flex; gap: 8px; margin-top: 12px; font-size: 13px; line-height: 1.45; color: var(--ink-2); }
  .sdot { flex: none; width: 6px; height: 6px; margin-top: 6px; border-radius: 50%; background: var(--miss); }
  .state.ok .sdot { background: var(--ok); }

  .grid9 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3px; }
  .grid9 li { height: 30px; display: grid; place-items: center; border-radius: 5px; background: var(--btn-2); font: 500 11.5px/1 var(--mono); color: var(--ink-2); font-variant-numeric: tabular-nums; }
  .grid9 li.low { background: var(--miss-soft); color: var(--miss); }

  .misses { flex: 1; }
  .misses ul { display: grid; gap: 0; }
  .misses li { display: grid; gap: 3px; padding: 8px 0; border-top: 1px solid var(--line); }
  .misses li:first-child { border-top: 0; padding-top: 0; }
  .m-text { font-size: 13px; color: var(--ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .m-val { display: flex; flex-wrap: wrap; gap: 4px 8px; font-size: 13px; color: var(--ink-2); }
  .m-exp { color: var(--ink-2); }
  .m-exp::after { content: "→"; margin-left: 8px; color: var(--ink-3); font-family: var(--sans); }
  .m-act { color: var(--miss); }
  .misses li.more { font-size: 12.5px; color: var(--ink-3); }
  .misses li.narrow { display: none; }
  .none { font-size: 13px; color: var(--ink-2); }

  @media (max-width: 1180px) {
    --bw: 240px;
    .body { grid-template-columns: minmax(0, 1fr) 268px; }
    .canvas { gap: 32px; padding: 22px 20px 32px; }
  }
  @media (max-width: 900px) {
    .body { grid-template-columns: 1fr; }
    .inspect { border-left: 0; border-top: 1px solid var(--line); display: grid; grid-template-columns: 1fr 1fr; }
    .inspect section { border-bottom: 0; }
    .misses { grid-column: 1 / -1; border-top: 1px solid var(--line); }
    .score { border-right: 1px solid var(--line); }
  }
  @media (max-width: 640px) {
    --bw: min(272px, calc(100vw - 104px));
    border-radius: 12px;
    overflow: clip;
    .bar { position: sticky; top: env(safe-area-inset-top, 0px); z-index: 2; padding: 0 8px 0 12px; background: var(--panel); }
    .c-meta, .c-name { display: none; }
    .seg button { position: relative; min-width: 44px; padding: 0 9px; }
    .seg button::after { content: ""; position: absolute; left: 0; right: 0; top: -9px; bottom: -9px; }
    .canvas { flex-direction: column; align-items: center; gap: 14px; padding: 14px 12px 22px; }
    .views { display: flex; }
    .board-wrap { display: none; }
    .board-wrap.on { display: block; }
    .board-wrap figcaption { display: none; }
    .regions { display: none; }
    .score { border-right: 0; }
    .inspect section { padding: 16px; }
    .big { font-size: 34px; }
    .big span { font-size: 18px; }
    .state { font-size: 12.5px; }
    .inspect h3 .mono { font-size: 12px; }
    .m-val { font-size: 12.5px; }
    .misses { grid-column: auto; }
    .inspect { grid-template-columns: 1fr; }
    .misses li:nth-child(n + 4):not(.narrow) { display: none; }
    .misses li.narrow { display: block; }
  }
`;
