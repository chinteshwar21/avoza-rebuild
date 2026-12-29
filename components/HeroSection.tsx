"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { AVOZA2_PROJECTS } from "../data/avoza2Projects";
import { Section } from "./Section";

export default function HeroSection() {
  const workStrip = AVOZA2_PROJECTS.filter((p) => p.showOnHome).slice(0, 4);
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
        )
        .fromTo(
          ".hero-ed-card",
          { autoAlpha: 0, y: 20, clipPath: "inset(10% 0% 0% 0%)" },
          {
            autoAlpha: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.7,
            stagger: 0.08,
            clearProps: "transform,opacity,visibility,clipPath",
          },
          "-=0.35"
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

        <div className="hero-ed-strip" aria-label="Selected work and concepts">
          {workStrip.map((proj, idx) => (
            <Link
              key={proj.slug}
              href={`/work/${proj.slug}`}
              className="hero-ed-card"
              data-cursor="VIEW"
            >
              <div className="hero-ed-card-media">
                <Image
                  src={proj.heroImage.src}
                  alt={proj.heroImage.alt}
                  width={proj.heroImage.width}
                  height={proj.heroImage.height}
                  sizes="(max-width: 720px) 50vw, 25vw"
                  priority={idx < 2}
                  className="hero-ed-card-img"
                />
              </div>
              <div className="hero-ed-card-meta">
                <span className="display hero-ed-card-title">
                  {proj.homeDisplayTitle || proj.title}
                </span>
                <span className="mono hero-ed-card-badge">
                  {proj.category}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
}
