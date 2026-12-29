"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Section } from "./Section";

export default function HeroSection() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = rootRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        ".hero-ed-eyebrow",
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.55, clearProps: "transform,opacity,visibility" }
      )
        .fromTo(
          ".hero-ed-h1",
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.72, clearProps: "transform,opacity,visibility" },
          "-=0.35"
        )
        .fromTo(
          ".hero-ed-sub-row",
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.6, clearProps: "transform,opacity,visibility" },
          "-=0.4"
        );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <Section
      surface="body"
      id="hero"
      className="hero-ed"
      aria-label="AVOZA Business Growth Agency"
    >
      <div ref={rootRef} className="wrap hero-ed-wrap">
        <div className="hero-ed-top">
          <p className="sec-kicker mono hero-ed-eyebrow">
            <span className="sec-dot" aria-hidden="true" />
            <span>AVOZA · BUSINESS GROWTH AGENCY</span>
          </p>

          <h1 className="display hero-ed-h1">
            MAKE THE BRAND{" "}
            <span className="hero-ed-accent">IMPOSSIBLE</span> TO IGNORE.
          </h1>

          <div className="hero-ed-sub-row">
            <p className="hero-ed-sub">
              Branding, content, websites and performance marketing for startups
              and small businesses. From first idea to steady growth.
            </p>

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
        </div>
      </div>
    </Section>
  );
}
