import type { ReactNode } from "react";
import styled, { createGlobalStyle, useTheme } from "styled-components";

import { fonts, Link, SiteFooter, usePrefs } from "@axolotl/kit";

import { mk, mkCss } from "./design";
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
            <Link className="nav-x" href="/mimikyu#loop">
              {L("동작 방식", "How it works")}
            </Link>
            <Link className="nav-x" href="/mimikyu#gates">
              {L("완료 조건", "Gates")}
            </Link>
            <a className="nav-x" href={GITHUB}>
              GitHub
            </a>
            <button type="button" className="lang" lang={other} onClick={() => setLang(other)}>
              {lang === "ko" ? "EN" : "한국어"}
            </button>
            <Link className="btn btn-ink btn-sm" href="/mimikyu#install">
              {L("설치", "Install")}
            </Link>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <SiteFooter
        lang={lang}
        width={1184}
        brand={
          <Link className="foot-brand" href="/mimikyu" aria-label="Mimikyu">
            <Wordmark />
          </Link>
        }
        line={L("Figma 디자인을 재 가며 똑같이 옮기는 에이전트 스킬이에요.", "An agent skill that copies a Figma design into code, and measures until it matches.")}
        nav={
          <>
            <Link href="/mimikyu#loop">{L("동작 방식", "How it works")}</Link>
            <Link href="/mimikyu#install">{L("설치", "Install")}</Link>
            <a href={GITHUB}>{L("소스 코드", "Source code")}</a>
            <button type="button" lang={other} onClick={() => setLang(other)}>
              {lang === "ko" ? "English" : "한국어"}
            </button>
          </>
        }
        aside={<Link href="/">{L("아홀로틀이 만들어요", "Made by Axolotl")}</Link>}
      />
    </Root>
  );
}

const PageStyle = createGlobalStyle<{ $scheme: "light" | "dark"; $lang: "ko" | "en" }>`
  html, body { overflow-x: clip; }
  html body {
    background: ${(p) => mk[p.$scheme].page};
    color: ${(p) => mk[p.$scheme].ink};
    font: 16px/1.55 ${fonts.text};
    text-rendering: optimizeLegibility;
    word-break: ${(p) => (p.$lang === "ko" ? "keep-all" : "normal")};
    overflow-wrap: ${(p) => (p.$lang === "ko" ? "anywhere" : "normal")};
  }
`;

const Root = styled.div`
  ${mkCss}

  color: var(--ink);
  font: 16px/1.55 var(--font);

  h1, h2, h3 { margin: 0; font-weight: 650; text-wrap: balance; }
  p { margin: 0; text-wrap: pretty; }
  a { color: inherit; }
  a:focus-visible, button:focus-visible { outline: 2px solid var(--probe); outline-offset: 3px; border-radius: 8px; }
  ul, ol { margin: 0; padding: 0; list-style: none; }
  code, pre, .mono { font-family: var(--mono); }
  img { display: block; max-width: 100%; height: auto; }

  .skip { position: absolute; left: -999px; top: 8px; background: var(--ink); color: var(--page); padding: 8px 12px; border-radius: 8px; z-index: 30; }
  .skip:focus { left: 8px; }

  .top { position: sticky; top: 0; z-index: 20; background: color-mix(in srgb, var(--page) 82%, transparent); backdrop-filter: saturate(1.4) blur(14px); -webkit-backdrop-filter: saturate(1.4) blur(14px); border-bottom: 1px solid var(--line); }
  .top-in { display: flex; align-items: center; justify-content: space-between; max-width: 1240px; height: 60px; margin: 0 auto; padding: 0 28px; }
  .brand { display: inline-flex; color: var(--ink); text-decoration: none; }
  .wordmark { display: inline-flex; align-items: center; gap: 9px; color: var(--ink); }
  .wm-symbol { width: 24px; height: 24px; flex: none; }
  .wm-text { font: 650 18px/1 var(--display); letter-spacing: -0.02em; }
  .nav { display: flex; align-items: center; gap: 2px; }
  .nav-x, .nav .lang { text-decoration: none; font-size: 14px; padding: 6px 11px; border-radius: 8px; color: var(--ink-2); }
  .nav .lang { margin: 0; border: 0; background: none; font-family: inherit; line-height: inherit; cursor: pointer; }
  .nav-x:hover, .nav .lang:hover { color: var(--ink); background: var(--btn); }
  .nav .btn { margin-left: 8px; }

  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 42px; padding: 0 18px; border: 0; border-radius: 10px; background: var(--btn); color: var(--ink); font: 600 15px/1 var(--font); text-decoration: none; white-space: nowrap; cursor: pointer; transition: background 0.15s; }
  .btn:hover { background: var(--btn-hover); }
  .btn-ink { background: var(--ink); color: var(--page); }
  .btn-ink:hover { background: color-mix(in srgb, var(--ink) 86%, var(--page)); }
  .btn-sm { height: 32px; padding: 0 13px; font-size: 13.5px; border-radius: 8px; }

  main { overflow: clip; }
  .wrap { max-width: 1240px; margin: 0 auto; padding: 0 28px; }

  .foot-brand { text-decoration: none; }

  @media (max-width: 960px) {
    .top-in, .wrap { padding: 0 20px; }
    .nav-x { display: none; }
  }
  @media (max-width: 640px) {
    .nav .lang { display: inline-block; padding: 6px 8px; }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; }
  }
`;
