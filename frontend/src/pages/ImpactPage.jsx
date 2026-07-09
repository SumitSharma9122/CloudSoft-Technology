import { Link } from "react-router-dom";
import { awardsAndRecognition, analystRecognition, partnerAndClientLogos, trustPrograms } from "../content/companyContent";
import { CTASection, PageHero, SectionHeading } from "../components/Layout";
import { Reveal, GlowCard, CounterGrid } from "../components/AnimationProvider";

const impactStats = [
  { value: "9+", label: "Industry Awards", icon: "🏆" },
  { value: "4", label: "Analyst Citations", icon: "📊" },
  { value: "12+", label: "Client Partners", icon: "🤝" },
  { value: "500+", label: "Students Mentored", icon: "🎓" },
];

export function ImpactPage() {
  return (
    <>
      <PageHero
        badge="Awards & Recognition"
        title="Industry recognition that validates our commitment to excellence."
        description="CloudSoft's engineering quality, delivery discipline, and innovation have been recognized by leading industry analysts, technology partners, and client organizations."
      >
        <div className="hero-actions" style={{ marginTop: 24 }}>
          <Link className="button button-solid" to="/contact">Work with CloudSoft</Link>
          <Link className="button button-outline" to="/about">About Us →</Link>
        </div>
      </PageHero>

      {/* ── Stats ── */}
      <section className="content-section">
        <div className="container">
          <Reveal>
            <CounterGrid items={impactStats} />
          </Reveal>
        </div>
      </section>

      {/* ── Analyst Recognition ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Analyst Recognition" title="Cited and recognized by leading industry analysts." />
          </Reveal>
          <div className="card-grid four-up">
            {analystRecognition.map((item, i) => (
              <Reveal key={item.analyst} delay={i * 80}>
                <GlowCard className="glass-card analyst-card">
                  <div className="analyst-icon">{item.icon}</div>
                  <h4>{item.analyst}</h4>
                  <p style={{ color: "var(--muted)", lineHeight: 1.6, fontSize: "0.88rem" }}>{item.recognition}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Awards Timeline ── */}
      <section className="content-section alternate-surface premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Awards & Certifications" title="A growing record of trust and quality recognition." />
          </Reveal>
          <div className="awards-timeline-grid">
            {awardsAndRecognition.map((award, i) => (
              <Reveal key={`${award.year}-${award.title}`} delay={i * 60}>
                <GlowCard className="glass-card award-card">
                  <div className="award-card-header">
                    <span className="award-icon">{award.icon}</span>
                    <span className="award-year">{award.year}</span>
                  </div>
                  <h3>{award.title}</h3>
                  <p style={{ color: "var(--muted)", fontSize: "0.85rem" }}>{award.issuer}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Community Programs ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Community Programs" title="Creating durable value beyond client work." />
          </Reveal>
          <div className="card-grid three-up">
            {trustPrograms.map((program, index) => (
              <Reveal key={program.title} delay={index * 90}>
                <GlowCard className="glass-card value-card">
                  <h3>{program.title}</h3>
                  <p>{program.text}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Client Logos ── */}
      <section className="content-section alternate-surface premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Trusted By" title="Names that shape our operating bar." />
          </Reveal>
          <Reveal delay={100}>
            <div className="impact-logo-grid">
              {partnerAndClientLogos.map((name) => (
                <div key={name} className="impact-logo-pill">{name}</div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
