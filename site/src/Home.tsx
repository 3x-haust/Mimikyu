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
          <motion.p className="kicker mono" {...enter(0)}>
            Figma → code → screenshot → diff → fix
          </motion.p>
          <motion.h1 id="hero-title" {...enter(1)}>
            {L("비슷하게 말고,", "Not close.")}
            <br />
            <span className="h-exact">{L("똑같이.", "Exact.")}</span>
          </motion.h1>
          <motion.div className="hero-side" {...enter(2)}>
            <p className="lede">
              {L(
                "Mimikyu는 Figma 디자인을 웹 코드로 옮기는 에이전트 스킬이에요. 눈으로 비교하지 않아요. 스크린샷을 찍어 픽셀과 좌표를 재고, 99%를 넘을 때까지 고쳐요.",
                "Mimikyu is an agent skill that turns a Figma design into web code. It never compares by eye. It screenshots the page, measures pixels and positions, and keeps fixing until the match is over 99%.",
              )}
            </p>
            <div className="actions">
              <Link className="btn btn-ink" href="/mimikyu#install">
                {L("설치하기", "Install")}
              </Link>
              <a className="btn" href={GITHUB}>
                GitHub
              </a>
            </div>
            <p className="works mono">Claude Code · Codex · pi</p>
          </motion.div>
        </div>
        <motion.div className="hero-stage" {...enter(3)}>
          <Stage />
          <p className="stage-note">
            {L(
              "숫자는 저장소의 예시 포트폴리오(example/portfolio)를 돌렸을 때 기록된 전체 일치율이에요.",
              "The numbers are the overall match recorded when the loop ran on the sample portfolio in the repo (example/portfolio).",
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
      title: L("색이 살짝 달라요", "The colour is slightly off"),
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
      title: L("글자가 2px 어긋나요", "The text sits 2px off"),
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
          <h2 id="why-title">{L("눈으로 보면 다 비슷해 보여요.", "By eye, everything looks close.")}</h2>
          <p>
            {L(
              "AI가 만든 화면은 늘 거의 맞아요. 문제는 그 거의예요. 다르다는 걸 눈으로 판단하면, 고치는 것도 추측이 돼요.",
              "AI-built screens are always almost right. The trouble is the almost. When you judge the difference by eye, the fix is a guess too.",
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
            {L("Mimikyu는 “달라 보여요”라고 하지 않아요. 이렇게 말해요.", "Mimikyu never says “it looks different”. It says this:")}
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
      L("디자인을 한 번만 뽑아요", "Pull the design once"),
      L("Figma MCP나 API로 한 번 뽑아 두고 끝까지 써요. 코드도, 검사도 이 파일을 기준으로 해요.", "Extracted once through Figma MCP or the API, then reused. The code and the checks both read this file."),
    ],
    [
      "src/",
      L("원하는 스택으로 만들어요", "Build in your stack"),
      L("React, Vue, 그냥 HTML, 쓰던 프로젝트 무엇이든요. 말하지 않으면 먼저 물어봐요.", "React, Vue, plain HTML or your existing project. If you don't say, it asks first."),
    ],
    [
      "screenshots/v1.png",
      L("전체 페이지를 찍어요", "Capture the full page"),
      L("움직임을 끄고, 스크롤로 나타나는 부분과 이미지를 다 띄운 뒤에 찍어요.", "Motion off, scroll-in reveals triggered and images decoded before the shot."),
    ],
    [
      "compare.py",
      L("픽셀을 겹쳐 봐요", "Compare the pixels"),
      L("디자인 PNG와 겹쳐 전체 %, 아홉 구역 %, 히트맵을 내요.", "Against the design PNG: overall %, nine region %, and a heatmap."),
    ],
    [
      "verify.ts",
      L("글자마다 값을 재요", "Measure every text node"),
      L("위치, 색, 크기, 굵기, 줄 간격, 자간을 figma-data.json과 하나씩 맞춰 봐요.", "Position, colour, size, weight, line height and letter spacing, each against figma-data.json."),
    ],
    [
      "fix",
      L("큰 것부터 고쳐요", "Fix the big things first"),
      L("구조 → 위치와 크기 → 글자와 색 → 테두리와 그림자 → 1px. 값은 측정 결과에서 그대로 가져와요.", "Structure → position and size → type and colour → borders and shadows → 1px. Values come straight from the measurements."),
    ],
  ];
  return (
    <Loop id="loop" aria-labelledby="loop-title">
      <div className="wrap loop-grid">
        <motion.div className="loop-head" {...rise}>
          <p className="kicker mono">{L("동작 방식", "How it works")}</p>
          <h2 id="loop-title">{L("재고, 고치고, 다시 재요.", "Measure, fix, measure again.")}</h2>
          <p>
            {L(
              "Figma 링크와 프로젝트 이름만 주면 스킬이 이 순서를 끝까지 돌려요. 사람이 “여기 좀 달라”고 말할 필요가 없어요.",
              "Hand it a Figma link and a project name, and the skill runs this order to the end. Nobody has to say “this bit looks off”.",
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
            <p>{L("03번으로 돌아가 다시 찍어요. 완료 조건을 다 넘을 때까지요.", "Back to 03 and capture again, until every gate passes.")}</p>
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
          <h2 id="signals-title">{L("숫자 두 개로 판단해요.", "Two numbers decide.")}</h2>
          <p>
            {L(
              "픽셀 비교는 어디가 얼마나 다른지 찾고, 구조 검증은 정확히 무엇이 틀렸는지 알려 줘요. 95~97%에서 멈출 때 히트맵만 보고 짐작하지 않아도 돼요.",
              "The pixel diff finds where and how much. The structural check names exactly what is wrong. When the loop stalls at 95–97%, nobody has to guess from a heatmap.",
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
                "예시 포트폴리오의 9번째 비교예요. 전체는 99.5%지만 오른쪽 아래가 97.2%라서 아직 끝난 게 아니에요.",
                "Run 9 on the sample portfolio. Overall is 99.5%, but the bottom right is 97.2%, so it is not done yet.",
              )}
            </p>
          </motion.article>
          <motion.article className="sig" {...item(1)}>
            <header>
              <code>verify.ts</code>
              <span>{L("정확히 무엇이", "Exactly what")}</span>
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
            <ul className="props" aria-label={L("글자마다 재는 값", "Measured per text node")}>
              {props.map((p) => (
                <li key={p} className="mono">
                  {p}
                </li>
              ))}
            </ul>
            <p className="sig-note">
              {L("글자 상자 두 개가 30% 넘게 겹쳐도 바로 실패로 봐요.", "Two text boxes overlapping by more than 30% fail the check too.")}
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
    L("figma-data.json을 뽑았고 바뀌지 않아요", "figma-data.json extracted and stable"),
    L("Figma 노드 → 컴포넌트 → 파일 → 선택자 대응표를 적었어요", "Implementation map written (Figma node → component → file → selector)"),
    L("전체 일치율 99% 이상", "overall_match ≥ 99%"),
    L("아홉 구역 모두 99% 이상", "Every one of the nine regions ≥ 99%"),
    L("verify.ts 불일치 0개", "verify.ts mismatches = 0"),
    L("틀린 글자, 이미지, 색, 글꼴, 이동 0개", "Critical mismatches = 0 (wrong text, asset, colour, font, navigation)"),
    L("디자인에 있는 상호작용을 확인했어요", "Interactions checked, if the design defines them"),
    L("마지막 스크린샷과 보고서를 남겼어요", "Final screenshot and report produced"),
  ];
  return (
    <Gates id="gates" aria-labelledby="gates-title">
      <div className="wrap gates-grid">
        <motion.div className="gates-head" {...rise}>
          <p className="kicker mono">{L("완료 조건", "Completion gates")}</p>
          <h2 id="gates-title">{L("다 넘어야 끝나요.", "Done means every gate.")}</h2>
          <p>
            {L(
              "하나라도 못 넘으면 에이전트는 멈추지 않고 고친 뒤 다시 돌려요. “이 정도면 됐다”를 스스로 정하지 않아요.",
              "If any gate fails, the agent does not stop. It fixes and runs again. It never decides “good enough” on its own.",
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
          <h3>{L("그래도 안 될 때", "When it stalls")}</h3>
          <p>
            {L(
              "세 번 연속 점수가 그대로면 figma-data.json에서 고칠 목록을 처음부터 다시 뽑아요. 또 세 번 그대로면 숫자를 붙여 사람에게 넘겨요. 몰래 끝없이 돌지 않아요.",
              "Three runs with no gain: it rebuilds the fix list from figma-data.json. Three more: it hands over with the numbers. No silent endless looping.",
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
      title: L("스택은 내가 정해요", "Your stack, your folders"),
      body: L(
        "React와 Tailwind, Vue, 그냥 HTML, Next.js, 쓰던 프로젝트. 말한 대로 만들고, 기존 폴더 구조를 무시하고 새 폴더를 만들지 않아요.",
        "React and Tailwind, Vue, plain HTML, Next.js or the project you already have. It builds what you ask, and never makes a new folder against your layout.",
      ),
      code: "React + Tailwind · Vue · vanilla",
    },
    {
      title: L("화면 하나도, 페이지 전체도", "One screen or the whole page"),
      body: L(
        "프레임 하나를 줘도, 문서 전체를 줘도 같아요. --node-id를 빼면 파일의 모든 프레임을 검사해요.",
        "Give it one frame or the whole document. Leave out --node-id and the check walks every frame in the file.",
      ),
      code: "--node-id 184:7833",
    },
    {
      title: L("크기가 같아서 숨는 문제", "The same-size trap"),
      body: L(
        "디자인과 화면 크기가 다르면 늘려 맞추지 않고 비교를 실패시켜요. 렌더 폭이 다르면 경고하고, 폰 폭에서 따로 겹침을 검사할 수 있어요.",
        "If the design and the capture differ in size, the compare fails instead of resizing. A different render width prints a warning, and you can check overlap again at phone width.",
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
            <p className="kicker mono">{L("설치", "Install")}</p>
            <h2 id="install-title">{L("명령어 하나면 돼요.", "One command.")}</h2>
          </div>
          <ol className="ins-steps">
            <li>
              <span className="n mono">01</span>
              <div>
                <p>
                  {L(
                    "Claude Code, Codex, pi를 찾아 각각 스킬을 넣고, 스크립트는 ~/.mimikyu/scripts/에 둬요. 다시 실행하면 업데이트돼요.",
                    "It finds Claude Code, Codex and pi, installs the skill into each, and puts the scripts in ~/.mimikyu/scripts/. Run it again to update.",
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
                    "프로젝트 루트의 .mcp.json에 Figma 토큰을 넣어요. .mcp.example.json을 복사해서 쓰면 돼요.",
                    "Put your Figma token in .mcp.json at the project root. Copy .mcp.example.json to start.",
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
            <p>{L("필요한 것", "Needs")}</p>
            <ul>
              {reqs.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <p className="reqs-note">
              {L("없는 건 스킬이 처음 돌 때 설치해요. MIT 라이선스예요.", "The skill installs what is missing on its first run. MIT licensed.")}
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
  isolation: isolate;
  &::before {
    content: "";
    position: absolute;
    inset: 0 0 30% 0;
    z-index: -1;
    background:
      linear-gradient(var(--grid) 1px, transparent 1px) 0 0 / 32px 32px,
      linear-gradient(90deg, var(--grid) 1px, transparent 1px) 0 0 / 32px 32px;
    -webkit-mask-image: linear-gradient(180deg, #000 40%, transparent);
    mask-image: linear-gradient(180deg, #000 40%, transparent);
  }

  .kicker { font-size: 13px; color: var(--ink-3); letter-spacing: 0.01em; }
  .hero-head {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas: "k k" "h h" "s s";
    row-gap: 22px;
  }
  .kicker { grid-area: k; }
  h1 {
    grid-area: h;
    font: 700 clamp(56px, 8.4vw, 120px)/1 var(--display);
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
  .lede { font-size: 17.5px; line-height: 1.6; color: var(--ink-2); max-width: 470px; }
  .actions { display: flex; gap: 8px; flex-wrap: wrap; }
  .works { font-size: 12.5px; color: var(--ink-3); }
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
