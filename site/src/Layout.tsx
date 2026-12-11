import type { ReactNode } from "react";
import styled, { createGlobalStyle, useTheme } from "styled-components";

import { fonts, Link, SiteFooter, usePrefs } from "@axolotl/kit";

import { mk, mkCss, RULER } from "./design";
import { Instrument } from "./Instrument";
import { GITHUB, Wordmark, useL, useLang } from "./marks";

export function MimikyuLayout({ children }: { children: ReactNode }) {
  const scheme = useTheme().scheme;
  const lang = useLang();
  const L = useL();
  const setLang = usePrefs((s) => s.setLang);
  const other = lang === "ko" ? "en" : "ko";

  return (
    <Root data-scheme={scheme} data-lang={lang}>
      <PageStyle $scheme={scheme} $lang={lang} />
      <Instrument />
      <Link className="skip" href="#main">
        {L("본문 바로가기", "Skip to content")}
      </Link>
      <header className="top">
        <div className="top-in">
          <Link className="brand" href="/mimikyu" aria-label="Mimikyu">
            <Wordmark />
          </Link>
          <nav className="nav" aria-label={L("사이트", "Site")}>
            <Link className="nav-x" href="/mimikyu#loop">
              {L("하는 일", "What it does")}
            </Link>
            <Link className="nav-x" href="/mimikyu#gates">
              {L("끝나는 기준", "When it stops")}
            </Link>
            <a className="nav-x" href={GITHUB}>
              GitHub
            </a>
            <button type="button" className="nav-x lang" lang={other} onClick={() => setLang(other)}>
              {lang === "ko" ? "EN" : "한국어"}
            </button>
            <Link className="btn btn-ink btn-sm" href="/mimikyu#install">
              {L("설치", "Install")}
            </Link>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <div className="foot">
        <SiteFooter
          lang={lang}
          width={1132}
          brand={
            <Link className="foot-brand" href="/mimikyu" aria-label="Mimikyu">
              <Wordmark />
            </Link>
          }
          line={L("Figma 시안을 새로 디자인하지 않고 그대로 웹 코드로 옮기는 에이전트 스킬이에요.", "An agent skill that builds your Figma design as it is, instead of redesigning it.")}
          nav={
            <>
              <Link href="/mimikyu#loop">{L("하는 일", "What it does")}</Link>
              <Link href="/mimikyu#install">{L("설치", "Install")}</Link>
              <a href={GITHUB}>{L("소스 코드", "Source code")}</a>
              <button type="button" lang={other} onClick={() => setLang(other)}>
                {lang === "ko" ? "English" : "한국어"}
              </button>
            </>
          }
          aside={<Link href="/">{L("아홀로틀이 만들어요", "Made by Axolotl")}</Link>}
        />
      </div>
    </Root>
  );
}

const PageStyle = createGlobalStyle<{ $scheme: "light" | "dark"; $lang: "ko" | "en" }>`
  html, body { overflow-x: clip; }
  html body {
    background: ${(p) => mk[p.$scheme].page};
    color: ${(p) => mk[p.$scheme].ink};
    font: 15px/1.6 ${fonts.mono};
    word-break: ${(p) => (p.$lang === "ko" ? "keep-all" : "normal")};
    overflow-wrap: ${(p) => (p.$lang === "ko" ? "anywhere" : "normal")};
  }
`;

const Root = styled.div`
  ${mkCss}

  padding: ${RULER}px 0 0 ${RULER}px;
  color: var(--ink);
  font: 15px/1.6 var(--mono);

  h1, h2, h3 { margin: 0; font-weight: 700; text-wrap: balance; }
  p { margin: 0; text-wrap: pretty; }
  a { color: inherit; }
  a:focus-visible, button:focus-visible { outline: 2px solid var(--miss); outline-offset: 3px; }
  ul, ol { margin: 0; padding: 0; list-style: none; }
  &[data-lang="ko"] { word-spacing: -0.14em; }
  &[data-lang="ko"] h1, &[data-lang="ko"] h2 { word-spacing: -0.28em; }
  img { display: block; max-width: 100%; height: auto; }

  .skip { position: absolute; left: -999px; top: 24px; background: var(--ink); color: var(--page); padding: 8px 12px; z-index: 60; }
  .skip:focus { left: 26px; }

  .top { border-bottom: 1px solid var(--line-2); }
  .top-in { display: flex; align-items: center; justify-content: space-between; max-width: 1180px; height: 56px; margin: 0 auto; padding: 0 24px; }
  .brand { display: inline-flex; color: var(--ink); text-decoration: none; }
  .wordmark { display: inline-flex; align-items: center; gap: 10px; color: var(--ink); }
  .wm-symbol { width: 22px; height: 22px; flex: none; }
  .wm-text { font: 700 15px/1 var(--mono); letter-spacing: 0.02em; text-transform: uppercase; }
  .nav { display: flex; align-items: center; gap: 0; }
  .nav-x { padding: 6px 10px; border: 0; background: none; color: var(--ink-2); font: 500 13px/1.2 var(--mono); text-decoration: none; cursor: pointer; }
  .nav-x:hover { color: var(--ink); text-decoration: underline; text-underline-offset: 4px; }
  .nav .btn { margin-left: 10px; }

  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 40px; padding: 0 16px; border: 1px solid var(--ink); background: none; color: var(--ink); font: 600 13.5px/1 var(--mono); text-decoration: none; white-space: nowrap; cursor: pointer; transition: background 0.15s, color 0.15s; }
  .btn:hover { background: var(--sunk); }
  .btn-ink { background: var(--ink); color: var(--page); }
  .btn-ink:hover { background: var(--ink); color: var(--page); opacity: 0.86; }
  .btn-sm { height: 30px; padding: 0 12px; font-size: 12.5px; }

  .wrap { max-width: 1180px; margin: 0 auto; padding: 0 24px; }
  .foot { padding-right: ${RULER}px; }
  .foot-brand { text-decoration: none; }

  @media (max-width: 960px) {
    .nav-x:not(.lang) { display: none; }
    .top-in, .wrap { padding: 0 16px; }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; }
  }
`;
