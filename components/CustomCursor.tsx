"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(fine.matches && !reduced.matches);
    sync();
    fine.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const node = cursorRef.current;
    if (!node) return;

    const xTo = gsap.quickTo(node, "x", { duration: 0.22, ease: "power3.out" });
    const yTo = gsap.quickTo(node, "y", { duration: 0.22, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      setVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);

      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor], a, button"
      );
      if (!target) {
        setLabel("");
        setActive(false);
        return;
      }

      const customLabel = target.dataset.cursor;
      if (customLabel) {
        setLabel(customLabel);
        setActive(true);
      } else {
        setLabel("");
        setActive(true);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`avoza-cursor${visible ? " is-visible" : ""}${
        active ? " is-active" : ""
      }${label ? " has-label" : ""}`}
    >
      {label && <span className="mono avoza-cursor-label">{label}</span>}
    </div>
  );
}
