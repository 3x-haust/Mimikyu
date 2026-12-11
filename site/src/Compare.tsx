import { useCallback, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import styled from "styled-components";

import { useL } from "./marks";

const runs = [
  { v: "v1", match: 96.7, from: 0 },
  { v: "v2", match: 98.5, from: 0.4 },
  { v: "v9", match: 99.5, from: 0.85 },
];

const shapes = ["label", "t1", "t2", "p1", "p2", "p3", "cta", "img"] as const;
type Shape = (typeof shapes)[number];

function offsets(a: number): Record<Shape, CSSProperties> {
  const title = { transform: `translateY(${7 * a}px)` };
  return {
    label: title,
    t1: title,
    t2: { transform: `translateY(${7 * a}px) scaleX(${1 + 0.16 * a})`, transformOrigin: "left center" },
    p1: title,
    p2: title,
    p3: title,
    cta: { transform: `translateX(${-16 * a}px)` },
    img: { transform: `translate(${10 * a}px, ${-5 * a}px)` },
  };
}

function initial(): number | null {
  if (typeof location === "undefined") return null;
  const q = new URLSearchParams(location.search).get("p");
  return q === null ? null : Math.max(0, Math.min(1, Number(q)));
}

export function Compare() {
  const L = useL();
  const forced = initial();
  const [p, setP] = useState(forced ?? 0.46);
  const [touched, setTouched] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef(false);


  const a = Math.max(0, Math.min(1, (0.85 - p) / 0.85));
  const run = [...runs].reverse().find((r) => p >= r.from) ?? runs[0];
  const passed = run.match >= 99;
  const o = offsets(a);
  const pct = `${(p * 100).toFixed(2)}%`;

  const at = useCallback((clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setP(Math.max(0, Math.min(1, (clientX - r.left) / r.width)));
  }, []);
  const down = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = true;
    setTouched(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    at(e.clientX);
  };
  const move = (e: PointerEvent<HTMLDivElement>) => drag.current && at(e.clientX);
  const up = () => (drag.current = false);
  const key = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 0.1 : 0.02;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") setP((v) => Math.min(1, v + step));
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") setP((v) => Math.max(0, v - step));
    else if (e.key === "Home") setP(0);
    else if (e.key === "End") setP(1);
    else return;
    e.preventDefault();
    setTouched(true);
  };

  const art = (kind: "design" | "build") =>
    shapes.map((s) => <i key={s} className={`s ${s}`} style={kind === "build" ? o[s] : undefined} />);

  return (
    <Wrap>
      <Frame
        ref={box}
        data-shot=""
        className={touched ? "touched" : undefined}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      >
        <div className="art design" aria-hidden="true">
          {shapes.map((s) =>
            s === "img" ? (
              <i key={s} className="s img">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                  <circle cx="70" cy="30" r="9" />
                  <path d="M0 100 L34 52 L54 76 L70 60 L100 100 Z" />
                </svg>
              </i>
            ) : (
              <i key={s} className={`s ${s}`} />
            ),
          )}
        </div>

        <div className="pane" style={{ clipPath: `inset(0 0 0 ${pct})` }} aria-hidden="true">
          <div className="xor">
            <div className="art white">{art("design")}</div>
            <div className="art white diffl">{art("build")}</div>
          </div>
          <div className="tint" />
          <div className="art faint">{art("build")}</div>
          <div className="art ghost">{art("design")}</div>
          {a > 0.04 && (
            <span className="delta" style={{ opacity: Math.min(1, a * 3) }}>
              Δx {(-16 * a).toFixed(1)}px
            </span>
          )}
        </div>

        <i className="ruler" aria-hidden="true" />
        <span className="tag tag-l" aria-hidden="true">
          Figma
        </span>
        <span className="tag tag-r" aria-hidden="true">
          {L("차이", "Diff")}
        </span>
        {!touched && forced === null && (
          <span className="hint" aria-hidden="true">
            {L("손잡이를 끌어 봐요", "Drag the handle")}
          </span>
        )}
        <div
          className="handle"
          style={{ left: pct }}
          role="slider"
          tabIndex={0}
          aria-label={L("시안과 만든 화면 비교", "Compare the design and your page")}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(p * 100)}
          aria-valuetext={`${run.v} ${run.match.toFixed(1)}%`}
          onKeyDown={key}
        >
          <span className="knob">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M6 4 2 8l4 4M10 4l4 4-4 4" />
            </svg>
          </span>
        </div>
      </Frame>
      <div className="read">
        <span className="r-run">
          run <b>{run.v}</b>
        </span>
        <span className="r-match">
          overall_match <b className={passed ? "ok" : "bad"}>{run.match.toFixed(1)}%</b>
        </span>
        <span className="r-gate">≥ 99.0</span>
        <span className={`r-chip ${passed ? "ok" : "bad"}`}>{passed ? L("통과", "Pass") : L("다시 고치는 중", "Fixing again")}</span>
      </div>
    </Wrap>
  );
}

const Wrap = styled.div`
  .read {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 22px;
    padding: 12px 0;
    font: 500 13px/1 var(--mono);
    color: var(--ink-2);
  }
  .read b { font-weight: 600; color: var(--ink); }
  .read b.bad { color: var(--miss); }
  .read b.ok { color: var(--ok); }
  .r-match b { font-size: 15px; }
  .r-gate { color: var(--ink-3); }
  .r-run { color: var(--ink-3); }
  .r-chip { margin-left: auto; padding: 5px 8px; border: 1px solid currentColor; }
  .r-chip.bad { color: var(--miss); }
  .r-chip.ok { color: var(--ok); }
`;

const Frame = styled.div`
  position: relative;
  aspect-ratio: 16 / 9;
  border: 1px solid var(--line-2);
  background: var(--page);
  overflow: hidden;
  touch-action: pan-y;
  cursor: ew-resize;
  user-select: none;

  .art { position: absolute; left: 7%; right: 6%; top: 11%; bottom: 11%; }
  .s { position: absolute; display: block; }
  .design .s { background: var(--art-1); }
  .design .label, .design .p1, .design .p2, .design .p3 { background: var(--art-3); }
  .design .img { background: var(--art-2); overflow: hidden; }
  .design .img svg { width: 100%; height: 100%; display: block; fill: var(--art-4); }
  .label { left: 0; top: 2%; width: 13%; height: 5%; }
  .t1 { left: 0; top: 15%; width: 50%; height: 11%; }
  .t2 { left: 0; top: 29%; width: 38%; height: 11%; }
  .p1, .p2, .p3 { left: 0; height: 3.4%; }
  .p1 { top: 48%; width: 46%; }
  .p2 { top: 55%; width: 49%; }
  .p3 { top: 62%; width: 33%; }
  .cta { left: 0; top: 77%; width: 19%; height: 13%; }
  .img { left: 58%; top: 0; width: 42%; height: 90%; }

  .pane { position: absolute; inset: 0; background: var(--page); isolation: isolate; }
  .xor { position: absolute; inset: 0; background: var(--diff-bg); filter: var(--diff-filter); }
  .white .s { background: #fff; }
  .diffl { mix-blend-mode: difference; }
  .tint { position: absolute; inset: 0; background: var(--miss); mix-blend-mode: var(--diff-blend); }
  .faint .s { background: var(--ink); opacity: 0.06; }
  .ghost .s { background: none; outline: 1px dashed var(--line-2); outline-offset: -1px; }
  .delta { position: absolute; right: 2.5%; bottom: 3%; font: 600 12px/1 var(--mono); color: var(--miss); }

  .ruler {
    position: absolute; left: 0; right: 0; top: 0; height: 7px; z-index: 1; pointer-events: none;
    background:
      repeating-linear-gradient(90deg, var(--line-2) 0 1px, transparent 1px 100px) 0 0 / 100% 7px no-repeat,
      repeating-linear-gradient(90deg, var(--line) 0 1px, transparent 1px 10px) 0 0 / 100% 4px no-repeat;
  }
  .tag { position: absolute; top: 16px; z-index: 1; font: 500 11px/1 var(--mono); color: var(--ink-3); pointer-events: none; }
  .tag-l { left: 14px; }
  .tag-r { right: 14px; }
  .hint { position: absolute; left: 14px; bottom: 12px; z-index: 1; font: 500 11px/1 var(--mono); color: var(--ink-3); pointer-events: none; }
  .handle { position: absolute; top: 0; bottom: 0; width: 0; border-left: 1px solid var(--ink); outline: none; }
  .knob {
    position: absolute; top: 50%; left: 0; transform: translate(-50%, -50%);
    display: grid; place-items: center; width: 30px; height: 30px;
    background: var(--ink); color: var(--page);
  }
  .knob svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: square; }
  .handle:focus-visible .knob { outline: 2px solid var(--miss); outline-offset: 2px; }

  @media (max-width: 640px) {
    aspect-ratio: 4 / 5;
    .art { left: 8%; right: 8%; top: 8%; bottom: 8%; }
    .img { left: 0; top: 0; width: 100%; height: 38%; }
    .label { top: 45%; width: 22%; height: 3.5%; }
    .t1 { top: 52%; width: 80%; height: 7%; }
    .t2 { top: 61%; width: 60%; height: 7%; }
    .p1 { top: 72%; width: 86%; height: 2.4%; }
    .p2 { top: 76.5%; width: 92%; height: 2.4%; }
    .p3 { top: 81%; width: 60%; height: 2.4%; }
    .cta { top: 89%; width: 38%; height: 9%; }
  }
`;
