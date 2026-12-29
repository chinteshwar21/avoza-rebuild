"use client";

import Image from "next/image";
import Link from "next/link";
import { CONTENT } from "../data/content";
import HeroWetpane from "./HeroWetpane";
import { Section } from "./Section";

export default function HeroSection() {
  const { hero } = CONTENT;
  const repeatTicker = [...hero.tickerItems, ...hero.tickerItems];

  return (
    <Section
      surface="body"
      id="hero"
      className="hero-outer"
      aria-label={hero.ariaLabel}
    >
      <div className="hero-frame">
        <HeroWetpane
          posterSrc={hero.media.posterSrc}
          wetpaneSrc={hero.media.wetpaneSrc}
          alt={hero.media.alt}
        />

        <div className="hero-scrim" aria-hidden="true" />

        <div className="wrap hero-overlay">
          <div className="mono hero-meta-bar">
            <span>{hero.metaLeft}</span>
            <span>{hero.metaRight}</span>
          </div>

          <div className="hero-headline-block">
            <p className="mono hero-kicker-text">{hero.kicker}</p>
            <div className="hero-wordmark-wrap">
              <Image
                src={hero.wordmarkSrc}
                alt={hero.wordmarkAlt}
                width={360}
                height={84}
                priority
                className="hero-wordmark-inverted"
              />
            </div>
            <h1 className="display hero-display-title">
              {hero.taglinePrefix}
              <span>{hero.taglineEmphasis}</span>
              {hero.taglineSuffix}
            </h1>
          </div>

          <div className="hero-desc-cta">
            <p className="hero-desc-text">{hero.description}</p>
            <Link href={hero.ctaHref} className="btn-dot">
              <span className="btn-dot-fill" aria-hidden="true" />
              <span>{hero.ctaLabel}</span>
              <span className="btn-dot-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>
        </div>
      </div>

      <div className="hero-ticker" aria-hidden="true">
        <div className="hero-ticker-track">
          {[0, 1].map((half) => (
            <div key={half} className="hero-ticker-group">
              {repeatTicker.map((item, idx) => (
                <span key={`${half}-${idx}`} className="hero-ticker-item">
                  <span>{item}</span>
                  <span className="hero-ticker-star">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
