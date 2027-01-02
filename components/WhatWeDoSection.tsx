"use client";

import Link from "next/link";
import { CONTENT } from "../data/content";
import { CardDeal, type DealCard } from "./CardDeal";

const SERVICE_PROJECT_LINKS: Record<string, { title: string; href: string }> = {
  "01": { title: "DAISY FASHION", href: "/work/daisy-fashion" },
  "02": { title: "ERAYA", href: "/work/eraya" },
  "03": { title: "TWEED", href: "/work/tweed" },
  "04": { title: "THE MANGO TREE", href: "/work/the-mango-tree" },
};

export default function WhatWeDoSection() {
  const { servicesSection, services } = CONTENT;

  const cards: DealCard[] = services.map((svc) => {
    const proj = SERVICE_PROJECT_LINKS[svc.num];
    return {
      label: `${svc.num} ${svc.title}: ${svc.tag} ${svc.desc}`,
      content: (
        <div className="card-deal-face-content">
          <div className="card-deal-face-inner">
            <div className="card-deal-face-top">
              <span className="mono card-deal-num">{svc.num}</span>
              <span className="mono card-deal-code">{svc.mediaCode}</span>
            </div>

            <div className="card-deal-face-mid">
              <h3 className="display card-deal-card-title">{svc.title}</h3>
              <p className="card-deal-card-tag">{svc.tag}</p>
            </div>

            <div className="card-deal-face-bot">
              <p className="card-deal-card-desc">{svc.desc}</p>
              {proj && (
                <Link href={proj.href} className="mono card-deal-card-link">
                  <span>See {proj.title}</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      ),
    };
  });

  return (
    <CardDeal
      id="what-we-do"
      ariaLabelledBy="heading-what-we-do"
      cards={cards}
      columns={2}
      aspect={0.58}
      radius={24}
      length={2.4}
      tint="#e70000"
      tintInk="#ffffff"
      curl={100}
    >
      <div className="card-deal-bg" aria-hidden="true" />
      <div className="card-deal-bloom-wrap" aria-hidden="true">
        <div className="card-deal-bloom" />
      </div>

      <div className="card-deal-hero">
        <div className="card-deal-hero-inner">
          <p className="sec-kicker mono card-deal-kicker">
            <span className="sec-dot" aria-hidden="true" />
            <span>{servicesSection.label}</span>
          </p>
          <h2 id="heading-what-we-do" className="display card-deal-heading">
            {servicesSection.title}
          </h2>
        </div>
      </div>
    </CardDeal>
  );
}
