import { motion } from "motion/react";
import { useState } from "react";
import styled from "styled-components";

import { Link, motionPresets } from "@axolotl/kit";

import { MimikyuLayout } from "./Layout";
import { GITHUB, INSTALL, useL } from "./marks";
import { Studio } from "./Studio";

const { rise, enter } = motionPresets;

export function MimikyuHome() {
  return (
    <MimikyuLayout>
      <Hero />
      <Why />
      <Install />
    </MimikyuLayout>
  );
}

function Hero() {
  const L = useL();
  return (
    <HeroSec aria-labelledby="hero-title">
      <div className="wrap">
        <motion.h1 id="hero-title" {...enter(0)}>
          <span className="ask">
            <span className="pr" aria-hidden="true">
              ›
            </span>
            <span className="said">
              <span className="sr">“</span>
              {L("이거랑 똑같이 만들어.", "Make it exactly like this.")}
              <span className="sr">” </span>
            </span>
            <span className="caret" aria-hidden="true" />
          </span>
          <span className="reply">
            {L(
              <>
                그래도 AI는 <Off word="폰트를" /> 바꿉니다.
              </>,
              <>
                Your AI still changes the <Off word="font" />.
              </>,
            )}
          </span>
        </motion.h1>
        <motion.p className="lead" {...enter(1)}>
          {L(
            "Mimikyu는 에이전트 스킬이에요. AI가 Figma 시안을 새로 디자인하지 않고 그대로 옮기게 해요. 다 만들면 화면을 찍어서 시안이랑 재 보고, 다른 데가 없을 때까지 고쳐요.",
            "Mimikyu is an agent skill. It makes your AI build the Figma design as drawn instead of redesigning it, then measures the result against the design and keeps fixing until nothing is off.",
          )}
        </motion.p>
        <motion.div className="row" {...enter(2)}>
          <Link className="btn btn-main" href="/mimikyu#install">
            {L("설치하기", "Install")}
          </Link>
          <a className="btn btn-quiet" href={GITHUB}>
            GitHub
          </a>
          <p className="meta">{L("Claude Code · Codex · pi에서 써요. 무료, MIT.", "For Claude Code, Codex and pi. Free, MIT.")}</p>
        </motion.div>
        <motion.div className="stage" {...enter(3)}>
          <Studio />
          <p className="note">
            {L(
              "시안은 예시로 그린 결제 화면이에요. 일치율은 두 화면을 Mimikyu로 실제로 잰 값이에요.",
              "The design is a sample checkout screen. The scores are Mimikyu's own measurements of these two screens.",
            )}
          </p>
        </motion.div>
      </div>
    </HeroSec>
  );
}

function Off({ word }: { word: string }) {
  return (
    <span className="off">
      {word}
      <span className="tag" aria-hidden="true">
        <span className="t-prop">fontFamily</span>
        <span className="t-exp">IBM Plex Sans KR</span>
        <span className="t-act">serif</span>
      </span>
    </span>
  );
}

function Why() {
  const L = useL();
  return (
    <Split aria-labelledby="why-title">
      <div className="wrap grid">
        <motion.h2 id="why-title" {...rise}>
          {L("“원본이랑 다르잖아, 안 보여?”", "“It’s not the same. Can’t you see it?”")}
        </motion.h2>
        <motion.div className="body" {...rise}>
          <p>
            {L(
              <>
                캡처를 줘도 AI는 어디가 다른지 못 찾아요. 그래서 Mimikyu는 눈으로 안 보고 재요. 글자마다 위치, 색, 크기, 굵기를 시안 값이랑 맞춰 보고, 다르면{" "}
                <code className="val">y 304 → 310</code>처럼 숫자로 적어요.
              </>,
              <>
                Hand your AI a screenshot and it still can't find the difference. Mimikyu doesn't look, it measures. Every piece of text is checked against the
                design for position, colour, size and weight, and anything off is written down as a number: <code className="val">y 304 → 310</code>.
              </>,
            )}
          </p>
          <p>
            {L(
              "화면을 9칸으로 나눠서 칸마다 99%를 넘고 다른 값이 하나도 없어야 멈춰요. 세 번 고쳐도 안 나아지면 짐작하지 않고 시안 값을 다시 읽어요. 그래도 안 되면 어디가 몇 px 다른지 적어서 알려 줘요.",
              "It stops only when each of nine regions matches over 99% and no value is off. If three rounds don't help, it rereads the design values instead of guessing. If that fails too, it tells you where and by how many pixels.",
            )}
          </p>
          <p>
            {L(
              "시안에 없는 건 만들지 않아요. 스택도 정하지 않아요. React든 Vue든 쓰던 프로젝트든, 말한 대로 만들어요.",
              "It doesn't add anything the design doesn't have, and it doesn't pick your stack. React, Vue or the project you already have: it builds in what you ask for.",
            )}
          </p>
        </motion.div>
      </div>
    </Split>
  );
}

function Install() {
  const L = useL();
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL);
      setDone(true);
      setTimeout(() => setDone(false), 1600);
    } catch {
      setDone(false);
    }
  };
  return (
    <Split id="install" className="stack" aria-labelledby="install-title">
      <div className="wrap grid">
        <motion.h2 id="install-title" {...rise}>
          {L("설치는 한 줄이에요.", "One line to install.")}
        </motion.h2>
        <motion.div className="body" {...rise}>
          <p>
            {L(
              "Claude Code, Codex, pi를 찾아서 각각에 넣어 줘요. 다시 실행하면 업데이트돼요.",
              "It finds Claude Code, Codex and pi and adds itself to each. Run it again to update.",
            )}
          </p>
          <Cmd>
            <code>{INSTALL}</code>
            <button type="button" onClick={copy}>
              {done ? L("복사했어요", "Copied") : L("복사", "Copy")}
            </button>
          </Cmd>
          <p>{L("그다음 에이전트에 Figma 링크와 프로젝트 이름을 보내면 시작해요.", "Then send your agent a Figma link and a project name.")}</p>
          <Cmd className="plain">
            <code>https://www.figma.com/design/FILE_KEY/Shop?node-id=1-46 my-shop</code>
          </Cmd>
          <p className="small">
            {L(
              "Node.js 20 이상, Python 3, Figma 토큰이 있어야 해요. pnpm, Pillow, Playwright는 처음 돌릴 때 알아서 깔아요.",
              "You need Node.js 20+, Python 3 and a Figma token. pnpm, Pillow and Playwright install themselves on the first run.",
            )}
          </p>
        </motion.div>
      </div>
    </Split>
  );
}

const HeroSec = styled.section`
  padding: 112px 0 104px;

  h1 { display: grid; justify-items: start; gap: 44px; color: var(--ink); }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  .ask {
    display: inline-flex; align-items: center; gap: 12px;
    max-width: 100%; padding: 13px 20px 13px 16px;
    border-radius: 12px; background: var(--panel); box-shadow: inset 0 0 0 1px var(--line-2);
    font: 400 22px/1.35 var(--display); letter-spacing: 0;
  }
  .pr { font: 400 20px/1 var(--mono); color: var(--ink-3); }
  .caret { width: 2px; height: 1.15em; margin-left: -8px; background: var(--ink-2); animation: mk-blink 1s steps(1) 3 both; }
  @keyframes mk-blink { 50% { opacity: 0; } }
  .reply { display: block; max-width: 13em; font: 500 64px/1.22 var(--display); letter-spacing: -0.012em; }
  [data-lang="en"] & .reply { max-width: 14em; letter-spacing: -0.018em; }
  .off {
    position: relative; display: inline-block;
    padding: 0 0.06em; margin: 0 -0.02em;
    font-family: var(--wrong); font-weight: 400; letter-spacing: 0;
    box-shadow: 0 0 0 1px var(--miss);
  }
  .tag {
    position: absolute; left: -1px; bottom: calc(100% + 1px);
    display: flex; gap: 7px; padding: 5px 8px 4px;
    border-radius: 4px 4px 4px 0;
    background: var(--miss); color: #fff;
    font: 500 12px/1.2 var(--mono); letter-spacing: 0; white-space: nowrap;
  }
  .t-exp { opacity: 0.8; }
  .t-act::before { content: "→"; margin-right: 7px; opacity: 0.75; }
  .lead { max-width: 34em; margin-top: 28px; font-size: 18px; line-height: 1.6; color: var(--ink-2); }
  .row { display: flex; align-items: center; gap: 10px; margin-top: 36px; }
  .meta { margin-left: 14px; font-size: 13.5px; color: var(--ink-2); }
  .stage { margin-top: 72px; }
  .note { margin-top: 16px; font-size: 13px; color: var(--ink-3); }

  @media (max-width: 960px) {
    padding: 80px 0 80px;
    .reply { font-size: 50px; }
  }
  @media (max-width: 640px) {
    padding: 48px 0 64px;
    h1 { gap: 40px; }
    .ask { gap: 10px; padding: 11px 16px 11px 13px; font-size: 18px; }
    .pr { font-size: 17px; }
    .reply { font-size: 38px; line-height: 1.25; }
    .tag { top: calc(100% + 1px); bottom: auto; border-radius: 0 4px 4px 4px; font-size: 12px; gap: 5px; padding: 4px 6px 3px; }
    [data-lang="en"] & .tag { left: auto; right: -1px; border-radius: 4px 0 4px 4px; }
    .t-exp { display: none; }
    .t-act::before { margin-right: 5px; }
    .lead { margin-top: 44px; font-size: 16px; }
    .row { flex-wrap: wrap; margin-top: 28px; }
    .meta { flex-basis: 100%; margin: 6px 0 0; }
    .stage { margin-top: 44px; margin-left: -4px; margin-right: -4px; }
  }
`;

const Split = styled.section`
  border-top: 1px solid var(--line);
  padding: 104px 0;
  scroll-margin-top: 0;

  .grid { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: 48px; }
  h2 { font-size: 34px; line-height: 1.3; letter-spacing: -0.01em; color: var(--ink); max-width: 12em; }
  .val { padding: 2px 6px; border-radius: 5px; background: var(--btn-2); color: var(--ink); font-size: 0.86em; white-space: nowrap; }
  .body { display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; max-width: 720px; min-width: 0; }
  .body > p { max-width: 600px; font-size: 17px; line-height: 1.7; color: var(--ink-2); }
  .small { font-size: 14px !important; line-height: 1.65; color: var(--ink-3) !important; }

  &.stack .grid { grid-template-columns: minmax(0, 1fr); gap: 28px; }
  &.stack .body { max-width: 760px; }

  @media (max-width: 960px) {
    padding: 80px 0;
    .grid { grid-template-columns: minmax(0, 1fr); gap: 24px; }
  }
  @media (max-width: 640px) {
    padding: 64px 0;
    h2 { font-size: 27px; }
    .body > p { font-size: 16px; }
  }
`;

const Cmd = styled.div`
  display: flex; align-items: center; gap: 12px;
  min-height: 52px; padding: 8px 8px 8px 16px;
  border-radius: 10px;
  background: var(--panel);
  box-shadow: inset 0 0 0 1px var(--line-2);

  code { flex: 1; min-width: 0; overflow-x: auto; white-space: nowrap; font-size: 12.5px; color: var(--ink); scrollbar-width: none; }
  button { flex: none; height: 34px; padding: 0 14px; border: 0; border-radius: 7px; background: var(--btn); color: var(--btn-ink); font: 500 13px/1 var(--sans); cursor: pointer; }
  button:hover { opacity: 0.88; }
  &.plain { padding-right: 16px; }
  &.plain code { color: var(--ink-2); }

  @media (max-width: 640px) {
    code { padding-right: 24px; mask-image: linear-gradient(to right, #000 calc(100% - 28px), transparent); }
    button { position: relative; }
    button::after { content: ""; position: absolute; left: 0; right: 0; top: 50%; height: 44px; transform: translateY(-50%); }
  }
`;
