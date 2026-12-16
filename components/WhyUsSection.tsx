"use client";

import { useEffect, useRef, useState } from "react";
import { CONTENT } from "../data/content";

export default function WhyUsSection() {
  const { whyUsSection, studio, principles, hero, process } = CONTENT;
  const principlesList = principles.items.filter((p) => p.title !== "NO TEMPLATES");
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const vid = videoRef.current;
    if (!vid || mq.matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(vid);
    return () => io.disconnect();
  }, []);

  const capLoop = [...studio.capabilities, ...studio.capabilities];

  return (
    <section
      id="why-us"
      className="surface-paper section-pad"
      aria-labelledby="heading-why-us"
    >
      <div className="wrap">
        <header className="sec-head">
          <div>
            <p className="sec-kicker mono">
              <span className="sec-dot" aria-hidden="true" />
              <span>{whyUsSection.label}</span>
            </p>
            <h2 id="heading-why-us" className="sec-title">
              {whyUsSection.title}
            </h2>
          </div>
          <p className="whyus-lede">{whyUsSection.lede}</p>
        </header>

        <div className="bento-3">
          {/* Card 1: White card with capabilities marquee */}
          <article className="bento-card bento-white">
            <div>
              <p className="mono bento-eyebrow">{studio.builtFor}</p>
              <h3 className="display bento-title">{whyUsSection.card1Title}</h3>
              <p className="bento-desc">{studio.lede}</p>
            </div>

            <div className="bento-marquee" aria-hidden="true">
              <div className="bento-marquee-track">
                {capLoop.map((c, idx) => (
                  <span key={`${c.name}-${idx}`} className="mono bento-pill">
                    {c.name} · {c.items}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Card 2: Dark card with graffiti.mp4 / Principles */}
          <article className="bento-card bento-dark">
            {!reducedMotion ? (
              <video
                ref={videoRef}
                src={hero.media.videoSrc}
                poster={hero.media.posterSrc}
                muted
                loop
                playsInline
                aria-hidden="true"
                className="bento-bg-video"
              />
            ) : (
              <img
                src={hero.media.posterSrc}
                alt=""
                aria-hidden="true"
                className="bento-bg-video"
              />
            )}
            <div className="bento-dark-scrim" aria-hidden="true" />
            <div className="bento-dark-inner">
              <p className="mono bento-eyebrow-dark">{principles.label}</p>
              <h3 className="display bento-title">{whyUsSection.card2Title}</h3>
              <ul className="bento-principles">
                {principlesList.map((p) => (
                  <li key={p.num} className="bento-principle-row">
                    <span className="mono">{p.num}</span>
                    <span>
                      <strong>{p.title}</strong> — {p.spec}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Card 3: Light muted card with hover pipeline */}
          <article className="bento-card bento-muted">
            <div>
              <p className="mono bento-eyebrow">{whyUsSection.card3Sub}</p>
              <h3 className="display bento-title">{whyUsSection.card3Title}</h3>
            </div>

            <div className="bento-pipeline-wrap">
              <div className="bento-pipeline-track">
                {[...process.connectorWords, ...process.connectorWords].map((word, idx) => (
                  <span key={`${word}-${idx}`} className="mono bento-pipeline-node">
                    {word}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
