import { motion } from "motion/react";
import { useState, type ReactNode } from "react";
import styled from "styled-components";

import { Link, motionPresets } from "@axolotl/kit";

import { Compare } from "./Compare";
import { MimikyuLayout } from "./Layout";
import { GITHUB, INSTALL, useL } from "./marks";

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

function Spec({ id, n, label, title, lead, children }: { id?: string; n: string; label: string; title: ReactNode; lead?: ReactNode; children: ReactNode }) {
  return (
    <Sec id={id} aria-labelledby={`${id ?? n}-title`}>
      <div className="wrap">
        <div className="rule" aria-hidden="true">
          <span>
            {n} · {label}
          </span>
        </div>
        <motion.div className="sec-head" {...rise}>
          <span className="sec-n" aria-hidden="true">
            {n}
          </span>
          <div className="sec-copy">
            <h2 id={`${id ?? n}-title`}>{title}</h2>
            {lead && <p className="sec-lead">{lead}</p>}
          </div>
        </motion.div>
        {children}
      </div>
    </Sec>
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
        <motion.div className="meta" {...enter(0)}>
          <span>MIMIKYU v0.2.0</span>
          <span>MIT</span>
          <span className="meta-end">Claude Code · Codex · pi</span>
        </motion.div>
        <motion.h1 id="hero-title" {...enter(1)}>
          {L("AI가 시안을 ", "Stop your AI from ")}
          <span className="px">
            {L("멋대로", "redesigning")}
            <i aria-hidden="true" />
          </span>
          {L(" 바꾸는 거,", " the Figma.")}
          {L(
            <>
              <br />
              이제 안 봐도 돼요.
            </>,
            null,
          )}
        </motion.h1>
        <motion.div className="intro" {...enter(2)}>
          <p className="what">{L("Mimikyu는 Figma 시안을 새로 디자인하지 않고 그대로 웹 코드로 옮기는 에이전트 스킬이에요.", "Mimikyu is an agent skill that builds your Figma design as it is, instead of redesigning it.")}</p>
          <p className="moment">
            {L(
              "다 만들면 화면을 찍어서 시안 위에 겹쳐 봐요. 어긋난 곳은 몇 px인지 숫자로 나오고, 99% 넘게 맞을 때까지 알아서 고쳐요.",
              "When the page is built, it takes a screenshot and lays it over the design. Anything off comes back as a number, and it keeps fixing until more than 99% matches.",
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
        </motion.div>
        <motion.div className="stage" {...enter(3)}>
          <Compare />
          <p className="note">
            {L(
              "왼쪽은 시안, 오른쪽은 만든 화면과 시안의 차이예요. 숫자는 저장소에 있는 예시 포트폴리오를 실제로 돌린 기록이에요(example/portfolio).",
              "Left is the design, right is the difference between it and your page. The numbers come from a real run on the sample portfolio in the repo (example/portfolio).",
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
      title: L("색이 바뀌어 있어요", "The colour has changed"),
      art: (
        <div className="art-color">
          <span className="sw a" />
          <span className="sw b" />
          <span className="dim mono">#3a3a3d / #46464a</span>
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
      title: L("버튼이 16px 옮겨 가 있어요", "The button has moved 16px"),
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
    <Spec
      n="01"
      label={L("문제", "The problem")}
      title={L("똑같이 만들라고 해도 바꿔요.", "Ask for an exact copy and it still changes things.")}
      lead={L(
        "“이거랑 똑같이 만들어” 해도 AI는 글꼴을 바꾸고, 간격을 바꾸고, 시안에 없는 디자인까지 알아서 만들어요. 캡처를 주고 비교해 보라고 해도 다른 곳을 못 찾아서, 결국 사람이 눈으로 찾게 돼요.",
        "Say “make it exactly like this” and the AI still swaps the font, changes the spacing and invents parts that aren't in the design. Hand it a screenshot to compare and it still can't see the difference, so you end up hunting by eye.",
      )}
    >
      <Why>
        <ul className="cells">
          {tiles.map((t, i) => (
            <motion.li key={t.key} {...item(i)}>
              <div className="cell-art" aria-hidden="true">
                {t.art}
              </div>
              <p>
                <span className="mono k">{String.fromCharCode(97 + i)}.</span> {t.title}
              </p>
            </motion.li>
          ))}
        </ul>
        <motion.div className="says" {...rise}>
          <p>{L("Mimikyu는 틀린 곳을 이렇게 숫자로 잡아내요.", "Mimikyu catches it, with numbers:")}</p>
          <pre>
            <span>
              <b>CTA x</b> expected 436.5 / <em>actual 373.0</em>
            </span>
            <span>
              <b>color</b> expected #ffffff / <em>actual #000000</em>
            </span>
          </pre>
        </motion.div>
      </Why>
    </Spec>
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
      L(
        "자리와 크기를 먼저 고치고, 글자와 색, 테두리와 그림자 순서로 고친 다음 마지막에 1px을 맞춰요. 고칠 값은 잰 숫자에서 그대로 가져와요.",
        "Layout and size first, then type and colour, then borders and shadows, then the last pixel. New values come straight from the measurements.",
      ),
    ],
  ];
  return (
    <Spec
      id="loop"
      n="02"
      label={L("하는 일", "What it does")}
      title={L("찍고, 재고, 고치고, 다시 찍어요.", "Shoot, measure, fix, shoot again.")}
      lead={L("에이전트에게 Figma 링크와 프로젝트 이름만 보내면 돼요. 그다음은 알아서 이 순서로 해요.", "Send your agent a Figma link and a project name. It does the rest, in this order.")}
    >
      <Steps>
        {steps.map(([file, title, body], i) => (
          <motion.li key={file} {...item(i)}>
            <span className="no">{String(i + 1).padStart(2, "0")}</span>
            <code className="file">{file}</code>
            <div className="what">
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          </motion.li>
        ))}
        <motion.li className="again" {...item(steps.length)}>
          <span className="no">↺</span>
          <code className="file">03</code>
          <div className="what">
            <p>{L("다시 03번부터 찍어요. 아래 기준을 다 넘을 때까지요.", "Then it shoots again from 03, until every check below passes.")}</p>
          </div>
        </motion.li>
      </Steps>
    </Spec>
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
    <Spec
      n="03"
      label={L("숫자", "Numbers")}
      title={L("다른 곳은 숫자로 나와요.", "Every difference comes back as a number.")}
      lead={L(
        "겹쳐 보기는 어디가 얼마나 다른지 찾아요. 글자 재기는 정확히 뭐가 틀렸는지 알려 줘요. 그래서 97%에서 막혀도 어디를 고칠지 바로 알아요.",
        "The overlay finds where and how much. The text check names exactly what is wrong. So when it gets stuck at 97%, it still knows what to fix.",
      )}
    >
      <Signals>
        <motion.figure {...item(0)}>
          <figcaption>
            <code>compare.py</code>
            <span>{L("어디가, 얼마나", "Where, and how much")}</span>
          </figcaption>
          <div className="grid9">
            {regions.map(([name, v]) => (
              <div key={name} className={v >= 99 ? "cell" : "cell miss"}>
                <span>{name}</span>
                <b>{v.toFixed(1)}</b>
              </div>
            ))}
          </div>
          <p className="fig-note">
            {L(
              "예시 포트폴리오 9번째 비교예요. 전체는 99.5%인데 오른쪽 아래 칸이 97.2%라서 아직 안 끝났어요.",
              "Run 9 on the sample portfolio. 99.5% overall, but the bottom-right square is at 97.2%, so it isn't done.",
            )}
          </p>
        </motion.figure>
        <motion.figure {...item(1)}>
          <figcaption>
            <code>verify.ts</code>
            <span>{L("정확히 뭐가", "Exactly what")}</span>
          </figcaption>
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
              <li key={p}>{p}</li>
            ))}
          </ul>
          <p className="fig-note">{L("글자끼리 30% 넘게 겹쳐도 틀린 걸로 봐요.", "Two pieces of text overlapping by more than 30% count as wrong too.")}</p>
        </motion.figure>
      </Signals>
    </Spec>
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
    <Spec
      id="gates"
      n="04"
      label={L("끝나는 기준", "When it stops")}
      title={L("다 맞아야 끝나요.", "It stops when everything matches.")}
      lead={L("하나라도 안 맞으면 고치고 다시 찍어요. 틀린 곳은 Mimikyu가 먼저 잡아내니까, AI한테 화낼 일이 없어요.", "If one check fails, it fixes and shoots again. It catches the mistakes first, so you don't end up arguing with your AI.")}
    >
      <Gates>
        <ul className="checks">
          {gates.map((g, i) => (
            <motion.li key={g} {...item(i)}>
              <span className="box" aria-hidden="true">
                [✓]
              </span>
              <span>{g}</span>
            </motion.li>
          ))}
        </ul>
        <motion.aside className="stop" {...rise}>
          <h3>{L("그래도 안 맞을 때", "When it gets stuck")}</h3>
          <p>
            {L(
              "세 번 연속 점수가 그대로면 시안 값 파일에서 고칠 목록을 새로 뽑아요. 또 세 번 그대로면 숫자를 붙여서 사람에게 넘겨요. 몰래 계속 돌지 않아요.",
              "Three tries with no gain and it rebuilds its fix list from the design file. Three more and it hands over to you, with the numbers. It doesn't quietly keep going.",
            )}
          </p>
        </motion.aside>
      </Gates>
    </Spec>
  );
}

function DetailsSection() {
  const L = useL();
  const items: { title: string; body: ReactNode; code: string }[] = [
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
        <>
          프레임 하나만 줘도 되고 파일 전체를 줘도 돼요. <span className="nw">--node-id</span>를 빼면 모든 프레임을 검사해요.
        </>,
        <>
          Give it one frame or the whole file. Leave out <span className="nw">--node-id</span> and it checks every frame.
        </>,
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
    {
      title: L("다른 에이전트가 고칠 곳을 짚어 줄 수도 있어요", "Another agent can point out fixes"),
      body: L(
        "원하면 읽기만 하는 검토 에이전트를 붙여요. 잰 숫자를 보고 고칠 곳을 다섯 개까지 짚어 주고, 코드는 건드리지 않아요. 끝났는지는 여전히 겹쳐 보기와 글자 재기가 정해요.",
        "Optionally, add a reviewer agent that only reads. It looks at the measurements and names up to five fixes with numbers, and never edits code. The overlay and the text check still decide when it's done.",
      ),
      code: "visual-map.json",
    },
  ];
  return (
    <Spec n="05" label={L("그 밖에", "Also")} title={L("쓰던 대로 쓰면 돼요.", "It fits how you already work.")}>
      <Details>
        {items.map((it, i) => (
          <motion.li key={it.code} {...item(i)}>
            <code>{it.code}</code>
            <h3>{it.title}</h3>
            <p>{it.body}</p>
          </motion.li>
        ))}
      </Details>
    </Spec>
  );
}

function InstallSection() {
  const L = useL();
  const reqs = ["Node.js 20+, pnpm", "Python 3 + Pillow", "Playwright (Chromium)", L("Figma MCP 또는 Figma 토큰", "Figma MCP or a Figma token")];
  return (
    <Spec id="install" n="06" label={L("설치", "Install")} title={L("명령어 한 줄이면 설치돼요.", "One line to install.")}>
      <Install>
        <ol className="ins">
          <li>
            <span className="no">01</span>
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
            <span className="no">02</span>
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
            <span className="no">03</span>
            <div>
              <p>{L("에이전트에게 Figma 링크와 프로젝트 이름을 보내요.", "Send your agent a Figma link and a project name.")}</p>
              <code className="ex">https://www.figma.com/design/FILE_KEY/Title?node-id=1-46 MyProject</code>
            </div>
          </li>
        </ol>
        <aside className="reqs">
          <p className="reqs-h">{L("필요한 것", "You need")}</p>
          <ul>
            {reqs.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <p className="reqs-note">{L("없는 건 처음 실행할 때 알아서 깔아요. 무료이고 MIT 라이선스예요.", "Anything missing gets installed on the first run. Free and MIT licensed.")}</p>
          <a className="btn" href={GITHUB}>
            {L("GitHub에서 보기", "View on GitHub")}
          </a>
        </aside>
      </Install>
    </Spec>
  );
}

const Hero = styled.section`
  padding: clamp(36px, 5vw, 64px) 0 clamp(64px, 8vw, 110px);

  .meta {
    display: flex;
    gap: 18px;
    padding-bottom: 12px;
    border-bottom: 1px solid var(--line-2);
    font-size: 12px;
    color: var(--ink-3);
  }
  .meta-end { margin-left: auto; }
  h1 {
    margin-top: clamp(36px, 5vw, 64px);
    font: 700 clamp(30px, 5.2vw, 72px)/1.14 var(--mono);
    letter-spacing: -0.045em;
  }
  &:is([data-lang="en"] *) h1 { max-width: 13em; }
  .px { position: relative; display: inline-block; color: var(--miss); }
  .px i {
    position: absolute;
    left: 0.04em;
    right: 0.04em;
    bottom: -0.02em;
    height: 0.14em;
    border: 2px solid var(--miss);
    border-top: 0;
  }
  .intro {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto;
    gap: 14px 40px;
    align-items: start;
    margin-top: clamp(28px, 3.5vw, 44px);
  }
  .what { font-weight: 600; font-size: 15px; }
  .moment { color: var(--ink-2); font-size: 14.5px; }
  .actions { display: flex; gap: 8px; }
  .stage { margin-top: clamp(40px, 5vw, 64px); }
  .note { margin-top: 12px; font-size: 12px; color: var(--ink-3); max-width: 760px; }

  @media (max-width: 960px) {
    .intro { grid-template-columns: 1fr; }
  }
  @media (max-width: 640px) {
    .meta span:nth-child(2) { display: none; }
  }
`;

const Sec = styled.section`
  padding: clamp(64px, 8vw, 112px) 0 0;

  .rule {
    position: relative;
    display: flex;
    justify-content: center;
    height: 14px;
    border-left: 1px solid var(--line-2);
    border-right: 1px solid var(--line-2);
    font: 500 11px/14px var(--mono);
    color: var(--ink-3);
  }
  .rule::before {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    top: 50%;
    border-top: 1px solid var(--line-2);
  }
  .rule span { position: relative; padding: 0 10px; background: var(--page); }

  .sec-head {
    display: grid;
    grid-template-columns: 200px minmax(0, 1fr);
    gap: 24px;
    margin: 36px 0 40px;
  }
  .sec-n { font: 700 clamp(40px, 5vw, 64px)/0.9 var(--mono); letter-spacing: -0.06em; color: var(--line-2); }
  .sec-copy { display: grid; gap: 14px; max-width: 760px; }
  h2 { font: 700 clamp(24px, 3vw, 38px)/1.25 var(--mono); letter-spacing: -0.04em; }
  .sec-lead { color: var(--ink-2); font-size: 14.5px; }

  @media (max-width: 960px) {
    .sec-head { grid-template-columns: 1fr; gap: 10px; margin: 28px 0 28px; }
    .sec-n { font-size: 32px; }
  }
`;

const Why = styled.div`
  .cells { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border-top: 1px solid var(--line-2); border-left: 1px solid var(--line-2); }
  .cells li { border-right: 1px solid var(--line-2); border-bottom: 1px solid var(--line-2); }
  .cells p { padding: 14px 16px; font-size: 14px; font-weight: 600; border-top: 1px solid var(--line); }
  .k { color: var(--ink-3); font-weight: 500; margin-right: 4px; }
  .cell-art { position: relative; height: 190px; display: grid; place-items: center; overflow: hidden; }

  .art-color { position: relative; display: flex; gap: 28px; padding-bottom: 22px; }
  .art-color .sw { width: 64px; height: 64px; }
  .art-color .a { background: #3a3a3d; }
  .art-color .b { background: #46464a; outline: 1.5px solid var(--miss); outline-offset: 3px; }
  .art-color .dim { position: absolute; left: 0; right: 0; bottom: 0; text-align: center; font-size: 11px; color: var(--ink-3); white-space: nowrap; }

  .art-text { position: relative; width: 200px; height: 96px; }
  .art-text .glyph { position: absolute; left: 34px; top: 2px; font: 700 72px/1 var(--mono); letter-spacing: -0.04em; color: var(--ink); }
  .art-text .base { position: absolute; left: 0; width: 170px; height: 0; }
  .art-text .base-a { top: 58px; border-top: 1px dashed var(--ink-3); }
  .art-text .base-b { top: 66px; border-top: 1.5px solid var(--miss); }
  .art-text .brk { position: absolute; left: 176px; top: 58px; width: 6px; height: 8px; border: 1px solid var(--miss); border-left: 0; }
  .art-text .dim { position: absolute; left: 188px; top: 55px; font-size: 12px; color: var(--miss); white-space: nowrap; }

  .art-btn { position: relative; width: 170px; height: 60px; }
  .art-btn .bt { position: absolute; top: 10px; width: 110px; height: 40px; }
  .art-btn .bt-a { left: 44px; background: var(--ink); }
  .art-btn .bt-b { left: 16px; border: 1.5px solid var(--miss); }
  .art-btn .gap { position: absolute; left: 16px; width: 28px; top: 62px; height: 8px; border: 1px solid var(--miss); border-top: 0; }
  .art-btn .dim { position: absolute; left: 6px; top: 76px; font-size: 12px; color: var(--miss); white-space: nowrap; }

  .says { display: grid; grid-template-columns: 200px minmax(0, 1fr); gap: 24px; margin-top: 40px; align-items: center; }
  .says p { font-size: 14px; color: var(--ink-2); }
  .says pre { margin: 0; display: grid; gap: 6px; padding: 18px 20px; background: var(--term); color: var(--term-ink); font: 500 clamp(12.5px, 1.3vw, 15px)/1.5 var(--mono); white-space: pre-wrap; overflow-wrap: anywhere; }
  .says b { font-weight: 600; color: var(--term-dim); margin-right: 8px; }
  .says em { font-style: normal; color: #ff7aa0; }

  @media (max-width: 960px) {
    .cells { grid-template-columns: 1fr; }
    .cell-art { height: 150px; }
    .says { grid-template-columns: 1fr; gap: 12px; }
  }
`;

const Steps = styled.ol`
  border-top: 1px solid var(--line-2);
  li {
    display: grid;
    grid-template-columns: 200px 220px minmax(0, 1fr);
    gap: 24px;
    padding: 20px 0;
    border-bottom: 1px solid var(--line);
    align-items: baseline;
  }
  .no { font-size: 13px; color: var(--ink-3); }
  .file { font-size: 13px; color: var(--ink); }
  h3 { font-size: 16px; margin-bottom: 4px; letter-spacing: -0.02em; }
  .what p { color: var(--ink-2); font-size: 14px; }
  .again .no { color: var(--miss); }
  .again .what p { color: var(--ink); font-weight: 600; }

  @media (max-width: 960px) {
    li { grid-template-columns: 36px minmax(0, 1fr); gap: 6px 12px; }
    .file { grid-column: 2; }
    .what { grid-column: 2; }
  }
`;

const Signals = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border-top: 1px solid var(--line-2);
  border-left: 1px solid var(--line-2);

  figure { margin: 0; display: grid; grid-template-rows: auto 1fr auto; gap: 16px; padding: 18px; border-right: 1px solid var(--line-2); border-bottom: 1px solid var(--line-2); }
  figcaption { display: flex; justify-content: space-between; gap: 12px; font-size: 13px; }
  figcaption code { font-weight: 700; }
  figcaption span { color: var(--ink-3); }
  .grid9 { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--line); border-left: 1px solid var(--line); }
  .cell { display: grid; gap: 12px; align-content: space-between; min-height: 80px; padding: 10px; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); }
  .cell span { font-size: 10.5px; color: var(--ink-3); }
  .cell b { font-size: 21px; font-weight: 600; letter-spacing: -0.03em; color: var(--ok); }
  .cell.miss { background: var(--miss-soft); }
  .cell.miss b { color: var(--miss); }
  .term { margin: 0; display: grid; align-content: start; gap: 6px; padding: 16px 18px; background: var(--term); color: var(--term-ink); font: 500 13px/1.55 var(--mono); white-space: pre-wrap; overflow-wrap: anywhere; }
  .t-dim { color: var(--term-dim); margin-bottom: 8px; }
  .t-in { padding-left: 22px; }
  .term .x { font-style: normal; color: #ff7aa0; margin-right: 6px; }
  .term em { font-style: normal; color: #ff7aa0; }
  .props { display: flex; flex-wrap: wrap; gap: 0; border-left: 1px solid var(--line); }
  .props li { padding: 4px 8px; border: 1px solid var(--line); border-left: 0; font-size: 11.5px; color: var(--ink-2); }
  .fig-note { font-size: 13px; color: var(--ink-2); }

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    figure { padding: 14px; }
    .cell { min-height: 66px; padding: 8px; }
    .cell b { font-size: 17px; }
    .cell span { font-size: 9.5px; }
  }
`;

const Gates = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  gap: 40px;
  align-items: start;
  .checks { border-top: 1px solid var(--line-2); }
  .checks li { display: flex; gap: 14px; padding: 13px 0; border-bottom: 1px solid var(--line); font-size: 14.5px; }
  .box { color: var(--ok); font-weight: 700; flex: none; }
  .stop { padding: 18px; border: 1px dashed var(--miss); }
  .stop h3 { font-size: 15px; margin-bottom: 8px; color: var(--miss); }
  .stop p { font-size: 13.5px; color: var(--ink-2); }
  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

const Details = styled.ul`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid var(--line-2);
  li { display: grid; align-content: start; gap: 10px; padding: 20px 20px 4px 0; }
  li + li { padding-left: 20px; border-left: 1px solid var(--line); }
  code { font-size: 12px; color: var(--miss); }
  h3 { font-size: 16px; letter-spacing: -0.02em; }
  p { color: var(--ink-2); font-size: 14px; }
  .nw { white-space: nowrap; }
  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    li + li { padding-left: 0; border-left: 0; border-top: 1px solid var(--line); }
  }
`;

const Install = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 300px;
  gap: 40px;
  padding-bottom: clamp(48px, 6vw, 88px);
  .ins { border-top: 1px solid var(--line-2); }
  .ins li { display: grid; grid-template-columns: 200px minmax(0, 1fr); gap: 24px; padding: 20px 0; border-bottom: 1px solid var(--line); }
  .ins li > div { display: grid; gap: 12px; min-width: 0; }
  .no { font-size: 13px; color: var(--ink-3); }
  .ins p { font-size: 14.5px; }
  .ex { display: block; padding: 10px 12px; border: 1px solid var(--line-2); font-size: 12.5px; overflow-wrap: anywhere; }
  .reqs { display: grid; gap: 12px; align-content: start; padding: 18px; border: 1px solid var(--line-2); }
  .reqs-h { font-size: 12px; color: var(--ink-3); }
  .reqs ul { display: grid; gap: 4px; font-size: 14px; }
  .reqs-note { font-size: 13px; color: var(--ink-2); }
  .reqs .btn { justify-self: start; margin-top: 4px; }
  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    .ins li { grid-template-columns: 36px minmax(0, 1fr); gap: 12px; }
  }
`;

const Copy = styled.div`
  display: flex;
  align-items: stretch;
  background: var(--term);
  color: var(--term-ink);
  code { flex: 1; min-width: 0; padding: 12px 14px; font: 500 13px/1.5 var(--mono); white-space: normal; word-break: break-all; }
  .prompt { color: var(--term-dim); margin-right: 10px; user-select: none; }
  button { flex: none; margin: 6px; padding: 0 12px; border: 1px solid rgb(255 255 255 / 0.25); background: none; color: var(--term-ink); font: 600 12px/1 var(--mono); cursor: pointer; }
  button:hover { background: rgb(255 255 255 / 0.1); }
`;
