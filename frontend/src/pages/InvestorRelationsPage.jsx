import { Link } from "react-router-dom";
import { financialHighlights, quarterlyResults, governanceBoard, annualReports } from "../content/enterpriseContent";
import { CTASection, PageHero, SectionHeading } from "../components/Layout";
import { Reveal, GlowCard, CounterGrid } from "../components/AnimationProvider";

export function InvestorRelationsPage() {
  return (
    <>
      {/* ── Hero ── */}
      <PageHero
        badge="Investor Relations"
        title="Building long-term value through premium engineering and disciplined growth."
        description="CloudSoft Technology is committed to transparent communication with our stakeholders. Explore our financial performance, governance practices, and growth trajectory."
      >
        <div className="hero-actions" style={{ marginTop: 24 }}>
          <Link className="button button-solid" to="/contact">📧 Investor Inquiries</Link>
          <Link className="button button-outline" to="/about">Company Overview →</Link>
        </div>
      </PageHero>

      {/* ── Financial Highlights ── */}
      <section className="content-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Financial Highlights" title="Key performance metrics — FY 2025-26." />
          </Reveal>
          <div className="card-grid three-up">
            {financialHighlights.map((item, i) => (
              <Reveal key={item.label} delay={i * 60}>
                <GlowCard className="glass-card ir-metric-card">
                  <div className="ir-metric-icon">{item.icon}</div>
                  <div className="ir-metric-value">{item.metric}</div>
                  <div className="ir-metric-label">{item.label}</div>
                  <div className="ir-metric-delta">{item.delta}</div>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Quarterly Performance ── */}
      <section className="content-section alternate-surface premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Quarterly Performance" title="Consistent growth across all four quarters of FY26." />
          </Reveal>
          <Reveal delay={100}>
            <div className="ir-quarterly-grid">
              {quarterlyResults.map((q, i) => (
                <div key={q.quarter} className="ir-quarter-card glass-card">
                  <div className="ir-quarter-header">
                    <strong>{q.quarter}</strong>
                    <span className="ir-quarter-growth">{q.growth}</span>
                  </div>
                  <div className="ir-quarter-revenue">{q.revenue}</div>
                  <div className="ir-quarter-meta">
                    <span>{q.programs} active programs</span>
                    <span className="ir-quarter-highlight">{q.highlight}</span>
                  </div>
                  <div className="ir-quarter-bar">
                    <div className="ir-quarter-fill" style={{ width: `${60 + i * 10}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Annual Reports ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Annual Reports" title="Download our annual reports and disclosures." />
          </Reveal>
          <div className="ir-reports-grid">
            {annualReports.map((report, i) => (
              <Reveal key={report.year} delay={i * 80}>
                <GlowCard className="glass-card ir-report-card">
                  <div className="ir-report-year">{report.year}</div>
                  <h3>{report.title}</h3>
                  <div className="ir-report-actions">
                    <button className="button button-outline">📄 Download PDF</button>
                    {report.status && <span className="ir-report-badge">{report.status}</span>}
                  </div>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Corporate Governance ── */}
      <section className="content-section alternate-surface premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Corporate Governance" title="Board of Directors & Advisory." description="Our governance framework ensures transparency, accountability, and long-term value creation for all stakeholders." />
          </Reveal>
          <div className="card-grid four-up">
            {governanceBoard.map((member, i) => (
              <Reveal key={member.name} delay={i * 80}>
                <GlowCard className="glass-card ir-board-card">
                  <img src={member.image} alt={member.name} className="ir-board-avatar" />
                  <h4>{member.name}</h4>
                  <p className="mini-label">{member.role}</p>
                  <p style={{ color: "var(--muted)", fontSize: "0.85rem" }}>{member.area}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Governance Principles ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Governance Principles" title="How we operate with integrity and accountability." />
          </Reveal>
          <div className="card-grid three-up">
            {[
              { icon: "⚖️", title: "Board Independence", text: "Independent directors provide oversight and strategic guidance, ensuring balanced decision-making and stakeholder protection." },
              { icon: "🔍", title: "Radical Transparency", text: "Quarterly financial disclosures, real-time delivery dashboards, and open communication with all stakeholders." },
              { icon: "🛡️", title: "Risk Management", text: "Enterprise risk management framework covering operational, financial, cybersecurity, and compliance risks." },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <GlowCard className="glass-card value-card">
                  <div className="value-card-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Investor Contact ── */}
      <section className="cta-section">
        <div className="container cta-card" style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Reveal>
            <p className="section-badge">Investor Contact</p>
            <h2>Questions about CloudSoft's financial performance or governance?</h2>
            <p style={{ color: "var(--muted)", maxWidth: 480, margin: "0 auto 24px" }}>
              Reach out to our investor relations team. We respond to all inquiries within 48 hours.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link className="button button-solid" to="/contact">📧 Contact IR Team</Link>
              <a href="mailto:ir@cloudsofttechnology.in" className="button button-outline">ir@cloudsofttechnology.in</a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
