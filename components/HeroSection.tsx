"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { CONTENT } from "../data/content";
import { Section } from "./Section";

export default function HeroSection() {
  const { site, hero } = CONTENT;
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = rootRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        ".hero-ed-eyebrow",
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.5, clearProps: "transform,opacity,visibility" }
      )
        .fromTo(
          ".hero-ed-h1",
          { autoAlpha: 0, y: 22 },
          { autoAlpha: 1, y: 0, duration: 0.68, clearProps: "transform,opacity,visibility" },
          "-=0.3"
        )
        .fromTo(
          ".hero-ed-sub-row",
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.55, clearProps: "transform,opacity,visibility" },
          "-=0.35"
        )
        .fromTo(
          ".hero-mag-poster",
          { autoAlpha: 0, y: 18, clipPath: "inset(6% 0% 0% 0%)" },
          {
            autoAlpha: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.75,
            clearProps: "transform,opacity,visibility,clipPath",
          },
          "-=0.5"
        );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <Section
      surface="body"
      id="hero"
      className="hero-ed hero-mag"
      aria-label={hero.ariaLabel}
    >
      <div ref={rootRef} className="wrap hero-mag-grid">
        <div className="hero-mag-copy">
          <p className="sec-kicker mono hero-ed-eyebrow">
            <span className="sec-dot" aria-hidden="true" />
            <span>
              {site.name} · {hero.metaRight}
            </span>
          </p>

          <h1 className="display hero-ed-h1 hero-mag-h1">
            MAKE THE BRAND{" "}
            <span className="hero-ed-accent">IMPOSSIBLE</span> TO IGNORE.
          </h1>

          <div className="hero-ed-sub-row hero-mag-sub-row">
            <p className="hero-ed-sub">{hero.description}</p>

            <div className="hero-ed-actions">
              <Link href="/#contact" className="btn hero-ed-cta">
                <span>START A PROJECT</span>
                <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/#work" className="mono hero-ed-link">
                <span>SEE THE WORK</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="mono hero-mag-meta">
            <span>{hero.metaLeft}</span>
            <span>{site.locationShort.toUpperCase()}</span>
            <span>REPLY: {site.responseGuarantee.toUpperCase()}</span>
          </div>
        </div>

        <figure className="hero-mag-poster">
          <div className="hero-mag-frame">
            <Image
              src="/images/shoots/shoot-jewel.webp"
              alt="AVOZA editorial brand production showcase"
              width={1066}
              height={1408}
              priority
              sizes="(max-width: 900px) 100vw, 38vw"
              className="hero-mag-img"
            />
          </div>
          <figcaption className="mono hero-mag-caption">
            <span>ISSUE 01 / DIRECTION &amp; PRODUCTION</span>
            <Link href="/work" className="hero-mag-caption-link">
              ARCHIVE ↗
            </Link>
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}
