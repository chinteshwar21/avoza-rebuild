"use client";

import { CONTENT } from "../data/content";
import { Section } from "./Section";

const CHIP_MAP: Record<string, string> = {
  "BRAND & GROWTH": "BUSINESS GROWTH",
  WEBSITE: "WEBSITE",
  "PHOTO SHOOT": "PRODUCTION",
};

export default function EngagementSection() {
  const { engagementSection } = CONTENT;

  const handleSelectModel = (serviceChip: string) => {
    const mapped = CHIP_MAP[serviceChip] ?? serviceChip;
    window.dispatchEvent(new CustomEvent("avoza:service", { detail: mapped }));
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Section
      surface="body"
      id="engagement"
      className="section-pad surface-rule"
      aria-labelledby="heading-engagement"
    >
      <div className="wrap">
        <header className="sec-head">
          <div>
            <p className="sec-kicker mono">
              <span className="sec-dot" aria-hidden="true" />
              <span>{engagementSection.label}</span>
            </p>
            <h2 id="heading-engagement" className="sec-title">
              {engagementSection.title}
            </h2>
          </div>
        </header>

        <div className="eng-grid">
          {engagementSection.models.map((model) => (
            <article key={model.name} className="eng-card">
              <div>
                <h3 className="display eng-name">{model.name}</h3>
                <p className="eng-tag">{model.tag}</p>
                <p className="eng-best">{model.bestFor}</p>
              </div>

              <div>
                <ul className="eng-points">
                  {model.points.map((pt) => (
                    <li key={pt} className="eng-point mono">
                      <span className="eng-point-dot" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="btn"
                  style={{ marginTop: 20, width: "100%" }}
                  onClick={() => handleSelectModel(model.serviceChip)}
                >
                  {engagementSection.ctaLabel} <span aria-hidden="true">↗</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
