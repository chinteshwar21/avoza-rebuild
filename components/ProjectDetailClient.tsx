"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Avoza2Project } from "../data/avoza2Projects";
import { Section } from "./Section";

interface ProjectDetailClientProps {
  project: Avoza2Project;
  related: readonly Avoza2Project[];
}

export default function ProjectDetailClient({
  project,
  related,
}: ProjectDetailClientProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const allPhotos = [project.heroImage, ...project.gallery];

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIdx(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIdx((prev) =>
          prev === null ? 0 : (prev + 1) % allPhotos.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null ? 0 : (prev - 1 + allPhotos.length) % allPhotos.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, allPhotos.length]);

  const currentAsset = lightboxIdx !== null ? allPhotos[lightboxIdx] : null;

  return (
    <main id="main" tabIndex={-1}>
      {/* Header + Hero Image (Avoza-2 1:1 style) */}
      <Section surface="hero" className="avoza2-detail-hero" aria-labelledby="proj-title">
        <div className="avoza2-detail-wrap">
          <div className="avoza2-detail-header">
            <div className="avoza2-detail-title-col">
              <div className="avoza2-detail-heading-stack">
                <h1 id="proj-title" className="avoza2-detail-h1">
                  {project.title}
                </h1>
                <p className="avoza2-detail-sub">{project.subtitle}</p>
              </div>
              <Link
                href="/#contact"
                className="btn-dot avoza2-btn-primary"
              >
                <span className="btn-dot-fill" aria-hidden="true" />
                <span className="btn-dot-label">Start a project</span>
                <span className="btn-dot-circle" aria-hidden="true">
                  ↗
                </span>
              </Link>
            </div>

            <dl className="avoza2-detail-meta">
              <div className="avoza2-detail-meta-item">
                <dt className="avoza2-detail-meta-label">Client</dt>
                <dd className="avoza2-detail-meta-val">{project.client}</dd>
              </div>
              <div className="avoza2-detail-meta-item">
                <dt className="avoza2-detail-meta-label">Category</dt>
                <dd className="avoza2-detail-meta-val">{project.category}</dd>
              </div>
              <div className="avoza2-detail-meta-item">
                <dt className="avoza2-detail-meta-label">Date</dt>
                <dd className="avoza2-detail-meta-val">{project.date}</dd>
              </div>
            </dl>
          </div>

          <button
            type="button"
            onClick={() => setLightboxIdx(0)}
            className="avoza2-detail-thumb"
            data-cursor="ZOOM"
            aria-label={`Zoom ${project.heroImage.alt}`}
          >
            <Image
              src={project.heroImage.src}
              alt={project.heroImage.alt}
              width={project.heroImage.width}
              height={project.heroImage.height}
              sizes="(min-width: 1200px) min(100vw - 40px, 1120px), calc(100vw - 40px)"
              priority
              className="avoza2-detail-img"
            />
          </button>
        </div>
      </Section>

      {/* Narrative + Gallery (Background & Solution) */}
      <Section surface="body" className="avoza2-detail-body" aria-label={`${project.title} story`}>
        <div className="avoza2-detail-sections">
          <div className="avoza2-detail-block">
            <div className="avoza2-detail-copy-col">
              <h2 className="avoza2-detail-kicker">BACKGROUND</h2>
              {project.background.split("\n\n").map((para, idx) => (
                <p key={idx} className="avoza2-detail-copy">
                  {para}
                </p>
              ))}
              {project.metricsCallout && (
                <div className="avoza2-detail-callout">
                  <p className="avoza2-detail-callout-val">
                    {project.metricsCallout.value}{" "}
                    <span>· {project.metricsCallout.timeframe}</span>
                  </p>
                  <p className="avoza2-detail-callout-note">
                    {project.metricsCallout.disclaimer}
                  </p>
                </div>
              )}
            </div>

            {project.galleryLayout === "diptych-story" ? (
              <div className="avoza2-detail-diptych">
                {[0, 1].map((gIdx) => {
                  const img = project.gallery[gIdx];
                  return (
                    <figure key={img.src} className="avoza2-detail-plate">
                      <button
                        type="button"
                        onClick={() => setLightboxIdx(gIdx + 1)}
                        className="avoza2-detail-frame avoza2-detail-frame-plate"
                        aria-label={`Zoom ${img.alt}`}
                      >
                        <Image
                          src={img.src}
                          alt={img.alt}
                          width={img.width}
                          height={img.height}
                          sizes="(min-width: 810px) 540px, calc(100vw - 40px)"
                          className="avoza2-detail-img"
                        />
                      </button>
                      {img.note && (
                        <figcaption className="avoza2-detail-plate-cap">
                          <span className="mono avoza2-detail-split-kicker">
                            {img.note.kicker}
                          </span>
                          <h3 className="display avoza2-detail-plate-title">
                            {img.note.heading}
                          </h3>
                          <p className="avoza2-detail-copy">{img.note.body}</p>
                        </figcaption>
                      )}
                    </figure>
                  );
                })}
              </div>
            ) : project.galleryLayout === "documentary-grid" ? (
              <div className="avoza2-detail-img-pair">
                <button
                  type="button"
                  onClick={() => setLightboxIdx(1)}
                  className="avoza2-detail-frame avoza2-detail-frame-full"
                  aria-label={`Zoom ${project.gallery[0].alt}`}
                >
                  <Image
                    src={project.gallery[0].src}
                    alt={project.gallery[0].alt}
                    width={project.gallery[0].width}
                    height={project.gallery[0].height}
                    sizes="(min-width: 1200px) 1120px, calc(100vw - 40px)"
                    className="avoza2-detail-img"
                  />
                </button>
                <div className="avoza2-detail-diptych">
                  {[1, 2].map((gIdx) => {
                    const img = project.gallery[gIdx];
                    return (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setLightboxIdx(gIdx + 1)}
                        className="avoza2-detail-frame avoza2-detail-frame-plate"
                        aria-label={`Zoom ${img.alt}`}
                      >
                        <Image
                          src={img.src}
                          alt={img.alt}
                          width={img.width}
                          height={img.height}
                          sizes="(min-width: 810px) 540px, calc(100vw - 40px)"
                          className="avoza2-detail-img"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : project.galleryLayout === "lookbook-plates" ? (
              <div className="avoza2-detail-diptych">
                {[0, 1].map((gIdx) => {
                  const img = project.gallery[gIdx];
                  return (
                    <figure key={img.src} className="avoza2-detail-plate">
                      <button
                        type="button"
                        onClick={() => setLightboxIdx(gIdx + 1)}
                        className="avoza2-detail-frame avoza2-detail-frame-plate"
                        aria-label={`Zoom ${img.alt}`}
                      >
                        <Image
                          src={img.src}
                          alt={img.alt}
                          width={img.width}
                          height={img.height}
                          sizes="(min-width: 810px) 540px, calc(100vw - 40px)"
                          className="avoza2-detail-img"
                        />
                      </button>
                      {img.note && (
                        <figcaption className="avoza2-detail-plate-cap">
                          <span className="mono avoza2-detail-split-kicker">
                            {img.note.kicker}
                          </span>
                          <h3 className="display avoza2-detail-plate-title">
                            {img.note.heading}
                          </h3>
                          <p className="avoza2-detail-copy">{img.note.body}</p>
                        </figcaption>
                      )}
                    </figure>
                  );
                })}
              </div>
            ) : (
              <div className="avoza2-detail-img-pair">
                {[0, 1].map((gIdx) => {
                  const img = project.gallery[gIdx];
                  const isSplit = Boolean(img.note);
                  const isLandscape = img.width > img.height;
                  if (isSplit && img.note) {
                    return (
                      <div
                        key={img.src}
                        className={`avoza2-detail-split ${gIdx % 2 === 1 ? "is-reversed" : ""}`}
                      >
                        <button
                          type="button"
                          onClick={() => setLightboxIdx(gIdx + 1)}
                          className="avoza2-detail-frame avoza2-detail-frame-split"
                          aria-label={`Zoom ${img.alt}`}
                        >
                          <Image
                            src={img.src}
                            alt={img.alt}
                            width={img.width}
                            height={img.height}
                            sizes="(min-width: 810px) 540px, calc(100vw - 40px)"
                            className="avoza2-detail-img"
                          />
                        </button>
                        <aside className="avoza2-detail-split-copy">
                          <span className="mono avoza2-detail-split-kicker">
                            {img.note.kicker}
                          </span>
                          <h3 className="display avoza2-detail-split-title">
                            {img.note.heading}
                          </h3>
                          <p className="avoza2-detail-copy">{img.note.body}</p>
                        </aside>
                      </div>
                    );
                  }
                  return (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setLightboxIdx(gIdx + 1)}
                      className={`avoza2-detail-frame ${isLandscape ? "avoza2-detail-frame-full" : ""}`}
                      aria-label={`Zoom ${img.alt}`}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        width={img.width}
                        height={img.height}
                        sizes="(min-width: 1200px) 1120px, calc(100vw - 40px)"
                        className="avoza2-detail-img"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="avoza2-detail-block">
            <div className="avoza2-detail-copy-col">
              <h2 className="avoza2-detail-kicker">SOLUTION</h2>
              {project.solution.split("\n\n").map((para, idx) => (
                <p key={idx} className="avoza2-detail-copy">
                  {para}
                </p>
              ))}
            </div>

            {project.galleryLayout === "lookbook-plates" ? (
              <div className="avoza2-detail-diptych">
                {[2, 3].map((gIdx) => {
                  const img = project.gallery[gIdx];
                  return (
                    <figure key={img.src} className="avoza2-detail-plate">
                      <button
                        type="button"
                        onClick={() => setLightboxIdx(gIdx + 1)}
                        className="avoza2-detail-frame avoza2-detail-frame-plate"
                        aria-label={`Zoom ${img.alt}`}
                      >
                        <Image
                          src={img.src}
                          alt={img.alt}
                          width={img.width}
                          height={img.height}
                          sizes="(min-width: 810px) 540px, calc(100vw - 40px)"
                          className="avoza2-detail-img"
                        />
                      </button>
                      {img.note && (
                        <figcaption className="avoza2-detail-plate-cap">
                          <span className="mono avoza2-detail-split-kicker">
                            {img.note.kicker}
                          </span>
                          <h3 className="display avoza2-detail-plate-title">
                            {img.note.heading}
                          </h3>
                          <p className="avoza2-detail-copy">{img.note.body}</p>
                        </figcaption>
                      )}
                    </figure>
                  );
                })}
              </div>
            ) : project.galleryLayout === "documentary-grid" ? (
              <div className="avoza2-detail-img-pair">
                {project.gallery[3].note ? (
                  <div className="avoza2-detail-split">
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(4)}
                      className="avoza2-detail-frame avoza2-detail-frame-split"
                      aria-label={`Zoom ${project.gallery[3].alt}`}
                    >
                      <Image
                        src={project.gallery[3].src}
                        alt={project.gallery[3].alt}
                        width={project.gallery[3].width}
                        height={project.gallery[3].height}
                        sizes="(min-width: 810px) 540px, calc(100vw - 40px)"
                        className="avoza2-detail-img"
                      />
                    </button>
                    <aside className="avoza2-detail-split-copy">
                      <span className="mono avoza2-detail-split-kicker">
                        {project.gallery[3].note.kicker}
                      </span>
                      <h3 className="display avoza2-detail-split-title">
                        {project.gallery[3].note.heading}
                      </h3>
                      <p className="avoza2-detail-copy">
                        {project.gallery[3].note.body}
                      </p>
                    </aside>
                  </div>
                ) : null}
              </div>
            ) : (
              <div className="avoza2-detail-img-pair">
                {[2, 3].map((gIdx) => {
                  const img = project.gallery[gIdx];
                  const isSplit = Boolean(img.note);
                  const isLandscape = img.width > img.height;
                  if (isSplit && img.note) {
                    return (
                      <div
                        key={img.src}
                        className={`avoza2-detail-split ${gIdx % 2 === 1 ? "is-reversed" : ""}`}
                      >
                        <button
                          type="button"
                          onClick={() => setLightboxIdx(gIdx + 1)}
                          className="avoza2-detail-frame avoza2-detail-frame-split"
                          aria-label={`Zoom ${img.alt}`}
                        >
                          <Image
                            src={img.src}
                            alt={img.alt}
                            width={img.width}
                            height={img.height}
                            sizes="(min-width: 810px) 540px, calc(100vw - 40px)"
                            className="avoza2-detail-img"
                          />
                        </button>
                        <aside className="avoza2-detail-split-copy">
                          <span className="mono avoza2-detail-split-kicker">
                            {img.note.kicker}
                          </span>
                          <h3 className="display avoza2-detail-split-title">
                            {img.note.heading}
                          </h3>
                          <p className="avoza2-detail-copy">{img.note.body}</p>
                        </aside>
                      </div>
                    );
                  }
                  return (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setLightboxIdx(gIdx + 1)}
                      className={`avoza2-detail-frame ${isLandscape ? "avoza2-detail-frame-full" : ""}`}
                      aria-label={`Zoom ${img.alt}`}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        width={img.width}
                        height={img.height}
                        sizes="(min-width: 1200px) 1120px, calc(100vw - 40px)"
                        className="avoza2-detail-img"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* More Work */}
      <Section surface="body" className="avoza2-more-work surface-rule" aria-labelledby="proj-more-title">
        <div className="avoza2-more-wrap">
          <h2 id="proj-more-title" className="avoza2-more-heading">
            More Work
          </h2>
          <div className="avoza2-work2-grid">
            {related.map((other) => (
              <Link
                key={other.slug}
                href={`/work/${other.slug}`}
                className="avoza2-work2-card"
              >
                <div className="avoza2-work2-media">
                  <div className="avoza2-work2-zoom">
                    <Image
                      src={other.heroImage.src}
                      alt={other.heroImage.alt}
                      width={other.heroImage.width}
                      height={other.heroImage.height}
                      sizes="(min-width: 1200px) 540px, calc(100vw - 40px)"
                      className="avoza2-work2-img"
                    />
                  </div>
                  {other.featured && (
                    <span className="avoza2-work2-badge">FEATURED</span>
                  )}
                </div>

                <div className="avoza2-work2-footer">
                  <div className="avoza2-work2-info">
                    <h3 className="avoza2-work2-title">{other.title}</h3>
                    <p className="avoza2-work2-cat">{other.category}</p>
                  </div>
                  <svg
                    className="avoza2-work2-arrow-svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="M13 6l6 6-6 6" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {currentAsset && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={currentAsset.alt}
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="lightbox-inner"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lightbox-bar mono">
              <span>
                {String((lightboxIdx ?? 0) + 1).padStart(2, "0")} /{" "}
                {String(allPhotos.length).padStart(2, "0")} — {currentAsset.alt}
              </span>
              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  type="button"
                  className="btn-paper btn"
                  onClick={() =>
                    setLightboxIdx((prev) =>
                      prev === null
                        ? 0
                        : (prev - 1 + allPhotos.length) % allPhotos.length
                    )
                  }
                >
                  ←
                </button>
                <button
                  type="button"
                  className="btn-paper btn"
                  onClick={() =>
                    setLightboxIdx((prev) =>
                      prev === null ? 0 : (prev + 1) % allPhotos.length
                    )
                  }
                >
                  →
                </button>
                <button
                  type="button"
                  className="btn-paper btn"
                  onClick={() => setLightboxIdx(null)}
                >
                  ✕
                </button>
              </div>
            </div>
            <Image
              src={currentAsset.src}
              alt={currentAsset.alt}
              width={currentAsset.width}
              height={currentAsset.height}
              className="lightbox-img"
            />
          </div>
        </div>
      )}
    </main>
  );
}
