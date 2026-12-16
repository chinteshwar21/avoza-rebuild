import type { Metadata } from "next";
import Link from "next/link";
import { CONTENT } from "../../data/content";
import WhatWeDoSection from "../../components/WhatWeDoSection";
import EngagementSection from "../../components/EngagementSection";
import ContactSection from "../../components/ContactSection";
import { Section } from "../../components/Section";

const seo = CONTENT.seo.find((s) => s.route === "/services") ?? CONTENT.seo[0];

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
};

const ALL_AVOZA_SERVICES: readonly { num: string; name: string; group: string }[] = [
  { num: "01", name: "Branding", group: "Brand & Creative" },
  { num: "02", name: "Rebranding", group: "Brand & Creative" },
  { num: "03", name: "Brand identity and growth", group: "Brand & Creative" },
  { num: "04", name: "Graphical designing", group: "Brand & Creative" },
  { num: "05", name: "Performance marketing", group: "Growth & Strategy" },
  { num: "06", name: "Lead generation", group: "Growth & Strategy" },
  { num: "07", name: "Marketing analysis", group: "Growth & Strategy" },
  { num: "08", name: "Strategies", group: "Growth & Strategy" },
  { num: "09", name: "Media negotiation", group: "Growth & Strategy" },
  { num: "10", name: "Social media", group: "Content & Production" },
  { num: "11", name: "Studio house", group: "Content & Production" },
  { num: "12", name: "Ecom shoots", group: "Content & Production" },
  { num: "13", name: "Commercial shoots", group: "Content & Production" },
  { num: "14", name: "Website Design & Development", group: "Web & Commerce" },
  { num: "15", name: "Landing Pages & Sales Funnels", group: "Web & Commerce" },
  { num: "16", name: "E-commerce Website Setup", group: "Web & Commerce" },
  { num: "17", name: "WhatsApp Automation", group: "Automation & CRM" },
  { num: "18", name: "CRM & Lead Follow-up Automation", group: "Automation & CRM" },
  { num: "19", name: "Appointment Booking & Reminder Systems", group: "Automation & CRM" },
];

export default function ServicesPage() {
  const { processHomeSummary } = CONTENT;

  return (
    <main id="main" tabIndex={-1}>
      <WhatWeDoSection />

      <Section surface="body" id="all-services" className="section-pad surface-rule" aria-labelledby="heading-all-services">
        <div className="wrap">
          <header className="sec-head">
            <div>
              <p className="sec-kicker mono">
                <span className="sec-dot" aria-hidden="true" />
                <span>FULL CAPABILITIES</span>
              </p>
              <h2 id="heading-all-services" className="sec-title">
                ALL AVOZA SERVICES.
              </h2>
            </div>
            <span className="mono">19 CAPABILITIES</span>
          </header>

          <ol className="services-ledger-grid">
            {ALL_AVOZA_SERVICES.map((svc) => (
              <li key={svc.num} className="services-ledger-item">
                <span className="mono services-ledger-num">{svc.num}</span>
                <div>
                  <h3 className="services-ledger-name">{svc.name}</h3>
                  <span className="mono services-ledger-group">{svc.group}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <EngagementSection />

      <Section surface="body" className="section-pad surface-rule" aria-label={processHomeSummary.label}>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "20px" }}>
          <div>
            <p className="mono">{processHomeSummary.label}</p>
            <h2 className="display sec-title" style={{ marginTop: "8px" }}>{processHomeSummary.title}</h2>
          </div>
          <Link href={processHomeSummary.fullProcessHref} className="btn">
            {processHomeSummary.fullProcessLabel} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </Section>

      <ContactSection />
    </main>
  );
}
