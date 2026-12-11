import { motion } from "motion/react";
import { useState, type ReactNode } from "react";
import styled from "styled-components";

import { Link, motionPresets } from "@axolotl/kit";

import { MimikyuLayout } from "./Layout";
import { GITHUB, INSTALL, useL } from "./marks";
import { Stage } from "./Stage";

const { rise, enter, item } = motionPresets;

export function MimikyuHome() {
  return (
    <MimikyuLayout>
      <HeroSection />
      <WhySection />
      <LoopSection />
      <SignalsSection />
      <GatesSection />
      <DetailsSection />
      <InstallSection />
    </MimikyuLayout>
  );
}

function CopyLine({ text, label }: { text: string; label: string }) {
  const L = useL();
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1600);
    } catch {
      setDone(false);
    }
  };
  return (
    <Copy>
      <code aria-label={label}>
        <span className="prompt" aria-hidden="true">
          $
        </span>
        {text}
      </code>
      <button type="button" onClick={copy} data-track="mimikyu_copy_install">
        {done ? L("복사됨", "Copied") : L("복사", "Copy")}
      </button>
    </Copy>
  );
}

function HeroSection() {
  const L = useL();
  return (
    <Hero aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-head">
          <motion.h1 id="hero-title" {...enter(1)}>
            {L("시안이랑 2px 다른 거,", "Stop hunting")}
            <br />
            <span className="h-exact">{L("이제 안 찾아도 돼요.", "for the 2px.")}</span>
          </motion.h1>
          <motion.div className="hero-side" {...enter(2)}>
            <div className="lede">
              <p className="lede-what">
                {L("Mimikyu는 Figma 시안을 웹 코드로 옮기는 에이전트 스킬이에요.", "Mimikyu is an agent skill that turns a Figma design into a web page.")}
              </p>
              <p>
                {L(
                  "다 만들면 화면을 찍어서 시안 위에 겹쳐 봐요. 어긋난 곳은 몇 px인지 숫자로 나오고, 99% 넘게 맞을 때까지 알아서 고쳐요.",
                  "When the page is built, it takes a screenshot and lays it over the design. Anything off comes back as a number, and it keeps fixing until more than 99% matches.",
                )}
              </p>
            </div>
            <div className="actions">
              <Link className="btn btn-ink" href="/mimikyu#install">
                {L("설치하기", "Install")}
              </Link>
              <a className="btn" href={GITHUB}>
                GitHub
              </a>
            </div>
            <p className="works">{L("Claude Code, Codex, pi에서 써요", "Works in Claude Code, Codex and pi")}</p>
          </motion.div>
        </div>
        <motion.div className="hero-stage" {...enter(3)}>
          <Stage />
          <p className="stage-note">
            {L(
              "숫자는 저장소에 있는 예시 포트폴리오를 실제로 돌린 기록이에요(example/portfolio).",
              "These numbers come from a real run on the sample portfolio in the repo (example/portfolio).",
            )}
          </p>
        </motion.div>
      </div>
    </Hero>
  );
}

function WhySection() {
  const L = useL();
  const tiles: { key: string; title: string; art: ReactNode }[] = [
    {
      key: "color",
      title: L("색이 살짝 달라요", "The colour is a shade off"),
      art: (
        <div className="art-color">
          <span className="sw a" />
          <span className="sw b" />
          <span className="tag mono">≠</span>
        </div>
      ),
    },
    {
      key: "text",
      title: L("글자가 2px 내려가 있어요", "The text sits 2px low"),
      art: (
        <div className="art-text">
          <span className="glyph">Ag</span>
          <span className="base base-a" />
          <span className="base base-b" />
          <span className="brk" />
          <span className="dim mono">2px</span>
        </div>
      ),
    },
    {
      key: "button",
      title: L("버튼이 16px 왼쪽에 있어요", "The button is 16px to the left"),
      art: (
        <div className="art-btn">
          <span className="bt bt-a" />
          <span className="bt bt-b" />
          <span className="gap" />
          <span className="dim mono">16px</span>
        </div>
      ),
    },
  ];
  return (
    <Why aria-labelledby="why-title">
      <div className="wrap">
        <motion.div className="why-head" {...rise}>
          <h2 id="why-title">{L("눈으로 보면 다 맞아 보여요.", "By eye, it all looks right.")}</h2>
          <p>
            {L(
              "AI가 만든 화면은 거의 맞아요. 그런데 색이 살짝 다르고, 글자가 2px 내려가 있고, 버튼이 16px 왼쪽에 있어요. 눈으로 찾으면 고칠 때도 감으로 고쳐요.",
              "AI-built pages are almost right. The colour is a shade off, a line sits 2px low, a button is 16px to the left. Find it by eye and you fix it by guessing.",
            )}
          </p>
        </motion.div>
        <ul className="tiles">
          {tiles.map((t, i) => (
            <motion.li key={t.key} className="tile" {...item(i)}>
              <div className="tile-art" aria-hidden="true">
                {t.art}
              </div>
              <p>{t.title}</p>
            </motion.li>
          ))}
        </ul>
        <motion.div className="says" {...rise}>
          <p className="says-lead">
            {L("Mimikyu는 “좀 다르네요” 대신 이렇게 알려 줘요.", "Instead of “looks a bit off”, Mimikyu tells you this:")}
          </p>
          <pre className="says-out">
            <span>
              <b>CTA x</b> expected 436.5 / <em>actual 373.0</em>
            </span>
            <span>
              <b>color</b> expected #ffffff / <em>actual #000000</em>
            </span>
          </pre>
        </motion.div>
      </div>
    </Why>
  );
}

function LoopSection() {
  const L = useL();
  const steps: [string, string, string][] = [
    [
      "figma-data.json",
      L("시안 값을 한 번 받아 와요", "It reads the design once"),
      L("Figma에서 색, 위치, 글자 크기를 한 번 받아서 파일로 둬요. 만들 때도, 검사할 때도 이 파일을 봐요.", "Colours, positions and font sizes come from Figma once and sit in a file. Building and checking both read that file."),
    ],
    [
      "src/",
      L("쓰는 스택으로 만들어요", "It builds in your stack"),
      L("React, Vue, 그냥 HTML, 쓰던 프로젝트 다 돼요. 말 안 하면 먼저 물어봐요.", "React, Vue, plain HTML or the project you already have. If you don't say, it asks."),
    ],
    [
      "screenshots/v1.png",
      L("페이지 전체를 찍어요", "It screenshots the whole page"),
      L("애니메이션은 끄고, 스크롤하면 나오는 부분과 이미지까지 다 띄운 다음 찍어요.", "Animations off, and everything that appears on scroll loaded first, images too."),
    ],
    [
      "compare.py",
      L("시안 위에 겹쳐 봐요", "It lays it over the design"),
      L("시안 PNG와 겹쳐서 전체가 몇 % 맞는지, 화면을 아홉 칸으로 나눠 칸마다 몇 % 맞는지 봐요.", "Against the design PNG: how much matches overall, and in each of nine squares."),
    ],
    [
      "verify.ts",
      L("글자 하나하나를 재요", "It measures every piece of text"),
      L("글자마다 위치, 색, 크기, 굵기, 줄 간격, 자간이 시안 값과 같은지 봐요.", "Position, colour, size, weight, line height and letter spacing, each checked against the design."),
    ],
    [
      "fix",
      L("큰 것부터 고쳐요", "It fixes the big things first"),
      L("자리와 크기를 먼저 고치고, 글자와 색, 테두리와 그림자 순서로 고친 다음 마지막에 1px을 맞춰요. 고칠 값은 잰 숫자에서 그대로 가져와요.", "Layout and size first, then type and colour, then borders and shadows, then the last pixel. New values come straight from the measurements."),
    ],
  ];
  return (
    <Loop id="loop" aria-labelledby="loop-title">
      <div className="wrap loop-grid">
        <motion.div className="loop-head" {...rise}>
          <p className="kicker">{L("하는 일", "What it does")}</p>
          <h2 id="loop-title">{L("찍고, 재고, 고치고, 다시 찍어요.", "Shoot, measure, fix, shoot again.")}</h2>
          <p>
            {L(
              "에이전트에게 Figma 링크와 프로젝트 이름만 보내면 돼요. 그다음은 알아서 이 순서로 해요.",
              "Send your agent a Figma link and a project name. It does the rest, in this order.",
            )}
          </p>
        </motion.div>
        <ol className="steps">
          {steps.map(([file, title, body], i) => (
            <motion.li key={file} {...item(i)}>
              <span className="n mono">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <code className="file">{file}</code>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </motion.li>
          ))}
          <motion.li className="again" {...item(steps.length)}>
            <span className="n mono" aria-hidden="true">
              ↺
            </span>
            <p>{L("다시 03번부터 찍어요. 아래 기준을 다 넘을 때까지요.", "Then it shoots again from 03, until every check below passes.")}</p>
          </motion.li>
        </ol>
      </div>
    </Loop>
  );
}

const regions: [string, number][] = [
  ["top-left", 99.9],
  ["top-center", 100.0],
  ["top-right", 100.0],
  ["mid-left", 100.0],
  ["mid-center", 99.9],
  ["mid-right", 99.6],
  ["bot-left", 100.0],
  ["bot-center", 98.8],
  ["bot-right", 97.2],
];

const props = ["x", "y", "color", "fontSize", "fontWeight", "lineHeight", "letterSpacing"];

function SignalsSection() {
  const L = useL();
  return (
    <Signals aria-labelledby="signals-title">
      <div className="wrap">
        <motion.div className="sig-head" {...rise}>
          <h2 id="signals-title">{L("다른 곳은 숫자로 나와요.", "Every difference comes back as a number.")}</h2>
          <p>
            {L(
              "겹쳐 보기는 어디가 얼마나 다른지 찾아요. 글자 재기는 정확히 뭐가 틀렸는지 알려 줘요. 그래서 97%에서 막혀도 어디를 고칠지 바로 알아요.",
              "The overlay finds where and how much. The text check names exactly what is wrong. So when it gets stuck at 97%, it still knows what to fix.",
            )}
          </p>
        </motion.div>
        <div className="sig-grid">
          <motion.article className="sig" {...item(0)}>
            <header>
              <code>compare.py</code>
              <span>{L("어디가, 얼마나", "Where, and how much")}</span>
            </header>
            <div className="grid9">
              {regions.map(([name, v]) => (
                <div key={name} className={v >= 99 ? "cell" : "cell cell-miss"}>
                  <span className="mono">{name}</span>
                  <b className="mono">{v.toFixed(1)}</b>
                </div>
              ))}
            </div>
            <p className="sig-note">
              {L(
                "예시 포트폴리오 9번째 비교예요. 전체는 99.5%인데 오른쪽 아래 칸이 97.2%라서 아직 안 끝났어요.",
                "Run 9 on the sample portfolio. 99.5% overall, but the bottom-right square is at 97.2%, so it isn't done.",
              )}
            </p>
          </motion.article>
          <motion.article className="sig" {...item(1)}>
            <header>
              <code>verify.ts</code>
              <span>{L("정확히 뭐가", "Exactly what")}</span>
            </header>
            <pre className="term">
              <span className="t-dim">$ npx tsx verify.ts designs/figma-data.json</span>
              <span>
                <i className="x">✕</i> CTA
              </span>
              <span className="t-in">
                x: expected 436.5 / <em>actual 373.0</em>
              </span>
              <span className="t-in">
                color: expected #ffffff / <em>actual #000000</em>
              </span>
            </pre>
            <ul className="props" aria-label={L("글자마다 재는 값", "Measured for each piece of text")}>
              {props.map((p) => (
                <li key={p} className="mono">
                  {p}
                </li>
              ))}
            </ul>
            <p className="sig-note">
              {L("글자끼리 30% 넘게 겹쳐도 틀린 걸로 봐요.", "Two pieces of text overlapping by more than 30% count as wrong too.")}
            </p>
          </motion.article>
        </div>
      </div>
    </Signals>
  );
}

function GatesSection() {
  const L = useL();
  const gates = [
    L("시안 값 파일을 받아 왔어요", "The design values are saved to a file"),
    L("Figma의 어느 부분이 어느 코드인지 표로 적었어요", "There's a table of which Figma part lives in which file"),
    L("전체가 99% 넘게 맞아요", "Over 99% matches overall"),
    L("아홉 칸 모두 99% 넘게 맞아요", "Each of the nine squares is over 99%"),
    L("글자 재기에서 틀린 게 0개예요", "The text check finds nothing wrong"),
    L("틀린 글자, 이미지, 색, 글꼴, 링크가 없어요", "No wrong text, images, colours, fonts or links"),
    L("시안에 동작이 있으면 직접 눌러 봤어요", "Any interactions in the design have been tried"),
    L("마지막 스크린샷과 결과를 남겼어요", "A final screenshot and report are saved"),
  ];
  return (
    <Gates id="gates" aria-labelledby="gates-title">
      <div className="wrap gates-grid">
        <motion.div className="gates-head" {...rise}>
          <p className="kicker">{L("끝나는 기준", "When it stops")}</p>
          <h2 id="gates-title">{L("다 맞아야 끝나요.", "It stops when everything matches.")}</h2>
          <p>
            {L(
              "하나라도 안 맞으면 고치고 다시 찍어요. “이 정도면 됐다”고 혼자 정하지 않아요.",
              "If one check fails, it fixes and shoots again. It never decides “close enough” on its own.",
            )}
          </p>
        </motion.div>
        <ul className="checks">
          {gates.map((g, i) => (
            <motion.li key={g} {...item(i)}>
              <span className="box" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                </svg>
              </span>
              {g}
            </motion.li>
          ))}
        </ul>
        <motion.div className="stop" {...rise}>
          <h3>{L("그래도 안 맞을 때", "When it gets stuck")}</h3>
          <p>
            {L(
              "세 번 연속 점수가 그대로면 시안 값 파일에서 고칠 목록을 새로 뽑아요. 또 세 번 그대로면 숫자를 붙여서 사람에게 넘겨요. 몰래 계속 돌지 않아요.",
              "Three tries with no gain and it rebuilds its fix list from the design file. Three more and it hands over to you, with the numbers. It doesn't quietly keep going.",
            )}
          </p>
        </motion.div>
      </div>
    </Gates>
  );
}

function DetailsSection() {
  const L = useL();
  const items: { title: string; body: string; code: string }[] = [
    {
      title: L("쓰는 스택 그대로 만들어요", "Your stack, your folders"),
      body: L(
        "React, Vue, 그냥 HTML, Next.js, 쓰던 프로젝트 다 돼요. 쓰던 폴더 구조를 무시하고 새 폴더를 만들지 않아요.",
        "React, Vue, plain HTML, Next.js or what you already have. It won't make a new folder that ignores your layout.",
      ),
      code: "React + Tailwind · Vue · vanilla",
    },
    {
      title: L("화면 하나도, 파일 전체도 돼요", "One screen or the whole file"),
      body: L(
        "프레임 하나만 줘도 되고 파일 전체를 줘도 돼요. --node-id를 빼면 모든 프레임을 검사해요.",
        "Give it one frame or the whole file. Leave out --node-id and it checks every frame.",
      ),
      code: "--node-id 184:7833",
    },
    {
      title: L("폰 화면도 따로 봐요", "Phone widths too"),
      body: L(
        "시안과 스크린샷 크기가 다르면 늘려서 맞추지 않고 틀린 걸로 봐요. 폰 폭에서 글자가 겹치는지도 따로 검사할 수 있어요.",
        "If the screenshot and the design differ in size, it fails instead of stretching one to fit. You can also check for overlapping text at phone width.",
      ),
      code: "--viewport-width 390",
    },
  ];
  return (
    <Details aria-label={L("자세히", "Details")}>
      <div className="wrap">
        <ul className="cols">
          {items.map((it, i) => (
            <motion.li key={it.code} {...item(i)}>
              <code>{it.code}</code>
              <h3>{it.title}</h3>
              <p>{it.body}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </Details>
  );
}

function InstallSection() {
  const L = useL();
  const reqs = ["Node.js 20+, pnpm", "Python 3 + Pillow", "Playwright (Chromium)", L("Figma MCP 또는 Figma 토큰", "Figma MCP or a Figma token")];
  return (
    <Install id="install" aria-labelledby="install-title">
      <div className="wrap">
        <motion.div className="sheet" {...rise}>
          <div className="ins-head">
            <p className="kicker">{L("설치", "Install")}</p>
            <h2 id="install-title">{L("명령어 한 줄이면 설치돼요.", "One line to install.")}</h2>
          </div>
          <ol className="ins-steps">
            <li>
              <span className="n mono">01</span>
              <div>
                <p>
                  {L(
                    "터미널에 붙여 넣으면 Claude Code, Codex, pi를 찾아서 각각 넣어 줘요. 다시 실행하면 최신으로 바뀌어요.",
                    "Paste it in a terminal. It finds Claude Code, Codex and pi and adds the skill to each. Run it again to update.",
                  )}
                </p>
                <CopyLine text={INSTALL} label={L("설치 명령어", "Install command")} />
              </div>
            </li>
            <li>
              <span className="n mono">02</span>
              <div>
                <p>
                  {L(
                    "프로젝트 폴더의 .mcp.json에 Figma 토큰을 넣어요. .mcp.example.json을 복사해서 쓰면 돼요.",
                    "Put your Figma token in .mcp.json in your project. Start from .mcp.example.json.",
                  )}
                </p>
              </div>
            </li>
            <li>
              <span className="n mono">03</span>
              <div>
                <p>{L("에이전트에게 Figma 링크와 프로젝트 이름을 보내요.", "Send your agent a Figma link and a project name.")}</p>
                <code className="ex">https://www.figma.com/design/FILE_KEY/Title?node-id=1-46 MyProject</code>
              </div>
            </li>
          </ol>
          <div className="reqs">
            <p>{L("필요한 것", "You need")}</p>
            <ul>
              {reqs.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <p className="reqs-note">
              {L("없는 건 처음 실행할 때 알아서 깔아요. 무료이고 MIT 라이선스예요.", "Anything missing gets installed on the first run. Free and MIT licensed.")}
            </p>
          </div>
          <div className="ins-end">
            <a className="btn btn-ink" href={GITHUB}>
              {L("GitHub에서 보기", "View on GitHub")}
            </a>
          </div>
        </motion.div>
      </div>
    </Install>
  );
}

const Copy = styled.div`
  display: flex;
  align-items: stretch;
  max-width: 100%;
  border-radius: 12px;
  background: var(--term);
  color: var(--term-ink);
  overflow: hidden;

  code {
    flex: 1;
    min-width: 0;
    padding: 14px 16px;
    font: 500 13.5px/1.5 var(--mono);
    white-space: normal;
    overflow-wrap: anywhere;
    word-break: break-all;
  }
  .prompt { color: var(--term-dim); margin-right: 10px; user-select: none; }
  button {
    flex: none;
    margin: 6px;
    padding: 0 14px;
    border: 0;
    border-radius: 8px;
    background: rgb(255 255 255 / 0.1);
    color: var(--term-ink);
    font: 600 13px/1 var(--font);
    cursor: pointer;
  }
  button:hover { background: rgb(255 255 255 / 0.16); }
`;

const Hero = styled.section`
  position: relative;
  padding: clamp(56px, 8vw, 104px) 0 clamp(72px, 9vw, 120px);

  .kicker { font-size: 13px; color: var(--ink-3); letter-spacing: 0.01em; }
  .hero-head {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas: "h h" "s s";
    row-gap: 22px;
  }
  .kicker { grid-area: k; }
  h1 {
    grid-area: h;
    font: 700 clamp(44px, 7.4vw, 104px)/1.04 var(--display);
    letter-spacing: -0.045em;
  }
  &:is([data-lang="ko"] *) h1 { line-height: 1.08; letter-spacing: -0.05em; }
  .h-exact { position: relative; display: inline-block; }
  .h-exact::after {
    content: "";
    position: absolute;
    inset: -0.02em -0.08em 0.02em -0.04em;
    border: 2px solid var(--miss);
    border-radius: 0.12em;
    transform: translate(0.09em, 0.06em);
    pointer-events: none;
  }
  .hero-side { grid-area: s; display: grid; grid-template-columns: minmax(0, 560px) auto; justify-content: space-between; align-items: end; gap: 18px 40px; margin-top: 18px; }
  .hero-side .actions { grid-column: 2; grid-row: 1; justify-content: flex-end; }
  .hero-side .works { grid-column: 2; grid-row: 2; text-align: right; }
  .hero-side .lede { grid-row: 1 / span 2; }
  .lede { display: grid; gap: 10px; font-size: 17.5px; line-height: 1.6; color: var(--ink-2); }
  .lede-what { color: var(--ink); font-weight: 600; }
  .actions { display: flex; gap: 8px; flex-wrap: wrap; }
  .works { font-size: 13.5px; color: var(--ink-3); }
  .hero-stage { margin-top: clamp(48px, 6vw, 76px); }
  .stage-note { margin-top: 14px; font-size: 13px; color: var(--ink-3); }

  @media (max-width: 960px) {
    .hero-side { grid-template-columns: 1fr; }
    .hero-side .actions, .hero-side .works, .hero-side .lede { grid-column: 1; grid-row: auto; justify-content: flex-start; text-align: left; }
  }
`;

const Why = styled.section`
  padding: clamp(80px, 10vw, 140px) 0;
  .why-head { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 56px; align-items: end; }
  h2 { font: 650 clamp(32px, 4vw, 54px)/1.12 var(--display); letter-spacing: -0.04em; }
  .why-head p { font-size: 17px; color: var(--ink-2); max-width: 480px; }

  .tiles { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; margin-top: 52px; }
  .tile { border-radius: var(--r); background: var(--panel); padding: 14px 14px 22px; }
  .tile p { padding: 0 8px; font-size: 16px; font-weight: 600; }
  .tile-art {
    position: relative;
    height: 180px;
    margin-bottom: 18px;
    border-radius: 14px;
    background:
      linear-gradient(var(--grid) 1px, transparent 1px) 0 0 / 16px 16px,
      linear-gradient(90deg, var(--grid) 1px, transparent 1px) 0 0 / 16px 16px,
      var(--sheet);
    display: grid;
    place-items: center;
    overflow: hidden;
  }
  .tag { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); font-size: 18px; color: var(--ink); }

  .art-color { display: flex; gap: 34px; }
  .art-color .sw { width: 64px; height: 64px; border-radius: 16px; }
  .art-color .a { background: #3d64f5; }
  .art-color .b { background: #4a6ef0; box-shadow: 0 0 0 1.5px var(--miss); }

  .art-text { position: relative; width: 200px; height: 96px; }
  .art-text .glyph { position: absolute; left: 34px; top: 2px; font: 700 72px/1 var(--display); letter-spacing: -0.03em; color: var(--ink); }
  .art-text .base { position: absolute; left: 0; width: 170px; height: 0; }
  .art-text .base-a { top: 58px; border-top: 1px dashed var(--ink-3); }
  .art-text .base-b { top: 66px; border-top: 1.5px solid var(--miss); }
  .art-text .brk { position: absolute; left: 176px; top: 58px; width: 6px; height: 8px; border: 1px solid var(--miss); border-left: 0; }
  .art-text .dim { position: absolute; left: 188px; top: 55px; font-size: 12px; color: var(--miss); white-space: nowrap; }

  .art-btn { position: relative; width: 170px; height: 60px; }
  .art-btn .bt { position: absolute; top: 10px; width: 110px; height: 40px; border-radius: 99px; }
  .art-btn .bt-a { left: 44px; background: var(--ink); }
  .art-btn .bt-b { left: 16px; border: 1.5px solid var(--miss); }
  .art-btn .gap { position: absolute; left: 16px; width: 28px; top: 62px; height: 8px; border: 1px solid var(--miss); border-top: 0; }
  .art-btn .dim { position: absolute; left: 6px; top: 76px; font-size: 12px; color: var(--miss); white-space: nowrap; }

  .says { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr); gap: 40px; align-items: center; margin-top: 56px; padding-top: 40px; border-top: 1px solid var(--line); }
  .says-lead { font: 600 clamp(20px, 2vw, 26px)/1.4 var(--display); letter-spacing: -0.02em; }
  .says-out {
    margin: 0;
    display: grid;
    gap: 8px;
    padding: 22px 24px;
    border-radius: 14px;
    background: var(--term);
    color: var(--term-ink);
    font: 500 clamp(13px, 1.4vw, 16px)/1.5 var(--mono);
    white-space: pre-wrap;
  }
  .says-out b { font-weight: 600; color: var(--term-dim); margin-right: 8px; }
  .says-out em { font-style: normal; color: #ff7d9b; }

  @media (max-width: 960px) {
    .why-head, .says { grid-template-columns: 1fr; gap: 18px; }
    .tiles { grid-template-columns: 1fr; }
    .tile-art { height: 150px; }
  }
`;

const Loop = styled.section`
  padding: clamp(80px, 10vw, 140px) 0;
  background: var(--panel);
  .loop-grid { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: 72px; align-items: start; }
  .loop-head { position: sticky; top: 110px; display: grid; gap: 18px; }
  .kicker { font-size: 13px; color: var(--ink-3); }
  h2 { font: 650 clamp(32px, 4vw, 54px)/1.1 var(--display); letter-spacing: -0.04em; }
  .loop-head > p:last-child { font-size: 17px; color: var(--ink-2); max-width: 420px; }

  .steps { position: relative; display: grid; }
  .steps::before { content: ""; position: absolute; left: 17px; top: 18px; bottom: 30px; width: 1px; background: var(--line-2); }
  .steps li { position: relative; display: grid; grid-template-columns: 36px minmax(0, 1fr); gap: 20px; padding: 0 0 34px; }
  .n {
    position: relative;
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border-radius: 10px;
    background: var(--sheet);
    box-shadow: 0 0 0 1px var(--line);
    font-size: 12.5px;
    color: var(--ink-2);
  }
  .file { display: inline-block; margin: 6px 0 10px; padding: 3px 8px; border-radius: 6px; background: var(--sheet); box-shadow: 0 0 0 1px var(--line); font-size: 12.5px; color: var(--ink-2); }
  h3 { font: 650 20px/1.3 var(--display); letter-spacing: -0.02em; margin-bottom: 6px; }
  .steps p { color: var(--ink-2); font-size: 15.5px; }
  .again { padding-bottom: 0 !important; align-items: center; }
  .again .n { background: var(--ink); color: var(--page); box-shadow: none; font-size: 16px; }
  .again p { color: var(--ink) !important; font-weight: 600; }

  @media (max-width: 960px) {
    .loop-grid { grid-template-columns: 1fr; gap: 40px; }
    .loop-head { position: static; }
  }
`;

const Signals = styled.section`
  padding: clamp(80px, 10vw, 140px) 0;
  .sig-head { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 56px; align-items: end; }
  h2 { font: 650 clamp(32px, 4vw, 54px)/1.1 var(--display); letter-spacing: -0.04em; }
  .sig-head p { font-size: 17px; color: var(--ink-2); max-width: 500px; }
  .sig-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; margin-top: 52px; }
  .sig { display: grid; grid-template-rows: auto 1fr auto; gap: 18px; padding: 22px; border-radius: var(--r); background: var(--panel); }
  .sig header { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
  .sig header code { font: 600 15px/1 var(--mono); }
  .sig header span { font-size: 14px; color: var(--ink-2); }

  .grid9 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
  .cell { display: grid; gap: 14px; align-content: space-between; min-height: 84px; padding: 12px; border-radius: 10px; background: var(--ok-soft); }
  .cell span { font-size: 11px; color: var(--ink-2); }
  .cell b { font-size: 22px; font-weight: 600; letter-spacing: -0.03em; color: var(--ok); }
  .cell-miss { background: var(--miss-soft); }
  .cell-miss b { color: var(--miss); }

  .term {
    margin: 0;
    display: grid;
    align-content: start;
    grid-auto-rows: min-content;
    gap: 6px;
    padding: 18px 20px;
    border-radius: 12px;
    background: var(--term);
    color: var(--term-ink);
    font: 500 13.5px/1.55 var(--mono);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
  .t-dim { color: var(--term-dim); margin-bottom: 8px; }
  .t-in { padding-left: 22px; }
  .term .x { font-style: normal; color: #ff7d9b; margin-right: 6px; }
  .term em { font-style: normal; color: #ff7d9b; }
  .props { display: flex; flex-wrap: wrap; gap: 6px; }
  .props li { padding: 5px 9px; border-radius: 7px; background: var(--sheet); box-shadow: 0 0 0 1px var(--line); font-size: 12px; color: var(--ink-2); }
  .sig-note { font-size: 14px; color: var(--ink-2); }

  @media (max-width: 960px) {
    .sig-head, .sig-grid { grid-template-columns: 1fr; gap: 18px; }
    .sig-grid { margin-top: 36px; gap: 12px; }
    .sig { padding: 16px; }
    .cell { min-height: 72px; padding: 10px; }
    .cell b { font-size: 19px; }
    .cell span { font-size: 10px; }
  }
`;

const Gates = styled.section`
  padding: clamp(80px, 10vw, 140px) 0;
  background: var(--inv);
  color: var(--inv-ink);
  --g-line: color-mix(in srgb, var(--inv-ink) 14%, transparent);
  --g-dim: color-mix(in srgb, var(--inv-ink) 62%, var(--inv));

  .gates-grid {
    display: grid;
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    grid-template-areas: "h c" "s c";
    column-gap: 72px;
    row-gap: 40px;
    align-items: start;
  }
  .gates-head { grid-area: h; display: grid; gap: 18px; }
  .kicker { font-size: 13px; color: var(--g-dim); }
  h2 { font: 650 clamp(32px, 4vw, 54px)/1.1 var(--display); letter-spacing: -0.04em; }
  .gates-head > p:last-child { font-size: 17px; color: var(--g-dim); max-width: 420px; }
  .checks { grid-area: c; display: grid; }
  .checks li { display: flex; align-items: center; gap: 16px; padding: 16px 2px; border-bottom: 1px solid var(--g-line); font-size: 16.5px; }
  .checks li:first-child { border-top: 1px solid var(--g-line); }
  .box { flex: none; display: grid; place-items: center; width: 22px; height: 22px; border-radius: 6px; background: var(--ok); }
  .box svg { width: 14px; height: 14px; fill: none; stroke: var(--inv); stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
  .stop { grid-area: s; padding: 22px; border-radius: 16px; background: color-mix(in srgb, var(--inv-ink) 7%, var(--inv)); }
  .stop h3 { font: 650 17px/1.3 var(--display); margin-bottom: 8px; }
  .stop p { font-size: 15px; color: var(--g-dim); }

  @media (max-width: 960px) {
    .gates-grid { grid-template-columns: 1fr; grid-template-areas: "h" "c" "s"; }
    .checks li { font-size: 15.5px; }
  }
`;

const Details = styled.section`
  padding: clamp(72px, 9vw, 120px) 0 0;
  .cols { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 44px; }
  .cols li { display: grid; align-content: start; gap: 10px; padding-top: 22px; border-top: 1px solid var(--line-2); }
  code { justify-self: start; font-size: 12.5px; color: var(--probe); }
  h3 { font: 650 21px/1.3 var(--display); letter-spacing: -0.02em; }
  p { color: var(--ink-2); font-size: 15.5px; }
  @media (max-width: 960px) {
    .cols { grid-template-columns: 1fr; gap: 32px; }
  }
`;

const Install = styled.section`
  padding: clamp(80px, 10vw, 140px) 0 clamp(56px, 7vw, 96px);
  .sheet {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
    grid-template-areas: "h s" "r s" "e s";
    column-gap: 64px;
    row-gap: 32px;
    padding: clamp(28px, 4.5vw, 60px);
    border-radius: calc(var(--r) + 6px);
    background: var(--sheet);
    box-shadow: 0 0 0 1px var(--line);
  }
  .ins-head { grid-area: h; display: grid; gap: 14px; }
  .kicker { font-size: 13px; color: var(--ink-3); }
  h2 { font: 650 clamp(32px, 4vw, 54px)/1.1 var(--display); letter-spacing: -0.04em; }
  .ins-steps { grid-area: s; display: grid; gap: 28px; }
  .ins-steps li { display: grid; grid-template-columns: 36px minmax(0, 1fr); gap: 16px; }
  .ins-steps li > div { display: grid; gap: 12px; min-width: 0; }
  .ins-steps p { font-size: 16px; color: var(--ink-2); padding-top: 6px; }
  .n { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 10px; background: var(--panel); font-size: 12.5px; color: var(--ink-2); }
  .ex { display: block; padding: 12px 14px; border-radius: 10px; background: var(--panel); font-size: 13px; color: var(--ink); overflow-wrap: anywhere; }
  .reqs { grid-area: r; display: grid; gap: 10px; align-content: start; }
  .reqs > p:first-child { font-size: 13px; font-weight: 600; color: var(--ink-3); }
  .reqs ul { display: grid; gap: 6px; }
  .reqs li { font-size: 15px; }
  .reqs-note { font-size: 14px; color: var(--ink-2); margin-top: 4px; }
  .ins-end { grid-area: e; align-self: end; }

  @media (max-width: 960px) {
    .sheet { grid-template-columns: 1fr; grid-template-areas: "h" "s" "r" "e"; }
  }
`;
