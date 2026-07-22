"use client";

import { useEffect, useMemo, useState } from "react";

declare global {
  interface Window {
    wxOConfiguration?: {
      orchestrationID: string;
      hostURL: string;
      rootElementID: string;
      deploymentPlatform: string;
      crn: string;
      chatOptions: { agentId: string };
    };
    wxoLoader?: { init: () => void };
    wxoInitialized?: boolean;
  }
}

const requests = [
  { id: "SR-20481", title: "DCD996 drill warranty review", status: "In review", date: "Jul 19", tone: "blue" },
  { id: "SR-20377", title: "Parts availability — CMXGZAM", status: "Waiting on you", date: "Jul 17", tone: "amber" },
  { id: "SR-20192", title: "Service center transfer", status: "Resolved", date: "Jul 11", tone: "green" },
];

const topics = [
  { icon: "⌁", label: "Troubleshoot a product", detail: "Diagnose an issue step by step" },
  { icon: "◫", label: "Warranty & registration", detail: "Check coverage or register a tool" },
  { icon: "⚙", label: "Find parts & manuals", detail: "Locate documentation and spares" },
  { icon: "⌖", label: "Service center locator", detail: "Find authorized help nearby" },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    window.wxOConfiguration = {
      orchestrationID: "8471af1899b34564b2b04be799f50d75_cc30ddf0-400c-4315-8d61-86714d61c3c5",
      hostURL: "https://us-south.watson-orchestrate.cloud.ibm.com",
      rootElementID: "root",
      deploymentPlatform: "ibmcloud",
      crn: "crn:v1:bluemix:public:watsonx-orchestrate:us-south:a/8471af1899b34564b2b04be799f50d75:cc30ddf0-400c-4315-8d61-86714d61c3c5::",
      chatOptions: { agentId: "cdba1033-bcdc-400f-a974-29acf2be77a6" },
    };

    const existing = document.querySelector<HTMLScriptElement>('script[data-wxo="provision"]');
    if (existing) {
      if (window.wxoLoader && !window.wxoInitialized) {
        window.wxoInitialized = true;
        window.wxoLoader.init();
      }
      return;
    }
    const script = document.createElement("script");
    script.src = `${window.wxOConfiguration.hostURL}/wxochat/wxoLoader.js?embed=true`;
    script.dataset.wxo = "provision";
    script.addEventListener("load", () => {
      if (window.wxoLoader && !window.wxoInitialized) {
        window.wxoInitialized = true;
        window.wxoLoader.init();
      }
    });
    document.head.appendChild(script);
  }, []);

  const visibleRequests = useMemo(() => {
    const filtered = requests.filter((item) =>
      `${item.id} ${item.title} ${item.status}`.toLowerCase().includes(query.toLowerCase()),
    );
    return showAll ? filtered : filtered.slice(0, 2);
  }, [query, showAll]);

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Stanley Black and Decker demo home">
          <span className="brand-mark"><span>STANLEY</span><span>BLACK+DECKER</span></span>
          <span className="brand-divider" />
          <span className="product-name">Demo Environment</span>
        </a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Primary navigation">
          <a className="active" href="#support">Support</a>
          <a href="#requests">My requests</a>
          <a href="https://www.stanleyblackanddecker.com/brands" target="_blank" rel="noreferrer">Our brands</a>
          <a href="https://www.stanleyblackanddecker.com/contact-us" target="_blank" rel="noreferrer">Contact</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="Notifications">♢<span className="notification-dot" /></button>
          <button className="profile-button" aria-label="Open profile"><span className="avatar">AK</span><span className="profile-copy"><b>Arvind Krishna</b><small>Service partner</small></span><span>⌄</span></button>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle menu">☰</button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" />
        <div className="hero-copy">
          <div className="eyebrow"><span /> BUILT TO KEEP YOU MOVING</div>
          <h1>Answers that work<br /><em>as hard as you do.</em></h1>
          <p>Product support, service guidance, and expert help across the Stanley Black &amp; Decker family of brands.</p>
          <div className="hero-stats" aria-label="Service highlights">
            <div><strong>24/7</strong><span>Digital support</span></div>
            <div><strong>20+</strong><span>Trusted brands</span></div>
            <div><strong>60K+</strong><span>Products supported</span></div>
          </div>
        </div>
        <div className="hero-motif" aria-hidden="true"><span className="motif-one" /><span className="motif-two" /><b>1843</b><small>BUILT FOR THOSE<br />WHO MAKE THE WORLD</small></div>
      </section>

      <section className="workspace" id="support">
        <div className="workspace-heading">
          <div><span className="section-kicker">SUPPORT ASSISTANT DEMO</span><h2>How can we help today?</h2></div>
          <div className="online"><span /> Assistant online</div>
        </div>

        <div className="support-grid">
          <aside className="quick-panel">
            <h3>Popular support topics</h3>
            <p>Choose a starting point or ask the assistant anything.</p>
            <div className="topic-list">
              {topics.map((topic) => (
                <button key={topic.label} onClick={() => document.getElementById("assistant-demo")?.scrollIntoView({ behavior: "smooth", block: "center" })}>
                  <span className="topic-icon">{topic.icon}</span><span><b>{topic.label}</b><small>{topic.detail}</small></span><span className="arrow">→</span>
                </button>
              ))}
            </div>
            <div className="emergency-card"><span>i</span><div><b>Safety comes first</b><p>Stop using a product if it is damaged, smoking, or behaving unexpectedly.</p></div></div>
          </aside>

          <section className="assistant-card" id="assistant-demo" aria-label="Support assistant demo">
            <div className="assistant-header">
              <div className="assistant-badge">P<span>+</span></div>
              <div><h3>Product Support Assistant</h3><p>AI-powered demo experience</p></div>
              <span className="secure">◇ Secure session</span>
            </div>
            <div className="chat-stage">
              <div className="chat-placeholder">
                <div className="placeholder-mark">P<span>+</span></div>
                <h3>Welcome to the support demo</h3>
                <p>The support assistant is connecting. You can ask about tools, parts, warranties, manuals, or service options.</p>
                <div className="typing"><span /><span /><span /></div>
              </div>
            </div>
            <div className="assistant-footer">Responses may use AI. Confirm critical safety instructions in your product manual.</div>
          </section>
        </div>
      </section>

      <section className="requests-section" id="requests">
        <div className="requests-heading"><div><span className="section-kicker dark">YOUR ACTIVITY</span><h2>Recent support requests</h2></div><button onClick={() => setShowAll(!showAll)}>{showAll ? "Show less" : "View all requests"} <span>→</span></button></div>
        <div className="request-toolbar"><label><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search requests" aria-label="Search support requests" /></label><span>{visibleRequests.length} request{visibleRequests.length === 1 ? "" : "s"}</span></div>
        <div className="request-list">
          {visibleRequests.map((item) => <article key={item.id}><span className="tool-thumb">▥</span><div className="request-main"><small>{item.id} · {item.date}</small><h3>{item.title}</h3></div><span className={`status ${item.tone}`}><i />{item.status}</span><button aria-label={`View ${item.id}`}>→</button></article>)}
          {visibleRequests.length === 0 && <div className="empty-state">No requests match “{query}”.</div>}
        </div>
      </section>

      <footer><div className="footer-brand"><span className="brand-mark"><span>STANLEY</span><span>BLACK+DECKER</span></span><p>For those who make the world.</p></div><div className="footer-links"><a href="https://www.stanleyblackanddecker.com/privacy-policy" target="_blank" rel="noreferrer">Privacy</a><a href="https://www.stanleyblackanddecker.com/terms-use" target="_blank" rel="noreferrer">Terms</a><a href="https://www.stanleyblackanddecker.com/accessibility-statement" target="_blank" rel="noreferrer">Accessibility</a></div><small>© 2026 Stanley Black &amp; Decker, Inc. Demo experience.</small></footer>
    </main>
  );
}
