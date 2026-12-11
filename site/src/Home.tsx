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
          {L(
            <>
              AI가 시안을 멋대로{" "}
              <br className="m" />
              바꾸는 거,{" "}
              <br />
              이제 안 봐도 돼요.
            </>,
            <>
              Stop your AI from{" "}
              <br />
              redesigning your Figma.
            </>,
          )}
        </motion.h1>
        <motion.p className="lead" {...enter(1)}>
          {L(
            "Mimikyu는 Figma 시안을 그대로 웹 코드로 옮기는 에이전트 스킬이에요. 다 만들면 화면을 찍어서 시안이랑 몇 px 다른지 재고, 맞을 때까지 고쳐요.",
            "Mimikyu is an agent skill that builds your Figma design as drawn. Then it screenshots the page, measures it against the design and keeps fixing until it matches.",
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

function Why() {
  const L = useL();
  return (
    <Split aria-labelledby="why-title">
      <div className="wrap grid">
        <motion.h2 id="why-title" {...rise}>
          {L("눈으로 안 보고, 재서 고쳐요.", "It measures. It doesn't eyeball.")}
        </motion.h2>
        <motion.div className="body" {...rise}>
          <p>
            {L(
              "“원본이랑 다르잖아, 안 보여?” 캡처를 줘도 AI는 다른 곳을 못 찾아요. Mimikyu는 글자마다 위치, 색, 크기, 굵기를 시안 값과 맞춰 보고, 틀리면 몇 px인지 숫자로 알려 줘요.",
              "“It's not the same, can't you see?” Hand your AI a screenshot and it still can't find the difference. Mimikyu checks every piece of text against the design for position, colour, size and weight, and tells you how many pixels are off.",
            )}
          </p>
          <p>
            {L(
              "화면을 9칸으로 나눠 칸마다 99% 넘게 맞고, 틀린 값이 하나도 없을 때 멈춰요. 세 번 고쳐도 안 나아지면 짐작하지 않고 시안 값을 다시 읽어요. 그래도 안 되면 어디가 몇 px 다른지 적어서 알려 줘요.",
              "It stops when each of nine regions matches over 99% and no value is off. If three rounds don't help, it rereads the design values instead of guessing. If that fails too, it tells you where and by how many pixels.",
            )}
          </p>
          <p>
            {L(
              "스택은 정하지 않아요. React든 Vue든 쓰던 프로젝트든, 말한 대로 만들어요.",
              "It doesn't choose your stack. React, Vue or the project you already have: it builds in what you ask for.",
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

  h1 { max-width: 15em; font-size: 60px; line-height: 1.08; letter-spacing: -0.032em; color: var(--ink); }
  [data-lang="ko"] & h1 { font-size: 56px; line-height: 1.16; letter-spacing: -0.035em; }
  .lead { max-width: 34em; margin-top: 24px; font-size: 18px; line-height: 1.6; color: var(--ink-2); }
  h1 br.m { display: none; }
  .row { display: flex; align-items: center; gap: 10px; margin-top: 36px; }
  .meta { margin-left: 14px; font-size: 13.5px; color: var(--ink-2); }
  .stage { margin-top: 72px; }
  .note { margin-top: 16px; font-size: 13px; color: var(--ink-3); }

  @media (max-width: 960px) {
    padding: 80px 0 80px;
    h1, [data-lang="ko"] & h1 { font-size: 46px; }
  }
  @media (max-width: 640px) {
    padding: 48px 0 64px;
    h1 { font-size: 36px; }
    [data-lang="ko"] & h1 { font-size: 32px; line-height: 1.22; }
    h1 br:not(.m) { display: none; }
    [data-lang="ko"] & h1 br { display: inline; }
    .lead { margin-top: 16px; font-size: 16px; }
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
  h2 { font-size: 34px; line-height: 1.2; letter-spacing: -0.025em; color: var(--ink); max-width: 12em; }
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
`;
