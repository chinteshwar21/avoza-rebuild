import Image from "next/image";
import Link from "next/link";
import { CONTENT } from "../data/content";
import { Section } from "../components/Section";

export default function NotFound() {
  const { notFound } = CONTENT;

  return (
    <Section as="main" id="main" tabIndex={-1} surface="hero" className="section-pad">
      <div className="wrap" style={{ display: "grid", gap: "24px", justifyItems: "start" }}>
        <Image
          src={notFound.markSrc}
          alt={notFound.markAlt}
          width={120}
          height={86}
        />
        <p className="mono">{notFound.code}</p>
        <h1 className="display sec-title">{notFound.title}</h1>
        <Link href={notFound.backHref} className="btn btn-paper">
          {notFound.backLabel} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </Section>
  );
}
