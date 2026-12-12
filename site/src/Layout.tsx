import type { ReactNode } from "react";
import styled, { createGlobalStyle, useTheme } from "styled-components";

import { fonts, Link, SiteFooter, usePrefs } from "@axolotl/kit";

import { headFontFace, mk, mkCss } from "./design";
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
      <Link className="skip" href="#main">
        {L("본문 바로가기", "Skip to content")}
      </Link>
      <header className="top">
        <div className="top-in">
          <Link className="brand" href="/mimikyu" aria-label="Mimikyu">
            <Wordmark />
          </Link>
          <nav className="nav" aria-label={L("사이트", "Site")}>
            <a className="nav-x hide-sm" href={GITHUB}>
              GitHub
            </a>
            <button type="button" className="nav-x" lang={other} onClick={() => setLang(other)}>
              {lang === "ko" ? "English" : "한국어"}
            </button>
            <Link className="btn btn-main btn-sm" href="/mimikyu#install">
              {L("설치", "Install")}
            </Link>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <div className="foot">
        <SiteFooter
          lang={lang}
          width={1180}
          brand={
            <Link className="foot-brand" href="/mimikyu" aria-label="Mimikyu">
              <Wordmark />
            </Link>
          }
          line={L("Figma 시안을 그대로 웹 코드로 옮기는 에이전트 스킬이에요.", "An agent skill that builds your Figma design as drawn.")}
          nav={
            <>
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
  ${headFontFace}
  html, body { overflow-x: clip; }
  html body {
    background: ${(p) => mk[p.$scheme].page};
    color: ${(p) => mk[p.$scheme].ink};
    font: 16px/1.6 ${fonts.text};
    -webkit-font-smoothing: antialiased;
    word-break: ${(p) => (p.$lang === "ko" ? "keep-all" : "normal")};
    overflow-wrap: ${(p) => (p.$lang === "ko" ? "anywhere" : "normal")};
  }
`;

const Root = styled.div`
  ${mkCss}

  color: var(--ink);
  font: 16px/1.6 var(--sans);

  h1, h2, h3 { margin: 0; font-family: var(--display); font-weight: 500; text-wrap: balance; }
  p { margin: 0; text-wrap: pretty; }
  a { color: inherit; }
  a:focus-visible, button:focus-visible { outline: 2px solid var(--ink-3); outline-offset: 3px; }
  ul, ol { margin: 0; padding: 0; list-style: none; }
  code, pre, .mono { font-family: var(--mono); }
  img { display: block; max-width: 100%; height: auto; }

  .skip { position: absolute; left: -999px; top: 24px; background: var(--ink); color: var(--page); padding: 8px 12px; z-index: 60; }
  .skip:focus { left: 8px; }

  .top { position: relative; z-index: 2; border-bottom: 1px solid var(--line); }
  .top-in { display: flex; align-items: center; justify-content: space-between; max-width: 1228px; height: 64px; margin: 0 auto; padding: 0 24px; }
  .brand { display: inline-flex; color: var(--ink); text-decoration: none; }
  .wordmark { display: inline-flex; align-items: center; gap: 9px; color: var(--ink); }
  .wm-symbol { width: 20px; height: 20px; flex: none; }
  .wm-text { font: 600 16px/1 var(--display); letter-spacing: 0; }
  .nav { display: flex; align-items: center; gap: 4px; }
  .nav-x { padding: 6px 10px; border: 0; background: none; color: var(--ink-2); font: 500 13.5px/1.2 var(--sans); text-decoration: none; cursor: pointer; transition: color 0.15s; }
  .nav-x:hover { color: var(--ink); }
  .nav .btn { margin-left: 8px; }

  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 40px; padding: 0 16px; border: 0; border-radius: 8px; color: var(--ink); font: 500 14.5px/1 var(--sans); text-decoration: none; white-space: nowrap; cursor: pointer; transition: opacity 0.15s, background 0.15s; }
  .btn-main { background: var(--btn); color: var(--btn-ink); }
  .btn-main:hover { opacity: 0.88; }
  .btn-quiet { background: var(--btn-2); box-shadow: inset 0 0 0 1px var(--line); }
  .btn-quiet:hover { background: var(--line-2); }
  .btn-sm { height: 32px; padding: 0 12px; font-size: 13.5px; }

  .wrap { max-width: 1228px; margin: 0 auto; padding: 0 24px; }
  .foot { border-top: 1px solid var(--line); }
  .foot-brand { text-decoration: none; }

  @media (max-width: 640px) {
    .hide-sm { display: none; }
    .top-in, .wrap { padding: 0 16px; }
    .top-in { height: 56px; }
    .brand { min-height: 44px; align-items: center; }
    .nav-x:not(.hide-sm) { display: inline-flex; align-items: center; min-height: 44px; }
    .btn { position: relative; }
    .btn::after { content: ""; position: absolute; left: 0; right: 0; top: 50%; height: max(100%, 44px); transform: translateY(-50%); }
    .foot-brand { position: relative; }
    .foot-brand::after { content: ""; position: absolute; left: -4px; right: -4px; top: 50%; height: 44px; transform: translateY(-50%); }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; }
  }
`;
