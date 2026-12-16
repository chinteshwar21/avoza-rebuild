import Image from "next/image";
import Link from "next/link";
import { CONTENT } from "../data/content";
import { Section } from "./Section";

export default function AboutStatsSection() {
  const { aboutUsSection, proof, workSection, site } = CONTENT;
  const honestStats = proof.stats.filter((s) => s.status === "LIVE");

  return (
    <Section
      surface="body"
      id="about-overview"
      className="section-pad"
      aria-labelledby="heading-about-stats"
    >
      <div className="wrap">
        <div className="about-top-grid">
          <div>
            <p className="sec-kicker mono">
              <span className="sec-dot" aria-hidden="true" />
              <span>{aboutUsSection.label}</span>
            </p>
            <h2 id="heading-about-stats" className="display about-big-title">
              {aboutUsSection.title}
            </h2>
          </div>

          <div className="about-right-stack">
            <p className="about-strapline">{aboutUsSection.lede}</p>

            <div className="about-marks-strip">
              <Image
                src={site.assets.logoMarkInk}
                alt={site.name}
                width={56}
                height={40}
                className="about-mark-item"
              />
              {workSection.projects.map((p) => (
                <Image
                  key={p.slug}
                  src={p.logoThumbSrc}
                  alt={p.logoThumbAlt}
                  width={56}
                  height={40}
                  className="about-mark-item"
                />
              ))}
            </div>

            <Link href={aboutUsSection.ctaHref} className="btn-dot">
              <span className="btn-dot-fill" aria-hidden="true" />
              <span className="btn-dot-label">{aboutUsSection.ctaLabel}</span>
              <span className="btn-dot-circle" aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>
        </div>

        <div className="stats-2-grid">
          {honestStats.map((stat) => (
            <article key={stat.label} className="stat-card">
              <span className="display stat-value">
                {stat.value}
                {stat.suffix}
              </span>
              <div>
                <p className="mono stat-label">{stat.label}</p>
                <p className="stat-note">{stat.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
