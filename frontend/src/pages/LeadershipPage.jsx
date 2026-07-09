import { Link } from "react-router-dom";
import { executiveTeam, advisoryBoard } from "../content/enterpriseContent";
import { CTASection, PageHero, SectionHeading } from "../components/Layout";
import { Reveal, GlowCard } from "../components/AnimationProvider";

export function LeadershipPage() {
  return (
    <>
      {/* ── Hero ── */}
      <PageHero
        badge="Leadership"
        title="The visionaries driving CloudSoft's engineering excellence."
        description="Our leadership team combines deep technical expertise with enterprise delivery experience. Together, they set the quality bar, operating principles, and growth strategy that define CloudSoft."
      >
        <div className="hero-actions" style={{ marginTop: 24 }}>
          <Link className="button button-solid" to="/contact">🤝 Connect With Us</Link>
          <Link className="button button-outline" to="/careers">Join Our Team →</Link>
        </div>
      </PageHero>

      {/* ── Executive Team ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Executive Team" title="Senior leaders shaping CloudSoft's future." />
          </Reveal>
          <div className="leadership-grid">
            {executiveTeam.map((leader, i) => (
              <Reveal key={leader.name} delay={i * 80}>
                <GlowCard className="glass-card leadership-card">
                  <div className="leadership-card-top">
                    <img src={leader.image} alt={leader.name} className="leadership-avatar" />
                    <div className="leadership-info">
                      <h3>{leader.name}</h3>
                      <p className="leadership-title">{leader.title}</p>
                    </div>
                  </div>
                  <p className="leadership-bio">{leader.bio}</p>
                  <div className="leadership-expertise">
                    {leader.expertise.map((skill) => (
                      <span key={skill} className="leadership-skill">{skill}</span>
                    ))}
                  </div>
                  <a href={leader.linkedin} className="leadership-social" aria-label={`${leader.name} LinkedIn`}>
                    <span>in</span> LinkedIn
                  </a>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Advisory Board ── */}
      <section className="content-section alternate-surface premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Advisory Board" title="Industry veterans guiding our strategic direction." description="Our advisors bring decades of experience from global technology companies, research institutions, and consulting firms." />
          </Reveal>
          <div className="card-grid three-up">
            {advisoryBoard.map((advisor, i) => (
              <Reveal key={advisor.name} delay={i * 100}>
                <GlowCard className="glass-card advisor-card">
                  <img src={advisor.image} alt={advisor.name} className="advisor-avatar" />
                  <h3>{advisor.name}</h3>
                  <p className="mini-label">{advisor.title}</p>
                  <p style={{ color: "var(--muted)", fontSize: "0.85rem", marginTop: 8 }}>{advisor.affiliation}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Leadership Philosophy ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Leadership Philosophy" title="How we think, operate, and deliver." />
          </Reveal>
          <div className="card-grid three-up">
            {[
              { icon: "🎯", title: "Client-Obsessed", text: "Every decision starts with the client outcome. We measure success by the business impact we create, not the hours we bill." },
              { icon: "💎", title: "Premium by Default", text: "We set quality standards that exceed expectations. Every delivery, every interaction, every artifact reflects engineering excellence." },
              { icon: "🔥", title: "Velocity With Purpose", text: "We move fast because clients need results. But speed never comes at the cost of quality, security, or maintainability." },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 100}>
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

      {/* ── Speaking & Thought Leadership ── */}
      <section className="content-section alternate-surface premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Speaking & Events" title="Our leaders share insights at industry events worldwide." />
          </Reveal>
          <div className="card-grid three-up">
            {[
              { event: "CloudSoft AI Summit 2026", speaker: "Sumit Sharma", topic: "Building Enterprise AI Copilots That Actually Work", date: "July 2026" },
              { event: "AWS re:Invent India", speaker: "Vikram Nair", topic: "Zero-Downtime Cloud Migration at Enterprise Scale", date: "November 2026" },
              { event: "NASSCOM Tech Leadership Forum", speaker: "Divya Rani", topic: "Building a Premium Engineering Brand from Jharkhand", date: "September 2026" },
            ].map((talk, i) => (
              <Reveal key={talk.event} delay={i * 100}>
                <GlowCard className="glass-card">
                  <p className="mini-label">{talk.event}</p>
                  <h3 style={{ fontSize: "1.1rem" }}>{talk.topic}</h3>
                  <p style={{ color: "var(--accent)", fontWeight: 600, margin: "8px 0" }}>{talk.speaker}</p>
                  <p style={{ color: "var(--muted)", fontSize: "0.85rem" }}>{talk.date}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
