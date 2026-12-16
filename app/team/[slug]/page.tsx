import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CONTENT } from "../../../data/content";
import { Section } from "../../../components/Section";

export const dynamicParams = false;

export async function generateStaticParams() {
  return CONTENT.team.members.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = CONTENT.team.members.find((m) => m.slug === slug);
  if (!member) return {};
  return {
    title: member.seo.title,
    description: member.seo.description,
  };
}

export default async function TeamMemberPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = CONTENT.team.members.find((m) => m.slug === slug);
  if (!member) notFound();

  const { uiLabels, team } = CONTENT;
  const others = team.members.filter((m) => m.slug !== slug);
  const repeatTicker = [...member.tickerItems, ...member.tickerItems];

  return (
    <main id="main" tabIndex={-1}>
      {/* Hero */}
      <Section surface="hero" className="page-hero" aria-labelledby="member-name-heading">
        <div className="wrap">
          <Link href="/about" className="mono back-link">
            {uiLabels.backToAbout}
          </Link>

          <div
            className="mono"
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "12px",
              marginBottom: "24px",
            }}
          >
            <span>{member.hero.stepLabel}</span>
            <span>{member.hero.locationLabel}</span>
          </div>

          <div className="member-hero-grid">
            <div style={{ display: "grid", gap: "18px" }}>
              <span className="mono team-role">{member.hero.jobBadge}</span>
              <h1
                className="display"
                style={{
                  fontSize: "clamp(1.65rem, 3.6vw, 3.1rem)",
                  lineHeight: 1.04,
                }}
              >
                {member.hero.manifestoLines.join(" ")}
              </h1>
              <div>
                <p className="mono" style={{ color: "var(--muted-night)" }}>
                  {member.hero.identityLabel}
                </p>
                <h2
                  id="member-name-heading"
                  className="display"
                  style={{ fontSize: "clamp(1.4rem, 2.5vw, 2.2rem)", marginTop: "6px" }}
                >
                  {member.name}
                </h2>
                <p className="mono" style={{ marginTop: "8px", color: "var(--muted-night)" }}>
                  {member.hero.disciplines.join(" / ")}
                </p>
              </div>
            </div>

            <div>
              <div className="member-portrait-box">
                {member.portrait.src && (
                  <Image
                    src={member.portrait.src}
                    alt={member.portrait.alt}
                    width={760}
                    height={836}
                    priority
                    className="member-portrait-img"
                  />
                )}
              </div>
              <p className="mono" style={{ marginTop: "10px", color: "var(--muted-night)" }}>
                {member.hero.photoLabel}
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Ticker */}
      <div data-surface="body" className="hero-ticker" aria-hidden="true">
        <div className="hero-ticker-track">
          {[0, 1].map((half) => (
            <div key={half} className="hero-ticker-group">
              {repeatTicker.map((item, idx) => (
                <span key={`${half}-${idx}`} className="hero-ticker-item">
                  <span>{item}</span>
                  <span className="hero-ticker-star">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Statement / Bio */}
      <Section surface="body" className="section-pad" aria-labelledby="member-stmt">
        <div className="wrap proc-phil-grid">
          <div>
            <p className="sec-kicker mono">
              <span className="sec-dot" aria-hidden="true" />
              <span>{member.statement.eyebrow}</span>
            </p>
            <h2 id="member-stmt" className="display proc-phil-head">
              {member.statement.headingLines.join(" ")}
            </h2>
          </div>
          <p style={{ fontSize: "1.05rem", color: "var(--muted-paper)" }}>
            {member.statement.bio}
          </p>
        </div>
      </Section>

      {/* Approach */}
      {member.approach.steps.length > 0 && (
        <Section surface="panel" panelClassName="section-pad" aria-labelledby="member-approach">
          <div className="wrap">
            <header className="sec-head">
              <div>
                <p className="sec-kicker mono">
                  <span className="sec-dot" aria-hidden="true" />
                  <span>{member.approach.eyebrow}</span>
                </p>
                <h2 id="member-approach" className="sec-title">
                  {member.approach.headingLines.join(" ")}
                </h2>
              </div>
              <span className="mono">{member.approach.counterLabel}</span>
            </header>

            <div className="steps-grid-3">
              {member.approach.steps.map((step) => (
                <article key={step.num} className="step-card">
                  <span className="mono svc-num" style={{ width: "fit-content" }}>
                    {step.num}
                  </span>
                  <h3 className="display" style={{ fontSize: "1.15rem" }}>
                    {step.title}
                  </h3>
                  <p style={{ color: "var(--muted-night)" }}>{step.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* Background */}
      <Section surface="body" className="section-pad surface-rule" aria-labelledby="member-bg">
        <div className="wrap proc-home-grid">
          <div style={{ display: "grid", gap: "18px" }}>
            <p className="sec-kicker mono" style={{ marginBottom: 0 }}>
              <span className="sec-dot" aria-hidden="true" />
              <span>{member.background.eyebrow}</span>
            </p>
            <h2 id="member-bg" className="display sec-title">
              {member.background.headingLines.join(" ")}
            </h2>
            {member.background.paragraphs.map((p, idx) => (
              <p key={idx} style={{ color: "var(--muted-paper)" }}>
                {p}
              </p>
            ))}
            {member.background.signoff && (
              <p className="mono">{member.background.signoff}</p>
            )}
          </div>

          <div style={{ display: "grid", gap: "16px" }}>
            <div className="meta-cell" style={{ borderTop: "1px solid var(--line-paper)", borderLeft: "1px solid var(--line-paper)" }}>
              <span className="display" style={{ fontSize: "3rem", lineHeight: 1 }}>
                {member.background.highlightNum}
              </span>
              <p className="mono" style={{ marginTop: "8px", color: "var(--muted-paper)" }}>
                {member.background.highlightNote}
              </p>
            </div>
            {member.background.stats.map((st) => (
              <div
                key={st.key}
                className="meta-cell"
                style={{ borderTop: "1px solid var(--line-paper)", borderLeft: "1px solid var(--line-paper)" }}
              >
                <p className="mono">{st.key}</p>
                <p style={{ marginTop: "6px" }}>{st.value}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Expertise + Education */}
      <Section surface="panel" panelClassName="section-pad" aria-labelledby="member-exp">
        <div className="wrap" style={{ display: "grid", gap: "48px" }}>
          <div>
            <header className="sec-head">
              <div>
                <p className="sec-kicker mono">
                  <span className="sec-dot" aria-hidden="true" />
                  <span>{member.expertise.eyebrow}</span>
                </p>
                <h2 id="member-exp" className="sec-title">
                  {member.expertise.heading}
                </h2>
              </div>
              <span className="mono">{member.expertise.counterLabel}</span>
            </header>

            <ul className="svc-items" style={{ borderTop: 0, paddingTop: 0 }}>
              {member.expertise.items.map((item) => (
                <li key={item} className="mono svc-item-pill">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="sec-kicker mono">
              <span className="sec-dot" aria-hidden="true" />
              <span>{member.education.eyebrow}</span>
            </p>
            <div className="steps-grid-3">
              {member.education.items.map((edu) => (
                <article key={edu.title} className="step-card">
                  <h3 className="display" style={{ fontSize: "1rem" }}>
                    {edu.title}
                  </h3>
                  <p style={{ color: "var(--muted-night)" }}>
                    {edu.institutionOrNote}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Philosophy */}
          <div style={{ paddingTop: "32px", borderTop: "1px solid var(--line-night)" }}>
            <div
              className="mono"
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "12px",
                marginBottom: "16px",
              }}
            >
              <span>{member.philosophy.eyebrow}</span>
              <span>{member.philosophy.northStarLabel}</span>
            </div>
            <p className="display sec-title">{member.philosophy.lines.join(" ")}</p>
            <p style={{ marginTop: "14px", color: "var(--muted-night)" }}>
              {member.philosophy.closingLine}{" "}
              <strong style={{ color: "var(--paper)" }}>
                {member.philosophy.closingStrong}
              </strong>
            </p>
          </div>
        </div>
      </Section>

      {/* Sibling Members */}
      <Section surface="body" className="section-pad" aria-label={uiLabels.teamMoreHeading}>
        <div className="wrap">
          <header className="sec-head">
            <div>
              <p className="sec-kicker mono">
                <span className="sec-dot" aria-hidden="true" />
                <span>{team.sectionLabel}</span>
              </p>
              <h2 className="sec-title">{uiLabels.teamMoreHeading}</h2>
            </div>
          </header>

          <div className="eng-grid">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={other.profilePath ?? `/team/${other.slug}`}
                className="eng-card"
              >
                <div>
                  <span className="mono work-badge">{other.role}</span>
                  <h3 className="display eng-name" style={{ marginTop: "12px" }}>
                    {other.name}
                  </h3>
                </div>
                <span className="mono">
                  {team.viewProfilePrefix} {other.name.split(" ")[0]} ↗
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Section>
    </main>
  );
}
