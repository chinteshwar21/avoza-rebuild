import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AVOZA2_PROJECTS } from "../../data/avoza2Projects";
import { CONTENT } from "../../data/content";
import { Section } from "../../components/Section";

const seo = CONTENT.seo.find((s) => s.route === "/work") ?? CONTENT.seo[0];

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
};

export default function WorkPage() {
  return (
    <main id="main" tabIndex={-1}>
      <Section surface="hero" className="avoza2-work-page-hero" aria-labelledby="work-page-heading">
        <div className="avoza2-work-page-wrap">
          <header className="avoza2-work-page-head">
            <div className="avoza2-work-page-title-col">
              <h1 id="work-page-heading" className="avoza2-work-page-h1">
                Work.
              </h1>
              <p className="avoza2-work-page-sub">
                A curated collection of bold brands and websites, built to
                inspire, connect, and perform.
              </p>
            </div>
            <p className="avoza2-work-page-years">2020-2025</p>
          </header>
        </div>
      </Section>

      <Section surface="body" className="avoza2-work-page-sec" aria-label="Selected projects">
        <div className="avoza2-work-page-wrap">
          <div className="avoza2-work2-grid">
            {AVOZA2_PROJECTS.map((project, idx) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="avoza2-work2-card"
                data-cursor="VIEW"
              >
                <div className="avoza2-work2-media">
                  <div className="avoza2-work2-zoom">
                    <Image
                      src={project.heroImage.src}
                      alt={project.heroImage.alt}
                      width={project.heroImage.width}
                      height={project.heroImage.height}
                      sizes="(min-width: 1200px) 540px, calc(100vw - 40px)"
                      priority={idx < 2}
                      className="avoza2-work2-img"
                    />
                  </div>
                  {project.featured && (
                    <span className="avoza2-work2-badge">FEATURED</span>
                  )}
                </div>

                <div className="avoza2-work2-footer">
                  <div className="avoza2-work2-info">
                    <h2 className="avoza2-work2-title">{project.title}</h2>
                    <p className="avoza2-work2-cat">{project.category}</p>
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
    </main>
  );
}
