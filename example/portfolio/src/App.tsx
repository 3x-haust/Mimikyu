const LINE = "#e7e7e7";

function PortfolioMark() {
  return (
    <a className="portfolio-mark" href="?screen=cover" data-visual-id="cover-portfolio-mark" data-node-id="1344:46">
      <span>Portfolio</span>
    </a>
  );
}

function CoverContact() {
  return (
    <div className="cover-contact" data-visual-id="cover-contact" data-node-id="1344:33">
      <div className="contact-name" data-visual-id="cover-contact-name" data-node-id="1344:34">
        <span className="contact-name-en" data-node-id="1344:35">LYU SUNGYUN</span>
        <span data-node-id="1344:36">2008.03.30</span>
      </div>
      <p data-visual-id="cover-contact-period" data-node-id="1344:37">Portfolio 2024-2026</p>
      <div className="contact-links" data-visual-id="cover-contact-links" data-node-id="1344:38">
        <span data-node-id="1344:39">010 5913 4010</span>
        <span data-node-id="1344:40">me@3xhaust.dev</span>
      </div>
    </div>
  );
}

function CoverStatement() {
  return (
    <div className="cover-statement" data-visual-id="cover-statement" data-node-id="1344:27">
      <div className="statement-line" data-visual-id="cover-statement-line" data-node-id="1344:28">
        <span className="statement-lead" data-node-id="1344:29">아이디어와 열정을</span>
        <span className="statement-highlight" data-visual-id="cover-statement-highlight" data-node-id="1344:30">
          <span data-node-id="1344:31">남김없이 쏟아</span>
        </span>
      </div>
      <p data-visual-id="cover-statement-result" data-node-id="1344:32">결과를 만들어내는 개발자 유성윤 입니다.</p>
    </div>
  );
}

function Cover() {
  return (
    <main className="cover" data-visual-id="cover" data-node-id="1344:25">
      <div className="cover-line cover-line-top" style={{ backgroundColor: LINE }} data-visual-id="cover-line-top" data-node-id="1344:42" />
      <div className="cover-line cover-line-bottom" style={{ backgroundColor: LINE }} data-visual-id="cover-line-bottom" data-node-id="1344:43" />
      <div className="cover-line cover-line-left" style={{ backgroundColor: LINE }} data-visual-id="cover-line-left" data-node-id="1344:44" />
      <div className="cover-line cover-line-right" style={{ backgroundColor: LINE }} data-visual-id="cover-line-right" data-node-id="1344:45" />
      <div className="cover-line cover-line-contact" style={{ backgroundColor: LINE }} data-visual-id="cover-line-contact" data-node-id="1344:41" />
      <div className="cover-title" data-visual-id="cover-title" data-node-id="1344:26">ㅇㅅㅇ</div>
      <PortfolioMark />
      <CoverStatement />
      <CoverContact />
    </main>
  );
}

function Rule({ className = "" }: { className?: string }) {
  return <div className={`project-rule ${className}`} aria-hidden="true" />;
}

function FakeMonitor({ side }: { side: "left" | "right" }) {
  return (
    <div className={`fake-monitor fake-monitor-${side}`}>
      <div className="monitor-topbar"><span className="green-dot" /><span className="monitor-line" /></div>
      <div className="monitor-heading">{side === "left" ? "결제 수단 선택" : "상품을 바구니에 찍어주세요"}</div>
      <div className="monitor-copy">결제 수단을 선택해주세요</div>
      <div className="monitor-card-row"><div /><div /></div>
      <div className="monitor-footer"><span /> <span /></div>
    </div>
  );
}

function FakePhone() {
  return (
    <div className="fake-phone">
      <div className="phone-notch" />
      <div className="phone-title">상품 <span>⌕</span></div>
      <div className="phone-tabs"><b>전체</b><span>과자</span><span>젤리</span><span>음료수</span></div>
      <div className="product-grid"><i /><i /><i /><i /></div>
      <div className="phone-nav"><span /> <b /> <span /> <span /></div>
    </div>
  );
}

function DeviceMockup() {
  return (
    <div className="device-stage" data-visual-id="project-device-stage" data-node-id="I1345:231;1316:716">
      <div className="device-shadow" />
      <FakeMonitor side="left" />
      <FakeMonitor side="right" />
      <FakePhone />
    </div>
  );
}

function ProjectDetail() {
  const links = [
    "https://github.com/3x-haust/2025_ITShow_MirimPay_Mobile",
    "https://github.com/3x-haust/2025_ITShow_MirimPay_Client",
    "https://github.com/3x-haust/2025_ITShow_MirimPay_Server",
  ];
  return (
    <main className="project-page" data-visual-id="project-01" data-node-id="1345:231">
      <Rule className="project-rule-top" />
      <Rule className="project-rule-header" />
      <Rule className="project-rule-footer" />
      <Rule className="project-rule-left" />
      <Rule className="project-rule-mid" />
      <Rule className="project-rule-right" />
      <div className="project-header" data-visual-id="project-header" data-node-id="I1345:231;1316:680">
        <h1 data-visual-id="project-title" data-node-id="I1345:231;1316:681">Mirim Pay</h1>
        <p data-node-id="I1345:231;1316:682">2025 미림마이스터고등학교 IT SHOW</p>
      </div>
      <div className="project-meta" data-visual-id="project-meta" data-node-id="I1345:231;1316:706">
        <div className="meta-labels"><b>Duration</b><b>Description</b><b>Field</b></div>
        <div className="meta-values"><span>2025.04 - 06</span><span>학교 매점 이용 편의를 위한 안면 인식 결제 시스템</span><span>Mobile, Backend, Frontend</span></div>
      </div>
      <div className="project-stack" data-visual-id="project-stack" data-node-id="I1345:231;1316:726">
        <h2>Tech Stack</h2><Rule />
        <div className="stack-icons" aria-label="Flutter, NestJS, React, PostgreSQL, Python"><b>◆</b><b>◉</b><b>⚛</b><b>◍</b><b>●</b></div>
      </div>
      <div className="project-contributions" data-visual-id="project-contributions" data-node-id="I1345:231;1316:691">
        <h2>Key Contributions</h2><Rule />
        <p>— 모바일, 프론트엔드와 백엔드의 API 연결</p>
        <p>— PostgreSQL기반 DB 설계</p>
        <p>— 얼굴인식, QR코드를 활용한 간편 결제 플로우</p>
      </div>
      <div className="project-github" data-visual-id="project-github" data-node-id="I1345:231;1316:683">
        <h2>GitHub</h2><Rule />
        {links.map((link) => <a href={link} key={link}>{link}</a>)}
      </div>
      <DeviceMockup />
      <div className="project-page-number" data-node-id="I1345:231;1316:720">03</div>
    </main>
  );
}

function ThankYou() {
  return (
    <main className="thankyou-page" data-visual-id="thankyou" data-node-id="1609:1264">
      <div className="thankyou-line thankyou-line-top" data-node-id="1609:1287" />
      <div className="thankyou-line thankyou-line-one" data-node-id="1609:1289" />
      <div className="thankyou-line thankyou-line-two" data-node-id="1609:1291" />
      <div className="thankyou-line thankyou-line-left" data-node-id="1609:1286" />
      <div className="thankyou-line thankyou-line-mid" data-node-id="1609:1297" />
      <div className="thankyou-line thankyou-line-right" data-node-id="1624:681" />
      <div className="thankyou-title" data-visual-id="thankyou-title" data-node-id="1609:1276">Thank you</div>
      <div className="thankyou-face" data-node-id="1624:679">ㅇㅅㅇ</div>
      <CoverContact />
    </main>
  );
}

export default function App() {
  const screen = new URLSearchParams(window.location.search).get("screen") ?? "cover";
  if (screen === "project-01") return <ProjectDetail />;
  if (screen === "thankyou") return <ThankYou />;
  return <Cover />;
}
