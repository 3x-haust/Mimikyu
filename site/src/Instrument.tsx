import { useEffect, useRef, useState } from "react";
import styled from "styled-components";

import { RULER } from "./design";

const steps = (n: number) => Array.from({ length: n }, (_, i) => i * 100);

function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(hover: hover) and (pointer: fine)");
    const set = () => setFine(q.matches);
    set();
    q.addEventListener("change", set);
    return () => q.removeEventListener("change", set);
  }, []);
  return fine;
}

export function Instrument() {
  const fine = useFinePointer();
  const v = useRef<HTMLElement>(null);
  const h = useRef<HTMLElement>(null);
  const tag = useRef<HTMLSpanElement>(null);
  const mx = useRef<HTMLElement>(null);
  const my = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!fine) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    const els = () => [v.current, h.current, tag.current, mx.current, my.current];
    const show = (on: boolean) => els().forEach((el) => el && (el.style.opacity = on ? "1" : "0"));
    const draw = () => {
      frame = 0;
      if (v.current) v.current.style.transform = `translateX(${x}px)`;
      if (h.current) h.current.style.transform = `translateY(${y}px)`;
      if (mx.current) mx.current.style.transform = `translateX(${x}px)`;
      if (my.current) my.current.style.transform = `translateY(${y}px)`;
      if (tag.current) {
        const flip = x > window.innerWidth - 150;
        tag.current.style.transform = `translate(${flip ? x - 12 : x + 12}px, ${y + 12}px) translateX(${flip ? "-100%" : "0"})`;
        tag.current.textContent = `x ${Math.round(x)}  y ${Math.round(y)}`;
      }
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      show(true);
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const leave = () => show(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
    };
  }, [fine]);

  return (
    <Rig aria-hidden="true">
      <div className="r-top">
        {steps(40).map((n) => (
          <span key={n} style={{ left: n }}>
            {n}
          </span>
        ))}
        {fine && <i className="mark mark-x" ref={mx} />}
      </div>
      <div className="r-left">
        {steps(30).map((n) => (
          <span key={n} style={{ top: n }}>
            {n}
          </span>
        ))}
        {fine && <i className="mark mark-y" ref={my} />}
      </div>
      <div className="r-corner" />
      {fine && (
        <>
          <i className="cross cross-v" ref={v} />
          <i className="cross cross-h" ref={h} />
          <span className="readout" ref={tag} />
        </>
      )}
    </Rig>
  );
}

const Rig = styled.div`
  position: fixed;
  inset: 0;
  z-index: 40;
  pointer-events: none;
  font: 500 9.5px/1 var(--mono);
  color: var(--ink-3);

  .r-top, .r-left, .r-corner { position: absolute; background: var(--page); overflow: hidden; }
  .r-top {
    left: 0; right: 0; top: 0; height: ${RULER}px;
    border-bottom: 1px solid var(--line-2);
    background:
      repeating-linear-gradient(90deg, var(--line-2) 0 1px, transparent 1px 100px) 0 0 / 100% 100% no-repeat,
      repeating-linear-gradient(90deg, var(--line-2) 0 1px, transparent 1px 50px) 0 100% / 100% 7px no-repeat,
      repeating-linear-gradient(90deg, var(--line) 0 1px, transparent 1px 10px) 0 100% / 100% 4px no-repeat,
      var(--page);
  }
  .r-top span { position: absolute; top: 3px; margin-left: 3px; }
  .r-left {
    left: 0; top: 0; bottom: 0; width: ${RULER}px;
    border-right: 1px solid var(--line-2);
    background:
      repeating-linear-gradient(180deg, var(--line-2) 0 1px, transparent 1px 100px) 0 0 / 100% 100% no-repeat,
      repeating-linear-gradient(180deg, var(--line-2) 0 1px, transparent 1px 50px) 100% 0 / 7px 100% no-repeat,
      repeating-linear-gradient(180deg, var(--line) 0 1px, transparent 1px 10px) 100% 0 / 4px 100% no-repeat,
      var(--page);
  }
  .r-left span { position: absolute; left: 2px; margin-top: 3px; writing-mode: vertical-rl; transform: rotate(180deg); }
  .r-corner { left: 0; top: 0; width: ${RULER}px; height: ${RULER}px; border-right: 1px solid var(--line-2); border-bottom: 1px solid var(--line-2); }

  .mark { position: absolute; display: block; background: var(--miss); opacity: 0; transition: opacity 0.2s; }
  .mark-x { left: 0; top: 0; width: 1px; height: 100%; }
  .mark-y { left: 0; top: 0; width: 100%; height: 1px; }
  .cross { position: absolute; display: block; opacity: 0; transition: opacity 0.2s; }
  .cross-v { left: 0; top: ${RULER}px; bottom: 0; width: 0; border-left: 1px dashed color-mix(in srgb, var(--miss) 45%, transparent); }
  .cross-h { left: ${RULER}px; right: 0; top: 0; height: 0; border-top: 1px dashed color-mix(in srgb, var(--miss) 45%, transparent); }
  .readout {
    position: absolute; left: 0; top: 0; opacity: 0; transition: opacity 0.2s;
    padding: 4px 6px; background: var(--ink); color: var(--page);
    font: 500 11px/1 var(--mono); white-space: pre;
  }

  @media (max-width: 640px) {
    .r-top span:nth-child(odd), .r-left span:nth-child(odd) { visibility: hidden; }
  }
`;
