import { Section } from "./Section";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  lede?: string;
  tone?: "paper" | "night";
  kickerRight?: string;
}

export default function PageHero({
  eyebrow,
  title,
  lede,
  kickerRight,
}: PageHeroProps) {
  return (
    <Section as="header" surface="hero" className="page-hero">
      <div className="wrap" style={{ position: "relative", zIndex: 2 }}>
        <div
          className="mono"
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <span className="sec-kicker">
            <span className="sec-dot" aria-hidden="true" />
            <span>{eyebrow}</span>
          </span>
          {kickerRight && <span>{kickerRight}</span>}
        </div>
        <h1 className="display page-hero-title">{title}</h1>
        {lede && <p className="page-hero-lede">{lede}</p>}
      </div>
    </Section>
  );
}
