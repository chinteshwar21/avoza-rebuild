import Image from "next/image";
import Link from "next/link";
import { CONTENT } from "../data/content";

export default function Footer() {
  const { footer } = CONTENT;
  const repeats = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

  return (
    <footer className="footer surface-night" aria-label="Footer">
      <div className="foot-marquee" aria-hidden="true">
        <div className="foot-marquee-track">
          {[0, 1].map((half) => (
            <div key={half} className="hero-ticker-group">
              {repeats.map((i) => (
                <span key={i} className="hero-ticker-item">
                  <span>{footer.marqueeWord}</span>
                  <span className="hero-ticker-star">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="wrap foot-grid">
        <div>
          <Image
            src={footer.brandMarkSrc}
            alt={footer.wordmark}
            width={136}
            height={97}
            className="foot-brand-mark"
          />
          <p className="mono">{footer.wordmark}</p>
          {footer.descriptorLines.map((line) => (
            <p key={line} className="mono">
              {line}
            </p>
          ))}
        </div>

        {footer.columns.map((col) => (
          <div key={col.heading} className="foot-col">
            <p className="mono foot-heading">{col.heading}</p>
            {col.links.map((link) =>
              link.external ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              ) : link.href.startsWith("mailto:") ? (
                <a key={link.label} href={link.href}>
                  {link.label}
                </a>
              ) : (
                <Link key={link.label} href={link.href}>
                  {link.label}
                </Link>
              )
            )}
          </div>
        ))}
      </div>

      <div className="wrap foot-legal mono">
        <span>{footer.copyright}</span>
        <span>{footer.tagline}</span>
      </div>
    </footer>
  );
}
