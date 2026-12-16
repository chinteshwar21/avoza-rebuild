import Image from "next/image";
import Link from "next/link";
import { CONTENT } from "../data/content";
import { Section } from "./Section";

export default function TeamHomeSection() {
  const { team } = CONTENT;

  return (
    <Section
      surface="panel"
      id="about"
      panelClassName="section-pad"
      aria-labelledby="heading-team"
    >
      <div className="wrap">
        <header className="sec-head">
          <div>
            <p className="sec-kicker mono">
              <span className="sec-dot" aria-hidden="true" />
              <span>{team.aboutHero.eyebrow}</span>
            </p>
            <h2 id="heading-team" className="sec-title">
              {team.sectionTitle}
            </h2>
            <p className="team-sub">{team.sectionSub}</p>
          </div>
          <Link href="/about" className="sec-action">
            <span>{team.sectionLabel}</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </header>

        <div className="team-grid">
          {team.members.map((member) => {
            const firstName = member.name.split(" ")[0];
            const summaryText = member.shortBio ?? member.statement.bio;

            return (
              <article key={member.slug} className="team-card">
                <div className="team-photo-wrap">
                  {member.portrait.src ? (
                    <Image
                      src={member.portrait.src}
                      alt={member.portrait.alt}
                      width={600}
                      height={645}
                      className="team-photo"
                    />
                  ) : null}
                </div>

                <div className="team-body">
                  <h3 className="display team-name">{member.name}</h3>
                  <span className="mono team-role">{member.role}</span>
                  <p className="team-bio">{summaryText}</p>

                  {member.profilePath && (
                    <Link
                      href={member.profilePath}
                      className="mono team-link"
                      aria-label={`${member.name} — ${member.role}`}
                    >
                      <span>
                        {team.viewProfilePrefix} {firstName}
                      </span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
