import { Link } from "react-router-dom";
import { awardsAndRecognition, partnerAndClientLogos, trustPrograms } from "../content/companyContent";
import { CTASection, PageHero, SectionHeading } from "../components/Layout";
import { Reveal } from "../components/AnimationProvider";

export function ImpactPage() {
  return (
    <>
      <PageHero
        badge="Impact and Trust"
        title="Built with credibility, responsibility, and long-term intent."
        description="CloudSoft is growing as a serious technology company with strong delivery standards, local roots, and a practical commitment to responsible work."
      >
        <div className="hero-actions" style={{ marginTop: 24 }}>
          <Link className="button button-solid" to="/contact">Work with CloudSoft</Link>
          <Link className="button button-outline" to="/team">Meet the team</Link>
        </div>
      </PageHero>

      <section className="content-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="Programs" title="How we try to create durable value." />
          </Reveal>
          <div className="card-grid three-up">
            {trustPrograms.map((program, index) => (
              <Reveal key={program.title} delay={index * 90}>
                <article className="glass-card" style={{ padding: 24 }}>
                  <h3>{program.title}</h3>
                  <p style={{ color: "var(--muted)", lineHeight: 1.7, margin: "10px 0 0" }}>{program.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section alternate-surface">
        <div className="container split-section">
          <div>
            <Reveal>
              <SectionHeading label="Recognition" title="Signals of trust and delivery quality." />
            </Reveal>
            <div style={{ display: "grid", gap: 14 }}>
              {awardsAndRecognition.map((award, index) => (
                <Reveal key={`${award.year}-${award.title}`} delay={index * 80}>
                  <article className="glass-card" style={{ padding: 20 }}>
                    <strong>{award.title}</strong>
                    <p style={{ color: "var(--muted)", margin: "8px 0 0" }}>{award.issuer} · {award.year}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
          <div>
            <Reveal>
              <SectionHeading label="Clients and Partners" title="Names that shape our operating bar." />
            </Reveal>
            <div className="cr-trust-strip" style={{ marginTop: 18 }}>
              {partnerAndClientLogos.map((name) => (
                <div key={name} className="cr-trust-logo">{name}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
