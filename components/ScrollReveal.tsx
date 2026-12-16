"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const cardSelectors = [
        ".sec-head",
        ".manifesto-card",
        ".svc-ed-card",
        ".eng-card",
        ".team-card",
        ".faq-item",
        ".services-ledger-item",
        ".step-card",
        ".journal-row",
        ".proof-honest-item",
        ".avoza2-detail-split-copy",
      ];

      cardSelectors.forEach((selector) => {
        const els = gsap.utils.toArray<HTMLElement>(selector);
        if (!els.length) return;

        ScrollTrigger.batch(els, {
          start: "top 90%",
          once: true,
          onEnter: (batch) => {
            gsap.fromTo(
              batch,
              { autoAlpha: 0, y: 24 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.7,
                stagger: 0.08,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
              }
            );
          },
        });
      });

      const mediaContainers = gsap.utils.toArray<HTMLElement>(
        ".avoza2-gojett-media, .avoza2-work2-media, .avoza2-detail-frame, .avoza2-detail-thumb"
      );

      mediaContainers.forEach((box) => {
        const rect = box.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.85) return;

        gsap.fromTo(
          box,
          { clipPath: "inset(8% 0% 0% 0%)", opacity: 0.75 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "clipPath,opacity",
            scrollTrigger: {
              trigger: box,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, [pathname]);

  return null;
}
