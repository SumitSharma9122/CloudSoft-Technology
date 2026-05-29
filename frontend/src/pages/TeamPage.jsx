import { Link } from "react-router-dom";
import { teamMembers, partnerAndClientLogos } from "../content/companyContent";
import { CTASection, PageHero, SectionHeading } from "../components/Layout";
import { Reveal } from "../components/AnimationProvider";

export function TeamPage() {
  return (
    <>
      <PageHero
        badge="Team"
        title="A compact team built for serious execution."
        description="CloudSoft combines engineering, delivery, design, and cloud capability in one operating team so products move faster with fewer handoffs."
      >
        <div className="hero-actions" style={{ marginTop: 24 }}>
          <Link className="button button-solid" to="/careers">Join the team</Link>
          <Link className="button button-outline" to="/contact">Talk to us</Link>
        </div>
      </PageHero>

      <section className="content-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="Leadership and Delivery" title="The people behind CloudSoft." />
          </Reveal>
          <div className="card-grid two-up">
            {teamMembers.map((member, index) => (
              <Reveal key={member.name} delay={index * 80}>
                <article className="glass-card" style={{ padding: 28 }}>
                  <p className="mini-label" style={{ marginBottom: 10 }}>{member.role}</p>
                  <h3 style={{ marginBottom: 8 }}>{member.name}</h3>
                  <p style={{ color: "var(--accent)", margin: "0 0 14px" }}>{member.specialty}</p>
                  <p style={{ color: "var(--muted)", lineHeight: 1.7, margin: 0 }}>{member.bio}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section alternate-surface">
        <div className="container">
          <Reveal>
            <SectionHeading label="Who We Work With" title="Trusted by ambitious teams." />
          </Reveal>
          <div className="cr-trust-strip" style={{ marginTop: 24 }}>
            {partnerAndClientLogos.map((name) => (
              <div key={name} className="cr-trust-logo">{name}</div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
