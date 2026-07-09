import { Link } from "react-router-dom";
import { esgMetrics, sustainabilityPillars, sdgAlignment } from "../content/enterpriseContent";
import { CTASection, PageHero, SectionHeading } from "../components/Layout";
import { Reveal, GlowCard, CounterGrid } from "../components/AnimationProvider";

const esgStats = [
  { value: "2030", label: "Net-Zero Target Year", icon: "🌍" },
  { value: "500+", label: "Students Mentored", icon: "🎓" },
  { value: "38%", label: "Women in Tech", icon: "👩‍💻" },
  { value: "Zero", label: "Data Breaches", icon: "🔒" },
];

export function SustainabilityPage() {
  return (
    <>
      {/* ── Hero ── */}
      <PageHero
        badge="Sustainability & ESG"
        title="Technology leadership with environmental and social responsibility."
        description="CloudSoft is committed to building a sustainable business that creates value for clients, employees, communities, and the planet. Our ESG framework guides every decision."
      >
        <div className="hero-actions" style={{ marginTop: 24 }}>
          <Link className="button button-solid" to="/contact">📄 Download ESG Report</Link>
          <Link className="button button-outline" to="/impact">Awards & Recognition →</Link>
        </div>
      </PageHero>

      {/* ── ESG Overview Stats ── */}
      <section className="content-section">
        <div className="container">
          <Reveal>
            <CounterGrid items={esgStats} />
          </Reveal>
        </div>
      </section>

      {/* ── ESG Metrics Dashboard ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ ESG Dashboard" title="Measurable progress across Environmental, Social, and Governance pillars." />
          </Reveal>
          <div className="card-grid three-up">
            {esgMetrics.map((metric, i) => (
              <Reveal key={metric.label} delay={i * 60}>
                <GlowCard className={`glass-card esg-metric-card esg-${metric.category.toLowerCase()}`}>
                  <div className="esg-metric-icon">{metric.icon}</div>
                  <div className="esg-metric-value">{metric.value}</div>
                  <div className="esg-metric-label">{metric.label}</div>
                  <span className="esg-metric-category">{metric.category}</span>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Three Pillars ── */}
      {sustainabilityPillars.map((pillar, pi) => (
        <section key={pillar.title} className={`content-section premium-section${pi % 2 === 0 ? " alternate-surface" : ""}`}>
          <div className="container split-section">
            <Reveal>
              <div>
                <SectionHeading label={`✦ ${pillar.title}`} title={pillar.description} />
                <div className="esg-pillar-icon-large">{pillar.icon}</div>
              </div>
            </Reveal>
            <Reveal delay={200}>
              <div className="esg-initiatives-list">
                {pillar.initiatives.map((initiative, i) => (
                  <div key={i} className="esg-initiative-item glass-card">
                    <span className="esg-check">✓</span>
                    <p>{initiative}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      {/* ── UN SDG Alignment ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ UN SDG Alignment" title="Contributing to the United Nations Sustainable Development Goals." description="Our programs and practices align with five key SDGs, driving measurable impact across education, equality, innovation, and climate action." />
          </Reveal>
          <div className="esg-sdg-grid">
            {sdgAlignment.map((sdg, i) => (
              <Reveal key={sdg.sdg} delay={i * 80}>
                <GlowCard className="glass-card esg-sdg-card">
                  <div className="esg-sdg-badge">{sdg.sdg}</div>
                  <h4>{sdg.title}</h4>
                  <p>{sdg.contribution}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Report CTA ── */}
      <section className="cta-section">
        <div className="container cta-card" style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Reveal>
            <p className="section-badge">Sustainability Report</p>
            <h2>Download our full ESG & Sustainability Report.</h2>
            <p style={{ color: "var(--muted)", maxWidth: 480, margin: "0 auto 24px" }}>
              Comprehensive disclosure of our environmental impact, social programs, and governance practices — audited and verified.
            </p>
            <Link className="button button-solid" to="/contact">📄 Request Report (PDF)</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
