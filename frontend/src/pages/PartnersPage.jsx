import { Link } from "react-router-dom";
import { partnerTiers, partnerBenefits } from "../content/enterpriseContent";
import { certifications } from "../content/siteContent";
import { CTASection, PageHero, SectionHeading } from "../components/Layout";
import { Reveal, GlowCard, CounterGrid } from "../components/AnimationProvider";

const partnerStats = [
  { value: "15+", label: "Technology Partners", icon: "🤝" },
  { value: "200+", label: "Active Certifications", icon: "🎓" },
  { value: "3", label: "Cloud Hyperscalers", icon: "☁️" },
  { value: "100%", label: "Client Coverage", icon: "🌍" },
];

export function PartnersPage() {
  return (
    <>
      {/* ── Hero ── */}
      <PageHero
        badge="Partners & Alliances"
        title="World-class technology partnerships powering enterprise transformation."
        description="We partner with the world's leading technology companies to deliver comprehensive, best-in-class solutions. Our certified engineers bring deep expertise across every partner platform."
      >
        <div className="hero-actions" style={{ marginTop: 24 }}>
          <Link className="button button-solid" to="/contact">🤝 Become a Partner</Link>
          <Link className="button button-outline" to="/services">Explore Services →</Link>
        </div>
      </PageHero>

      {/* ── Partner Stats ── */}
      <section className="content-section">
        <div className="container">
          <Reveal>
            <CounterGrid items={partnerStats} />
          </Reveal>
        </div>
      </section>

      {/* ── Partner Tiers ── */}
      {partnerTiers.map((tier, ti) => (
        <section key={tier.tier} className={`content-section premium-section${ti % 2 === 1 ? " alternate-surface" : ""}`}>
          <div className="container">
            <Reveal>
              <SectionHeading label={`✦ ${tier.tier}`} title={tier.description} />
            </Reveal>
            <div className="card-grid three-up">
              {tier.partners.map((partner, i) => (
                <Reveal key={partner.name} delay={i * 80}>
                  <GlowCard className="glass-card partner-card">
                    <div className="partner-card-header">
                      <div className="partner-icon">{partner.icon}</div>
                      <span className="partner-badge">{partner.badge}</span>
                    </div>
                    <h3>{partner.name}</h3>
                    <p>{partner.description}</p>
                  </GlowCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* ── Partnership Benefits ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Why Partner With Us" title="Benefits of the CloudSoft partner ecosystem." />
          </Reveal>
          <div className="card-grid four-up">
            {partnerBenefits.map((benefit, i) => (
              <Reveal key={benefit.title} delay={i * 80}>
                <GlowCard className="glass-card value-card">
                  <div className="value-card-icon">{benefit.icon}</div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.text}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Certifications ── */}
      <section className="content-section alternate-surface premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Certifications" title="Our teams hold active certifications across all major platforms." />
          </Reveal>
          <div className="card-grid three-up">
            {certifications.map((cert, i) => (
              <Reveal key={cert.name} delay={i * 60}>
                <GlowCard className="glass-card cert-card">
                  <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>{cert.icon}</div>
                  <p className="mini-label">{cert.category}</p>
                  <h3>{cert.name}</h3>
                  <p>{cert.description}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Become a Partner CTA ── */}
      <section className="cta-section">
        <div className="container cta-card" style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Reveal>
            <p className="section-badge">Join Our Ecosystem</p>
            <h2>Interested in partnering with CloudSoft?</h2>
            <p style={{ color: "var(--muted)", maxWidth: 520, margin: "0 auto 24px" }}>
              Whether you're a technology vendor, consulting firm, or solution provider — let's explore how we can create mutual value for our clients.
            </p>
            <Link className="button button-solid" to="/contact">Start a Partnership Conversation →</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
