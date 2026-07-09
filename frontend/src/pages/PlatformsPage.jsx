import { Link } from "react-router-dom";
import { platforms } from "../content/enterpriseContent";
import { CTASection, PageHero, SectionHeading } from "../components/Layout";
import { Reveal, GlowCard, CounterGrid } from "../components/AnimationProvider";

const platformStats = [
  { value: "3", label: "Proprietary Platforms", icon: "🛠️" },
  { value: "85+", label: "AI Models Deployed", icon: "🧠" },
  { value: "10x", label: "Faster Delivery", icon: "⚡" },
  { value: "26", label: "Programs Powered", icon: "📊" },
];

export function PlatformsPage() {
  return (
    <>
      {/* ── Hero ── */}
      <PageHero
        badge="Platforms & Products"
        title="Proprietary platforms that accelerate enterprise transformation."
        description="Our internally-built platforms encode years of delivery expertise into reusable, production-grade tools — giving clients a head start on AI, analytics, and delivery management."
      >
        <div className="hero-actions" style={{ marginTop: 24 }}>
          <Link className="button button-solid" to="/contact">🎯 Request a Demo</Link>
          <Link className="button button-outline" to="/services">Explore Services →</Link>
        </div>
      </PageHero>

      {/* ── Platform Stats ── */}
      <section className="content-section">
        <div className="container">
          <Reveal>
            <CounterGrid items={platformStats} />
          </Reveal>
        </div>
      </section>

      {/* ── Platform Showcases ── */}
      {platforms.map((platform, pi) => (
        <section key={platform.name} className={`content-section premium-section${pi % 2 === 1 ? " alternate-surface" : ""}`}>
          <div className="container">
            <div className="platform-showcase">
              <Reveal>
                <div className="platform-showcase-header">
                  <div className="platform-icon-large" style={{ background: `${platform.color}22`, color: platform.color }}>{platform.icon}</div>
                  <div>
                    <p className="mini-label">{platform.tagline}</p>
                    <h2>{platform.name}</h2>
                    <p className="platform-description">{platform.description}</p>
                  </div>
                </div>
              </Reveal>

              <div className="platform-features-grid">
                {platform.features.map((feature, i) => (
                  <Reveal key={feature.title} delay={i * 80}>
                    <GlowCard className="glass-card platform-feature-card">
                      <h4>{feature.title}</h4>
                      <p>{feature.text}</p>
                    </GlowCard>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={400}>
                <div className="platform-stats-row">
                  {platform.stats.map((stat) => (
                    <div key={stat.label} className="platform-stat-item">
                      <strong style={{ color: platform.color }}>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={500}>
                <div style={{ textAlign: "center", marginTop: 24 }}>
                  <Link className="button button-solid" to="/contact" style={{ background: platform.color }}>Request {platform.name} Demo →</Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      {/* ── Integration ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Integration Ecosystem" title="Our platforms integrate seamlessly with your existing stack." description="Pre-built connectors for major cloud providers, data platforms, CRM systems, and enterprise applications — no lock-in, no vendor dependency." />
          </Reveal>
          <div className="card-grid four-up">
            {[
              { icon: "☁️", title: "Cloud Native", text: "Deploy on AWS, Azure, or GCP with auto-scaling and regional compliance" },
              { icon: "🔗", title: "API-First", text: "RESTful and GraphQL APIs for seamless integration with any system" },
              { icon: "🔒", title: "Enterprise Security", text: "SOC 2, ISO 27001, HIPAA-ready with zero-trust architecture" },
              { icon: "📊", title: "Data Agnostic", text: "Connect to 50+ data sources including SQL, NoSQL, and streaming" },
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

      <CTASection />
    </>
  );
}
