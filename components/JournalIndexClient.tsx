"use client";

import { useState } from "react";
import Link from "next/link";
import { CONTENT } from "../data/content";
import { Section } from "./Section";

export default function JournalIndexClient() {
  const { journal, uiLabels } = CONTENT;
  const categories = [
    uiLabels.allCategoriesLabel,
    ...Array.from(new Set(journal.posts.map((p) => p.category))),
  ];
  const [selectedCat, setSelectedCat] = useState<string>(uiLabels.allCategoriesLabel);

  const visiblePosts =
    selectedCat === uiLabels.allCategoriesLabel
      ? journal.posts
      : journal.posts.filter((p) => p.category === selectedCat);

  const countFor = (cat: string) =>
    cat === uiLabels.allCategoriesLabel
      ? journal.posts.length
      : journal.posts.filter((p) => p.category === cat).length;

  return (
    <main id="main" tabIndex={-1}>
      <Section surface="hero" className="page-hero">
        <div className="wrap">
          <Link href="/" className="mono back-link">
            {uiLabels.backHome}
          </Link>

          <h1 className="display page-hero-title">{journal.pageTitle}</h1>
        </div>
      </Section>

      <Section surface="body" className="section-pad">
        <div className="wrap">
          <div
            className="chips-wrap"
            role="group"
            aria-label={journal.teaserLabel}
            style={{ marginBottom: "28px" }}
          >
          {categories.map((cat) => {
            const active = selectedCat === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCat(cat)}
                className="chip"
                style={{
                  borderColor: active ? "var(--crimson)" : "var(--line-paper)",
                  background: active ? "var(--crimson)" : "var(--white)",
                  color: active ? "var(--white)" : "var(--ink)",
                }}
              >
                {cat} ({countFor(cat)})
              </button>
            );
          })}
        </div>

        <div className="work-list">
          {visiblePosts.map((post) => (
            <Link
              key={post.slug}
              href={`/journal/${post.slug}`}
              className="journal-row"
              aria-label={`${post.title}: ${post.excerpt}`}
            >
              <span className="mono">[ {post.n} ]</span>
              <div>
                <h2 className="display" style={{ fontSize: "clamp(1.1rem, 2vw, 1.55rem)" }}>
                  {post.title}
                </h2>
                <p style={{ color: "var(--muted-paper)", marginTop: "6px" }}>
                  {post.excerpt}
                </p>
              </div>
              <span className="mono">{post.category}</span>
              <span className="mono">{post.date}</span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
          </div>
        </div>
      </Section>
    </main>
  );
}
