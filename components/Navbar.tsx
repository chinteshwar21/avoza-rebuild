"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { CONTENT } from "../data/content";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname() || "/";

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="navbar">
      <div className="wrap navbar-inner">
        <Link
          href="/#hero"
          className="navbar-brand"
          aria-label={`${CONTENT.site.name} — ${CONTENT.site.type}`}
          onClick={(e) => {
            setMenuOpen(false);
            if (pathname === "/") {
              e.preventDefault();
              const hero = document.getElementById("hero");
              if (hero) {
                hero.scrollIntoView({ behavior: "smooth", block: "start" });
              } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }
          }}
        >
          <Image
            src={CONTENT.site.assets.logoMarkInk}
            alt={CONTENT.site.name}
            width={76}
            height={54}
            className="navbar-brand-mark"
            priority
          />
          <span className="navbar-brand-text display">{CONTENT.site.name}</span>
        </Link>

        <nav className="navbar-links" aria-label="Primary navigation">
          {CONTENT.nav.desktopLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="navbar-link"
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="navbar-actions">
          <Link href={CONTENT.nav.ctaHref} className="btn navbar-cta">
            {CONTENT.nav.ctaLabel} <span aria-hidden="true">↗</span>
          </Link>
          <button
            type="button"
            className="navbar-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "✕" : "MENU"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="mobile-drawer"
          aria-label="Mobile navigation"
        >
          {CONTENT.nav.desktopLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="mobile-drawer-link"
              onClick={() => setMenuOpen(false)}
            >
              <span>{item.label}</span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
          <Link
            href={CONTENT.nav.ctaHref}
            className="mobile-drawer-link"
            onClick={() => setMenuOpen(false)}
          >
            <span>{CONTENT.nav.ctaLabel}</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      )}
    </header>
  );
}
