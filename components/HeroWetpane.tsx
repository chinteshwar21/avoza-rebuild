"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface HeroWetpaneProps {
  posterSrc: string;
  wetpaneSrc: string;
  alt: string;
}

export default function HeroWetpane({
  posterSrc,
  wetpaneSrc,
  alt,
}: HeroWetpaneProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const cleanupForwardRef = useRef<(() => void) | null>(null);
  const [enableWetpane, setEnableWetpane] = useState(false);

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const small = window.matchMedia("(max-width: 809.98px)");
    const sync = () => {
      setEnableWetpane(!rm.matches && !small.matches);
    };
    sync();
    rm.addEventListener("change", sync);
    small.addEventListener("change", sync);
    return () => {
      rm.removeEventListener("change", sync);
      small.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!enableWetpane) return;
    const wrap = wrapRef.current;
    if (!wrap) return;

    const sendPause = (paused: boolean) => {
      wrap.dataset.paused = paused ? "true" : "false";
      try {
        iframeRef.current?.contentWindow?.postMessage(
          { type: "wetpane-pause", paused },
          "*"
        );
      } catch {
        // ignore cross-frame edge cases
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        sendPause(!entry.isIntersecting || document.hidden);
      },
      { threshold: 0.05 }
    );
    observer.observe(wrap);

    const onVisibility = () => {
      if (document.hidden) sendPause(true);
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      cleanupForwardRef.current?.();
      cleanupForwardRef.current = null;
    };
  }, [enableWetpane]);

  return (
    <div
      ref={wrapRef}
      className="hero-wetpane-wrap"
      data-paused={enableWetpane ? "false" : "true"}
      style={{ backgroundImage: `url(${posterSrc})` }}
    >
      <Image
        src={posterSrc}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className="hero-fallback-poster"
      />
      {enableWetpane && (
        <iframe
          ref={iframeRef}
          src={wetpaneSrc}
          title={alt}
          sandbox="allow-scripts allow-same-origin"
          className="hero-wetpane-iframe"
          onLoad={() => {
            if (wrapRef.current?.dataset.paused === "true") {
              try {
                iframeRef.current?.contentWindow?.postMessage(
                  { type: "wetpane-pause", paused: true },
                  "*"
                );
              } catch {
                // ignore
              }
            }
            cleanupForwardRef.current?.();
            cleanupForwardRef.current = null;
            try {
              const iframe = iframeRef.current;
              const win = iframe?.contentWindow;
              if (!iframe || !win) return;
              const forward = (type: "pointermove" | "pointerdown" | "pointerup" | "pointercancel") =>
                (e: PointerEvent) => {
                  const rect = iframe.getBoundingClientRect();
                  window.dispatchEvent(
                    new PointerEvent(type, {
                      clientX: rect.left + e.clientX,
                      clientY: rect.top + e.clientY,
                      pointerType: e.pointerType,
                      buttons: e.buttons,
                      bubbles: false,
                    })
                  );
                };
              const onMove = forward("pointermove");
              const onDown = forward("pointerdown");
              const onUp = forward("pointerup");
              const onCancel = forward("pointercancel");
              win.addEventListener("pointermove", onMove, { passive: true });
              win.addEventListener("pointerdown", onDown, { passive: true });
              win.addEventListener("pointerup", onUp, { passive: true });
              win.addEventListener("pointercancel", onCancel, { passive: true });
              cleanupForwardRef.current = () => {
                try {
                  win.removeEventListener("pointermove", onMove);
                  win.removeEventListener("pointerdown", onDown);
                  win.removeEventListener("pointerup", onUp);
                  win.removeEventListener("pointercancel", onCancel);
                } catch {
                  // ignore
                }
              };
            } catch {
              // ignore cross-origin edge cases
            }
          }}
        />
      )}
    </div>
  );
}
