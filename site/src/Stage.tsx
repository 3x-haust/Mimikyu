import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import styled from "styled-components";

import { ease } from "@axolotl/kit";

import { useL } from "./marks";

type Phase = 0 | 1 | 2;

const runs: { v: string; match: number }[] = [
  { v: "v1", match: 96.7 },
  { v: "v2", match: 98.5 },
  { v: "v9", match: 99.5 },
];

const ghost: Record<Phase, { title: number; cta: number; image: number }> = {
  0: { title: 7, cta: -16, image: 10 },
  1: { title: 0, cta: -6, image: 4 },
  2: { title: 0, cta: 0, image: 0 },
};

function usePhase(): Phase {
  const reduce = useReducedMotion();
  const forced = typeof location !== "undefined" ? new URLSearchParams(location.search).get("phase") : null;
  const [phase, setPhase] = useState<Phase>(forced ? (Number(forced) as Phase) : reduce ? 2 : 0);
  useEffect(() => {
    if (forced || reduce) return;
    const a = setTimeout(() => setPhase(1), 2100);
    const b = setTimeout(() => setPhase(2), 3700);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [forced, reduce]);
  return phase;
}

export function Stage() {
  const L = useL();
  const phase = usePhase();
  const g = ghost[phase];
  const t = { duration: 0.9, ease };
  const value = useMotionValue(runs[phase].match);
  const shown = useTransform(value, (v) => v.toFixed(1));
  const width = useTransform(value, (v) => `${Math.max(0, Math.min(1, (v - 95) / 5)) * 100}%`);
  useEffect(() => {
    const c = animate(value, runs[phase].match, { duration: 0.9, ease });
    return () => c.stop();
  }, [phase, value]);
  const passed = phase === 2;

  return (
    <Frame data-shot="" data-phase={phase} aria-label={L("시안과 만든 화면을 겹쳐 재는 그림", "The design and the built page, laid over each other and measured")} role="img">
      <div className="ruler ruler-x" aria-hidden="true" />
      <div className="ruler ruler-y" aria-hidden="true" />
      <span className="crop c1" />
      <span className="crop c2" />
      <span className="crop c3" />
      <span className="crop c4" />
      <div className="legend" aria-hidden="true">
        <span>
          <i className="sw sw-design" />
          Figma
        </span>
        <span>
          <i className="sw sw-build" />
          {L("만든 화면", "Your page")}
        </span>
      </div>

      <div className="art" aria-hidden="true">
        <div className="design">
          <i className="b label" />
          <i className="b t1" />
          <i className="b t2" />
          <i className="b p1" />
          <i className="b p2" />
          <i className="b p3" />
          <i className="b cta">
            <i className="cta-in" />
          </i>
          <i className="b img">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
              <circle cx="70" cy="30" r="9" />
              <path d="M0 100 L34 52 L54 76 L70 60 L100 100 Z" />
            </svg>
          </i>
        </div>

        <div className="build">
          <motion.i className="o label" animate={{ y: g.title }} transition={t} />
          <motion.i className="o t1" animate={{ y: g.title }} transition={t} />
          <motion.i className="o t2" animate={{ y: g.title, width: phase === 0 ? "44%" : "38%" }} transition={t} />
          <motion.i className="o p1" animate={{ y: g.title }} transition={t} />
          <motion.i className="o p2" animate={{ y: g.title }} transition={t} />
          <motion.i className="o p3" animate={{ y: g.title }} transition={t} />
          <motion.i className="o cta" animate={{ x: g.cta }} transition={t} />
          <motion.i className="o img" animate={{ x: g.image, y: -g.image / 2 }} transition={t} />
        </div>

        <motion.div className="call call-cta" animate={{ opacity: phase === 0 ? 1 : 0, y: phase === 0 ? 0 : 6 }} transition={{ duration: 0.5, ease }}>
          <span className="k">CTA x</span>
          <span>expected 436.5</span>
          <span className="bad">actual 373.0</span>
        </motion.div>
        <motion.div className="call call-color" animate={{ opacity: phase === 0 ? 1 : 0, y: phase === 0 ? 0 : 6 }} transition={{ duration: 0.5, ease, delay: 0.05 }}>
          <span className="k">color</span>
          <span>expected #ffffff</span>
          <span className="bad">actual #000000</span>
        </motion.div>
      </div>

      <div className="meter">
        <div className="m-left">
          <span className="m-label">overall_match</span>
          <span className="m-num">
            <motion.span>{shown}</motion.span>
            <small>%</small>
          </span>
        </div>
        <div className="m-track" aria-hidden="true">
          <div className="m-bar">
            <motion.i style={{ width }} className={passed ? "ok" : undefined} />
            <span className="m-gate" />
          </div>
          <ol className="m-runs">
            {runs.map((r, i) => (
              <li key={r.v} data-on={i <= phase ? "" : undefined}>
                <b>{r.v}</b> {r.match.toFixed(1)}
              </li>
            ))}
          </ol>
        </div>
        <span className={`chip${passed ? " chip-ok" : ""}`}>{passed ? L("99% 넘음", "Over 99%") : L("99% 미만", "Under 99%")}</span>
      </div>
    </Frame>
  );
}

const Frame = styled.div`
  position: relative;
  aspect-ratio: 16 / 10;
  border-radius: var(--r);
  background: var(--sheet);
  box-shadow: 0 0 0 1px var(--line), 0 30px 80px -40px rgb(0 0 0 / 0.35);
  overflow: hidden;
  --pad-l: 7%;
  --pad-t: 13%;

  .ruler { position: absolute; pointer-events: none; }
  .ruler-x {
    left: 0; right: 0; top: 0; height: 22px;
    border-bottom: 1px solid var(--line);
    background:
      repeating-linear-gradient(90deg, var(--line-2) 0 1px, transparent 1px 48px) 0 100% / 100% 9px no-repeat,
      repeating-linear-gradient(90deg, var(--line) 0 1px, transparent 1px 8px) 0 100% / 100% 4px no-repeat;
  }
  .ruler-y {
    top: 0; bottom: 0; left: 0; width: 22px;
    border-right: 1px solid var(--line);
    background:
      repeating-linear-gradient(180deg, var(--line-2) 0 1px, transparent 1px 48px) 100% 0 / 9px 100% no-repeat,
      repeating-linear-gradient(180deg, var(--line) 0 1px, transparent 1px 8px) 100% 0 / 4px 100% no-repeat;
  }

  .crop { position: absolute; width: 14px; height: 14px; border-color: var(--ink-3); border-style: solid; border-width: 0; }
  .c1 { left: calc(var(--pad-l) - 20px); top: calc(var(--pad-t) - 20px); border-right-width: 1px; border-bottom-width: 1px; }
  .c2 { right: calc(6% - 20px); top: calc(var(--pad-t) - 20px); border-left-width: 1px; border-bottom-width: 1px; }
  .c3 { left: calc(var(--pad-l) - 20px); bottom: calc(24% - 20px); border-right-width: 1px; border-top-width: 1px; }
  .c4 { right: calc(6% - 20px); bottom: calc(24% - 20px); border-left-width: 1px; border-top-width: 1px; }

  .legend { position: absolute; top: 34px; right: 6%; display: flex; gap: 16px; font: 500 12px/1 var(--mono); color: var(--ink-2); }
  .legend span { display: inline-flex; align-items: center; gap: 7px; }
  .sw { display: inline-block; width: 11px; height: 11px; border-radius: 3px; }
  .sw-design { background: var(--ink); }
  .sw-build { border: 1.5px solid var(--miss); }

  .art { position: absolute; left: var(--pad-l); right: 6%; top: var(--pad-t); bottom: 24%; }
  .design, .build { position: absolute; inset: 0; }
  .b, .o { position: absolute; display: block; }
  .b { background: var(--art-1); }
  .o { border: 1.5px solid var(--miss); border-radius: 4px; }
  .label { left: 0; top: 2%; width: 13%; height: 5%; border-radius: 99px; }
  .b.label { background: var(--art-3); }
  .t1 { left: 0; top: 15%; width: 50%; height: 10%; border-radius: 6px; }
  .t2 { left: 0; top: 28%; width: 38%; height: 10%; border-radius: 6px; }
  .p1, .p2, .p3 { left: 0; height: 3.6%; border-radius: 99px; }
  .b.p1, .b.p2, .b.p3 { background: var(--art-3); }
  .p1 { top: 46%; width: 46%; }
  .p2 { top: 53%; width: 49%; }
  .p3 { top: 60%; width: 33%; }
  .cta { left: 0; top: 74%; width: 19%; height: 13%; border-radius: 99px; }
  .b.cta { display: grid; place-items: center; }
  .cta-in { display: block; width: 52%; height: 22%; border-radius: 99px; background: var(--sheet); }
  .img { left: 58%; top: 0; width: 42%; height: 87%; border-radius: 14px; overflow: hidden; }
  .b.img { background: var(--art-2); }
  .b.img svg { width: 100%; height: 100%; display: block; fill: var(--art-3); }
  .o.img { border-radius: 14px; }

  .call {
    position: absolute; display: flex; flex-wrap: wrap; gap: 4px 10px; align-items: center;
    padding: 7px 10px; border-radius: 8px;
    background: var(--term); color: var(--term-ink);
    font: 500 12px/1.2 var(--mono); white-space: nowrap;
    box-shadow: 0 10px 30px -12px rgb(0 0 0 / 0.45);
  }
  .call .k { color: var(--term-dim); }
  .call .bad { color: #ff7d9b; }
  .call-cta { left: 21%; top: 76.5%; }
  .call-color { left: 21%; top: 89%; }

  .meter {
    position: absolute; left: 22px; right: 0; bottom: 0; height: 19%;
    display: flex; align-items: center; gap: 28px; padding: 0 calc(6%) 0 calc(var(--pad-l) - 22px);
    border-top: 1px solid var(--line);
    background: color-mix(in srgb, var(--panel) 55%, var(--sheet));
  }
  .m-left { display: grid; gap: 2px; min-width: 130px; }
  .m-label { font: 500 12px/1 var(--mono); color: var(--ink-3); }
  .m-num { font: 600 clamp(26px, 3.1vw, 40px)/1 var(--mono); letter-spacing: -0.04em; font-variant-numeric: tabular-nums; }
  .m-num small { font-size: 0.5em; margin-left: 2px; color: var(--ink-2); letter-spacing: 0; }
  .m-track { flex: 1; display: grid; gap: 10px; min-width: 0; }
  .m-bar { position: relative; height: 6px; border-radius: 99px; background: var(--sunk); }
  .m-bar i { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 99px; background: var(--miss); transition: background 0.5s; }
  .m-bar i.ok { background: var(--ok); }
  .m-gate { position: absolute; left: 80%; top: -4px; bottom: -4px; width: 2px; border-radius: 2px; background: var(--ink); }
  .m-gate::after { content: "99"; position: absolute; left: 50%; top: -15px; transform: translateX(-50%); font: 500 10.5px/1 var(--mono); white-space: nowrap; color: var(--ink-2); }
  .m-runs { display: flex; gap: 18px; font: 500 12px/1 var(--mono); color: var(--ink-3); }
  .m-runs li { transition: color 0.4s; }
  .m-runs li[data-on] { color: var(--ink-2); }
  .m-runs b { font-weight: 600; color: inherit; }
  .chip { flex: none; padding: 8px 12px; border-radius: 99px; font: 600 13px/1 var(--font); background: var(--miss-soft); color: var(--miss); transition: background 0.5s, color 0.5s; }
  .chip-ok { background: var(--ok-soft); color: var(--ok); }

  @media (max-width: 960px) {
    .call { font-size: 11px; padding: 6px 8px; }
    .m-runs { display: none; }
  }
  @media (max-width: 640px) {
    aspect-ratio: 4 / 4.4;
    --pad-l: 10%;
    --pad-t: 18%;
    .art { right: 7%; bottom: 30%; }
    .c2, .c4 { right: calc(7% - 16px); }
    .c3, .c4 { bottom: calc(30% - 16px); }
    .legend { top: 32px; font-size: 11px; gap: 12px; }
    .t1 { width: 54%; }
    .img { left: 62%; width: 38%; height: 56%; }
    .cta { top: 72%; width: 30%; height: 11%; }
    .call { left: 0 !important; font-size: 10.5px; gap: 2px 8px; }
    .call-cta { top: 88%; }
    .call-color { display: none; }
    .meter { height: 24%; gap: 14px; padding-right: 16px; flex-wrap: wrap; align-content: center; row-gap: 10px; }
    .m-left { min-width: 0; }
    .m-track { order: 3; flex-basis: 100%; }
    .chip { margin-left: auto; }
  }
`;
