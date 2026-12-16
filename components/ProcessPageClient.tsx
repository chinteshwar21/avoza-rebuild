"use client";

import { useState, type KeyboardEvent } from "react";
import { CONTENT } from "../data/content";
import { Section } from "./Section";

export default function ProcessPageClient() {
  const [activeStage, setActiveStage] = useState(0);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const { process, processHomeSummary, faqs } = CONTENT;
  const current = process.stages[activeStage];

  const handleTabKey = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const count = process.stages.length;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      setActiveStage((idx + 1) % count);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveStage((idx - 1 + count) % count);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveStage(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveStage(count - 1);
    }
  };

  return (
    <main id="main" tabIndex={-1}>
      {/* 1. Hero */}
      <Section surface="hero" className="page-hero" aria-labelledby="proc-hero-title">
        <div className="wrap">
          <div
            className="mono"
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "12px",
              marginBottom: "20px",
            }}
          >
            <span>{process.hero.kickerLeft}</span>
            <span>{process.hero.kickerRight}</span>
          </div>
          <h1 id="proc-hero-title" className="display page-hero-title">
            {process.hero.titleLine1}
            <br />
            {process.hero.titleLine2Prefix}{" "}
            <span className="contact-headline-accent">
              {process.hero.titleLine2Accent}
            </span>
          </h1>
          <p className="page-hero-lede">{process.hero.desc}</p>
        </div>
      </Section>

      {/* 2. Philosophy */}
      <Section surface="body" className="section-pad" aria-labelledby="proc-phil-title">
        <div className="wrap">
          <div
            className="mono"
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "12px",
              paddingBottom: "18px",
              marginBottom: "32px",
              borderBottom: "1px solid var(--line-paper)",
            }}
          >
            <span>{process.philosophy.metaLeft}</span>
            <span>{process.philosophy.metaRight}</span>
          </div>

          <div className="proc-phil-grid">
            <h2 id="proc-phil-title" className="display proc-phil-head">
              {process.philosophy.headingLine1}
              <br />
              {process.philosophy.headingLine2Prefix}
              <em>{process.philosophy.headingLine2Emphasis}</em>
            </h2>
            <aside style={{ display: "grid", gap: "14px" }}>
              <p>{process.philosophy.body}</p>
              <span className="mono">{process.philosophy.caption}</span>
            </aside>
          </div>
        </div>
      </Section>

      {/* 3. Five Interactive Stages */}
      <Section surface="panel" panelClassName="section-pad" id="process-stages" aria-labelledby="proc-stages-title">
        <div className="wrap">
          <header className="sec-head">
            <div>
              <p className="sec-kicker mono">
                <span className="sec-dot" aria-hidden="true" />
                <span>{process.stagesIntro.eyebrow}</span>
              </p>
              <h2 id="proc-stages-title" className="sec-title">
                {process.stagesIntro.titleLine1} {process.stagesIntro.titleLine2Prefix}
                {process.stagesIntro.titleLine2Accent}
              </h2>
              <p className="team-sub">{process.stagesIntro.lede}</p>
            </div>
          </header>

          <div className="proc-home-grid">
            <div>
              <div
                className="proc-tabs"
                role="tablist"
                aria-label={process.stagesIntro.eyebrow}
              >
                {process.stages.map((stage, idx) => {
                  const isSelected = idx === activeStage;
                  return (
                    <button
                      key={stage.num}
                      type="button"
                      role="tab"
                      id={`proc-tab-${stage.num}`}
                      aria-selected={isSelected}
                      aria-controls="proc-tabpanel"
                      tabIndex={isSelected ? 0 : -1}
                      className="proc-tab"
                      onClick={() => setActiveStage(idx)}
                      onKeyDown={(e) => handleTabKey(e, idx)}
                    >
                      <span className="mono">{stage.num}</span>
                      <span className="proc-tab-name">{stage.name}</span>
                      <span aria-hidden="true">↗</span>
                    </button>
                  );
                })}
              </div>
              <p className="mono" style={{ marginTop: "18px", color: "var(--muted-night)" }}>
                {process.stagesIntro.summaryPrefix}{" "}
                <strong style={{ color: "var(--paper)" }}>
                  {process.stagesIntro.summaryStrong}
                </strong>
              </p>
            </div>

            <div
              id="proc-tabpanel"
              role="tabpanel"
              aria-labelledby={`proc-tab-${current.num}`}
              className="proc-panel"
              aria-live="polite"
            >
              <span className="mono proc-panel-q">
                {current.num} · {current.question}
              </span>
              <h3 className="display proc-panel-title">{current.title}</h3>
              <p className="proc-panel-desc">{current.desc}</p>
              <div className="proc-panel-meta">
                <div>
                  <span className="mono proc-meta-label">
                    {processHomeSummary.focusHeading}
                  </span>
                  <p>{current.focus}</p>
                </div>
                <div>
                  <span className="mono proc-meta-label">
                    {processHomeSummary.outcomeHeading}
                  </span>
                  <p>{current.outcome}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="proc-connector-bar mono" style={{ marginTop: "48px" }} aria-hidden="true">
            {process.connectorWords.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </div>
        </div>
      </Section>

      {/* 4. Connected Thinking */}
      <Section surface="body" className="section-pad" aria-labelledby="proc-system-title">
        <div className="wrap">
          <div
            className="mono"
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "12px",
              paddingBottom: "18px",
              marginBottom: "32px",
              borderBottom: "1px solid var(--line-paper)",
            }}
          >
            <span>{process.connectedThinking.metaLeft}</span>
            <span>{process.connectedThinking.metaRight}</span>
          </div>

          <div className="proc-phil-grid" style={{ marginBottom: "40px" }}>
            <h2
              id="proc-system-title"
              className="display sec-title"
              style={{ whiteSpace: "pre-line" }}
            >
              {process.connectedThinking.heading}
            </h2>
            <p>{process.connectedThinking.lead}</p>
          </div>

          <div className="proc-tiles-grid">
            {process.connectedThinking.tiles.map((tile) => (
              <article key={tile.numLabel} className="proc-tile">
                <span className="mono">{tile.numLabel}</span>
                <h3 className="display" style={{ fontSize: "1.35rem" }}>
                  {tile.title}
                </h3>
                <p style={{ color: "var(--muted-paper)" }}>{tile.desc}</p>
              </article>
            ))}
          </div>

          <div style={{ marginTop: "40px", paddingTop: "28px", borderTop: "1px solid var(--line-paper)" }}>
            <p className="mono" style={{ marginBottom: "10px" }}>
              {process.connectedThinking.closingKicker}
            </p>
            <p className="display" style={{ fontSize: "clamp(1.1rem, 2vw, 1.55rem)", lineHeight: 1.25 }}>
              {process.connectedThinking.closingStatement}
            </p>
          </div>
        </div>
      </Section>

      {/* 5. Clarity Band */}
      <Section surface="panel" panelClassName="section-pad" aria-label={process.hero.kickerLeft}>
        <div className="wrap">
          <div className="proc-clarity-grid">
            {process.clarityBand.items.map((item) => (
              <div key={item.code} className="proc-clarity-item">
                <span className="mono">{item.code}</span>
                <h3 className="display" style={{ fontSize: "1.15rem" }}>
                  {item.heading}
                </h3>
                <p style={{ color: "var(--muted-night)" }}>{item.desc}</p>
              </div>
            ))}
          </div>
          <p className="mono" style={{ marginTop: "28px", color: "var(--muted-night)" }}>
            {process.clarityBand.note}
          </p>
        </div>
      </Section>

      {/* 6. Process FAQs */}
      <Section surface="body" className="section-pad" id="questions" aria-labelledby="proc-faq-title">
        <div className="wrap">
          <header className="sec-head">
            <div>
              <p className="sec-kicker mono">
                <span className="sec-dot" aria-hidden="true" />
                <span>{faqs.processFaqEyebrow}</span>
              </p>
              <h2 id="proc-faq-title" className="sec-title">
                {faqs.processFaqTitle}
              </h2>
              <p className="page-hero-lede" style={{ marginTop: "10px" }}>
                {faqs.processFaqLede}
              </p>
            </div>
          </header>

          <div className="faq-list">
            {faqs.processPageFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.id} className="faq-item">
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={isOpen}
                    aria-controls={`proc-faq-panel-${faq.id}`}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span className="mono">{faq.num}</span>
                    <span className="faq-q-text">{faq.question}</span>
                    <span className="faq-q-icon" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div
                      id={`proc-faq-panel-${faq.id}`}
                      role="region"
                      className="faq-a"
                    >
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Section>
    </main>
  );
}
