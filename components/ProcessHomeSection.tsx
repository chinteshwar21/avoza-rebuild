"use client";

import { useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { CONTENT } from "../data/content";
import { Section } from "./Section";

export default function ProcessHomeSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const { processHomeSummary, process } = CONTENT;
  const stages = process.stages.slice(0, 4);
  const current = stages[activeIdx];

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const count = stages.length;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIdx((idx + 1) % count);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIdx((idx - 1 + count) % count);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIdx(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveIdx(count - 1);
    }
  };

  return (
    <Section
      surface="panel"
      id="process"
      panelClassName="section-pad"
      aria-labelledby="heading-process-home"
    >
      <div className="wrap">
        <header className="sec-head">
          <div>
            <p className="sec-kicker mono">
              <span className="sec-dot" aria-hidden="true" />
              <span>{processHomeSummary.label}</span>
            </p>
            <h2 id="heading-process-home" className="sec-title">
              {processHomeSummary.title}
            </h2>
            <p className="team-sub">{processHomeSummary.lede}</p>
          </div>
          <Link href={processHomeSummary.fullProcessHref} className="sec-action">
            <span>{processHomeSummary.fullProcessLabel}</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </header>

        <div className="proc-home-grid">
          <div
            className="proc-tabs"
            role="tablist"
            aria-label={processHomeSummary.title}
          >
            {stages.map((stage, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={stage.num}
                  type="button"
                  role="tab"
                  id={`home-proc-tab-${stage.num}`}
                  aria-selected={selected}
                  aria-controls="home-proc-panel"
                  tabIndex={selected ? 0 : -1}
                  className="proc-tab"
                  onClick={() => setActiveIdx(idx)}
                  onKeyDown={(e) => onTabKeyDown(e, idx)}
                >
                  <span className="mono">{stage.num}</span>
                  <span className="proc-tab-name">{stage.name}</span>
                  <span aria-hidden="true">↗</span>
                </button>
              );
            })}
          </div>

          <div
            id="home-proc-panel"
            role="tabpanel"
            aria-labelledby={`home-proc-tab-${current.num}`}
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
      </div>
    </Section>
  );
}
