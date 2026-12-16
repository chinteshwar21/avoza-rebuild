import Image from "next/image";
import Link from "next/link";
import { AVOZA2_FLASH_IMAGES, AVOZA2_PROJECTS } from "../data/avoza2Projects";
import { Section } from "./Section";

export default function SelectedWorkSection() {
  const homeProjects = AVOZA2_PROJECTS.filter((p) => p.showOnHome);

  return (
    <Section
      surface="panel"
      id="work"
      panelClassName="avoza2-work-sec"
      aria-labelledby="heading-selected-work"
    >
      <div className="avoza2-work-inner">
        <div className="avoza2-work-title-row">
          <h2 id="heading-selected-work" className="avoza2-work-heading">
            SELECTED WORK
          </h2>
        </div>

        <div className="avoza2-gojett-grid">
          {homeProjects.map((proj) => {
            const slotClass =
              proj.homeSlot === "full"
                ? "avoza2-gojett-slot avoza2-gojett-full"
                : "avoza2-gojett-slot avoza2-gojett-half";
            return (
              <div key={proj.slug} className={slotClass}>
                <Link
                  href={`/work/${proj.slug}`}
                  className="avoza2-gojett-card"
                  data-cursor="VIEW"
                  aria-label={`${proj.homeDisplayTitle || proj.title} — ${proj.year} ${proj.category}`}
                >
                  <div className="avoza2-gojett-media">
                    <Image
                      src={proj.heroImage.src}
                      alt={proj.heroImage.alt}
                      width={proj.heroImage.width}
                      height={proj.heroImage.height}
                      sizes={
                        proj.homeSlot === "full"
                          ? "(max-width: 809px) 100vw, 90vw"
                          : "(max-width: 809px) 100vw, 45vw"
                      }
                      className="avoza2-gojett-img"
                    />
                  </div>

                  <div className="avoza2-gojett-caption">
                    <div className="avoza2-gojett-sticky">
                      <h3 className="avoza2-gojett-card-title">
                        {proj.homeDisplayTitle || proj.title}
                      </h3>
                      <div className="avoza2-gojett-meta">
                        <p className="avoza2-gojett-outcome">
                          {proj.oneLineOutcome}
                        </p>
                        <div className="avoza2-gojett-meta-row">
                          <span>{proj.year}</span>
                          <span aria-hidden="true">▪</span>
                          <span>{proj.category}</span>
                          <span className="avoza2-gojett-view">
                            View project <span aria-hidden="true">↗</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}

          <div className="avoza2-flash-band-wrap">
            <Link
              href="/work"
              className="avoza2-flash-band"
              aria-label="View all 04 projects"
            >
              <div className="avoza2-flash-images" aria-hidden="true">
                {AVOZA2_FLASH_IMAGES.map((src, idx) => (
                  <div key={`${src}-${idx}`} className="avoza2-flash-frame">
                    <Image
                      src={src}
                      alt=""
                      width={600}
                      height={400}
                      sizes="10vw"
                      className="avoza2-flash-img"
                    />
                  </div>
                ))}
              </div>
              <div className="avoza2-flash-scrim" aria-hidden="true" />
              <div className="avoza2-flash-content">
                <span className="avoza2-flash-label">View all projects</span>
                <span className="avoza2-flash-side">
                  <span className="avoza2-flash-count">04 projects</span>
                  <span className="avoza2-flash-arrow" aria-hidden="true">
                    ↗
                  </span>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
