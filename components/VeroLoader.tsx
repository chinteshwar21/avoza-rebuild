"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CONTENT } from "../data/content";

function clamp(val: number, min: number, max: number): number {
  return Math.min(Math.max(val, min), max);
}

function gaussianCdf(e: number, t = 3): number {
  const n = (eVal: number) => {
    const nVal = (eVal * t) / Math.SQRT2;
    const r = Math.abs(nVal);
    const s = 1 / (1 + 0.3275911 * r);
    const poly =
      ((((1.061405429 * s - 1.453152027) * s + 1.421413741) * s - 0.284496736) *
        s +
        0.254829592) *
      s *
      Math.exp(-r * r);
    return 0.5 * (1 + (nVal < 0 ? -1 : 1) * (1 - poly));
  };
  const r = n(-1);
  const s = n(1);
  return (n(2 * e - 1) - r) / (s - r);
}

let hasPlayedHomeLoader = false;

export default function VeroLoader() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  const [dismissed, setDismissed] = useState<boolean>(false);
  const [progressText, setProgressText] = useState<string>("0%");
  const loaderRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const isLoadedRef = useRef<boolean>(false);

  const { loader, media } = CONTENT.hero;

  const updateHoleRatio = useCallback(() => {
    if (loaderRef.current && typeof window !== "undefined") {
      const w = window.innerWidth || 1440;
      const h = window.innerHeight || 900;
      const ratio = w < 768 ? 0.625 : h / w;
      loaderRef.current.style.setProperty("--hole-ratio", ratio.toString());
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !isHomePage || dismissed) return;
    if (
      hasPlayedHomeLoader ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(max-width: 809.98px)").matches
    ) {
      hasPlayedHomeLoader = true;
      setDismissed(true);
      return;
    }

    isLoadedRef.current = false;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    updateHoleRatio();
    window.addEventListener("resize", updateHoleRatio);

    const startTime = performance.now();
    let fadeTimer: ReturnType<typeof setTimeout> | null = null;
    let hideTimer: ReturnType<typeof setTimeout> | null = null;

    const finishLoading = () => {
      if (isLoadedRef.current) return;
      isLoadedRef.current = true;

      if (loaderRef.current) {
        loaderRef.current.style.setProperty("--progress", "1");
        loaderRef.current.classList.add("loaded");
      }
      setProgressText("100%");

      fadeTimer = setTimeout(() => {
        loaderRef.current?.classList.add("fade-out");
      }, 780);

      hideTimer = setTimeout(() => {
        const vid = loaderRef.current?.querySelector("video");
        if (vid) {
          try {
            vid.pause();
          } catch {
            // ignore
          }
        }
        document.body.style.overflow = originalOverflow || "";
        hasPlayedHomeLoader = true;
        setDismissed(true);
      }, 1250);
    };

    const tick = () => {
      const elapsed = performance.now() - startTime;
      const norm = clamp(elapsed / 1800, 0, 1);
      const progress = norm >= 1 ? 1 : gaussianCdf(norm);

      loaderRef.current?.style.setProperty("--progress", progress.toString());
      setProgressText(`${Math.ceil(100 * progress)}%`);

      if (elapsed >= 1950) {
        finishLoading();
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    const fallbackTimer = setTimeout(finishLoading, 3000);

    return () => {
      cancelAnimationFrame(rafRef.current);
      clearTimeout(fallbackTimer);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (hideTimer) clearTimeout(hideTimer);
      window.removeEventListener("resize", updateHoleRatio);
      document.body.style.overflow = originalOverflow || "";
    };
  }, [updateHoleRatio, isHomePage, dismissed]);

  if (!isHomePage || dismissed) return null;

  return (
    <div
      className="vero-loader"
      ref={loaderRef}
      id="root-layout-loader"
      aria-hidden="true"
      suppressHydrationWarning
    >
      <video
        className="vero-loader-video"
        src={media.videoSrc}
        poster={media.posterSrc}
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="vero-loader-container">
        <div className="vero-loader-top">
          <p>{loader.topLine1}</p>
          <p>
            <em>{loader.topLine2Em}</em> {loader.topLine2Rest}
          </p>
        </div>
        <div className="vero-loader-bottom">
          <p>{loader.bottomLine1}</p>
          <p>
            {loader.bottomLine2Rest} <em>{loader.bottomLine2Em}</em>
          </p>
        </div>
        <div className="vero-loader-progress">
          <span className="vero-loader-indicator mono">{progressText}</span>
        </div>
      </div>
    </div>
  );
}
