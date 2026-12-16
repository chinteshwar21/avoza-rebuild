import type { Metadata } from "next";
import { CONTENT } from "../../data/content";
import PageHero from "../../components/PageHero";
import TeamHomeSection from "../../components/TeamHomeSection";
import ContactSection from "../../components/ContactSection";
import { Section } from "../../components/Section";

const seo = CONTENT.seo.find((s) => s.route === "/about") ?? CONTENT.seo[0];

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
};

export default function AboutPage() {
  const { team, studio, uiLabels, site } = CONTENT;

  return (
    <main id="main" tabIndex={-1}>
      <PageHero
        eyebrow={team.aboutHero.eyebrow}
        title={team.aboutHero.title}
        lede={studio.lede}
        kickerRight={site.location}
      />

      <Section surface="body" className="section-pad" aria-labelledby="studio-caps-title">
        <div className="wrap">
          <header className="sec-head">
            <div>
              <p className="sec-kicker mono">
                <span className="sec-dot" aria-hidden="true" />
                <span>{uiLabels.studioCapabilitiesLabel}</span>
              </p>
              <h2 id="studio-caps-title" className="sec-title">
                {team.sectionTitle}
              </h2>
            </div>
            <span className="mono">{site.est}</span>
          </header>

          <dl className="meta-table" style={{ marginTop: 0 }}>
            {studio.capabilities.map((cap) => (
              <div key={cap.name} className="meta-cell">
                <dt className="display" style={{ fontSize: "1.15rem" }}>
                  {cap.name}
                </dt>
                <dd className="mono" style={{ marginTop: "8px", color: "var(--muted-paper)" }}>
                  {cap.items}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mono" style={{ marginTop: "24px", color: "var(--muted-paper)" }}>
            <strong>{uiLabels.studioBuiltForLabel}:</strong> {studio.builtFor}
          </p>
        </div>
      </Section>

      <TeamHomeSection />
      <ContactSection />
    </main>
  );
}
