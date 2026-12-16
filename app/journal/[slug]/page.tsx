import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CONTENT } from "../../../data/content";
import { Section } from "../../../components/Section";

export const dynamicParams = false;

export async function generateStaticParams() {
  return CONTENT.journal.posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = CONTENT.journal.posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${CONTENT.site.name} · ${post.title}`,
    description: post.excerpt,
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = CONTENT.journal.posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const { uiLabels, journal, nav } = CONTENT;

  return (
    <main id="main" tabIndex={-1}>
      <Section surface="hero" className="page-hero">
        <div className="wrap" style={{ display: "grid", gap: "20px" }}>
          <Link href="/journal" className="mono back-link" style={{ width: "fit-content" }}>
            {uiLabels.backToJournal}
          </Link>

          <p className="mono">
            {post.category} · {post.date}
          </p>

          <h1 className="display page-hero-title">{post.title}</h1>

          <p className="page-hero-lede" style={{ fontWeight: 600, color: "var(--paper)" }}>
            {post.standfirst}
          </p>

          <p className="mono" style={{ color: "var(--muted-night)" }}>
            {journal.bylinePrefix} · {post.date.toUpperCase()} · {post.n}
          </p>
        </div>
      </Section>

      <Section surface="body" className="section-pad">
        <div className="wrap" style={{ display: "grid", gap: "24px" }}>
          <div className="article-body">
          {post.body.slice(0, 2).map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <blockquote className="article-quote">
            <p>&ldquo;{post.pullQuote}&rdquo;</p>
          </blockquote>
          {post.body.slice(2).map((para, i) => (
            <p key={i + 2}>{para}</p>
          ))}
        </div>

        <div
          style={{
            marginTop: "24px",
            paddingTop: "28px",
            borderTop: "1px solid var(--line-paper)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          <p className="display" style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.8rem)" }}>
            {uiLabels.articleCtaHeading}
          </p>
          <Link href={nav.ctaHref} className="btn">
            {nav.ctaLabel} <span aria-hidden="true">↗</span>
          </Link>
          </div>
        </div>
      </Section>
    </main>
  );
}
