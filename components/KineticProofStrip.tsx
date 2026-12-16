"use client";

import { useEffect, useRef, useState } from "react";

export default function KineticProofStrip() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [crafts, setCrafts] = useState(4);
  const [hours, setHours] = useState(24);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const el = wrapRef.current;
    if (!el) return;

    let countRaf = 0;
    let hasCounted = false;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasCounted) {
          hasCounted = true;
          io.disconnect();
          const start = performance.now();
          const duration = 900;
          const step = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const ease = 1 - Math.pow(1 - p, 3);
            setCrafts(Math.max(1, Math.round(4 * ease)));
            setHours(Math.max(1, Math.round(24 * ease)));
            if (p < 1) countRaf = requestAnimationFrame(step);
          };
          countRaf = requestAnimationFrame(step);
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);

    let scrollRaf = 0;
    const syncKinetic = () => {
      scrollRaf = 0;
      const node = wrapRef.current;
      const track = trackRef.current;
      if (!node || !track) return;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const progress = Math.min(
        1,
        Math.max(0, (vh - rect.top) / (vh + rect.height))
      );
      const shift = (progress - 0.5) * -90;
      track.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
    };

    const onScroll = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(syncKinetic);
    };

    syncKinetic();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(countRaf);
      cancelAnimationFrame(scrollRaf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      data-surface="body"
      className="kinetic-strip"
      aria-label="Studio proof highlights"
    >
      <div className="kinetic-strip-inner wrap">
        <div className="kinetic-counters">
          <span className="kinetic-stat">
            <strong className="display">{crafts}</strong>
            <span className="mono">CRAFTS · ONE ROOF</span>
          </span>
          <span className="kinetic-stat">
            <strong className="display">{hours}H</strong>
            <span className="mono">REPLY TIME</span>
          </span>
        </div>

        <div className="kinetic-marquee" aria-hidden="true">
          <div ref={trackRef} className="kinetic-track display">
            <span>BRANDING · CONTENT · WEBSITES · PERFORMANCE · EST. 2026</span>
          </div>
        </div>
      </div>
    </div>
  );
}
