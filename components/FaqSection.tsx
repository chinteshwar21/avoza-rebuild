"use client";

import { useState } from "react";
import { CONTENT } from "../data/content";
import { Section } from "./Section";

export default function FaqSection() {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);
  const { faqs } = CONTENT;

  const toggle = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  return (
    <Section
      surface="body"
      id="faq"
      className="section-pad"
      aria-labelledby="heading-faq"
    >
      <div className="wrap">
        <header className="sec-head">
          <div>
            <p className="sec-kicker mono">
              <span className="sec-dot" aria-hidden="true" />
              <span>{faqs.sectionLabel}</span>
            </p>
            <h2 id="heading-faq" className="sec-title">
              {faqs.sectionTitle}
            </h2>
          </div>
        </header>

        <div className="faq-list">
          {faqs.combinedHomePlusProcessUnique.map((item, idx) => {
            const isOpen = openIndices.includes(idx);
            return (
              <div key={item.id} className="faq-item">
                <button
                  type="button"
                  className="faq-q"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggle(idx)}
                >
                  <span className="mono">{item.num}</span>
                  <span className="faq-q-text">{item.question}</span>
                  <span className="faq-q-icon" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    className="faq-a"
                  >
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
