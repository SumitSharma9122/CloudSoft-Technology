import { useState } from "react";
import { Link } from "react-router-dom";
import { industryDeepDives } from "../content/enterpriseContent";
import { CTASection, PageHero, SectionHeading } from "../components/Layout";
import { Reveal, GlowCard, CounterGrid } from "../components/AnimationProvider";

const industryStats = [
  { value: "8+", label: "Industries Served", icon: "🏢" },
  { value: "120+", label: "Programs Delivered", icon: "📊" },
  { value: "92%", label: "Client Retention", icon: "🤝" },
  { value: "6+", label: "Countries Served", icon: "🌍" },
];

export function IndustriesPage() {
  const [activeIndustry, setActiveIndustry] = useState(industryDeepDives[0].id);
  const selected = industryDeepDives.find((ind) => ind.id === activeIndustry);

  return (
    <>
      {/* ── Hero ── */}
      <PageHero
        badge="Industries We Serve"
        title="Deep domain expertise across 8+ sectors."
        description="We understand the unique compliance, UX, scale, and regulatory requirements of each industry. Our vertical-specific teams bring contextual expertise that general-purpose agencies simply can't match."
      >
        <div className="hero-actions" style={{ marginTop: 24 }}>
          <Link className="button button-solid" to="/contact">💬 Discuss Your Industry</Link>
          <Link className="button button-outline" to="/case-studies">View Case Studies →</Link>
        </div>
      </PageHero>

      {/* ── Stats ── */}
      <section className="content-section">
        <div className="container">
          <Reveal>
            <CounterGrid items={industryStats} />
          </Reveal>
        </div>
      </section>

      {/* ── Industry Selector ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Industry Deep Dive" title="Select an industry to explore our specialized approach." />
          </Reveal>
          <Reveal delay={100}>
            <div className="industry-selector-grid">
              {industryDeepDives.map((ind) => (
                <button
                  key={ind.id}
                  className={`industry-selector-btn${activeIndustry === ind.id ? " industry-selector-active" : ""}`}
                  onClick={() => setActiveIndustry(ind.id)}
                  style={activeIndustry === ind.id ? { borderColor: ind.color, boxShadow: `0 0 20px ${ind.color}33` } : {}}
                >
                  <span className="industry-selector-icon">{ind.icon}</span>
                  <span>{ind.name}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Selected Industry Deep Dive ── */}
      {selected && (
        <section className="content-section alternate-surface premium-section">
          <div className="container">
            <div className="industry-deepdive">
              <Reveal>
                <div className="industry-deepdive-header" style={{ borderLeftColor: selected.color }}>
                  <div className="industry-deepdive-icon" style={{ color: selected.color }}>{selected.icon}</div>
                  <div>
                    <h2>{selected.name}</h2>
                    <p className="industry-deepdive-tagline">{selected.heroText}</p>
                  </div>
                </div>
              </Reveal>

              <div className="industry-deepdive-grid">
                <Reveal delay={100}>
                  <GlowCard className="glass-card">
                    <h3>Key Challenges</h3>
                    <ul className="industry-challenges-list">
                      {selected.challenges.map((challenge, i) => (
                        <li key={i}><span className="challenge-bullet" style={{ background: selected.color }} />{challenge}</li>
                      ))}
                    </ul>
                  </GlowCard>
                </Reveal>

                <Reveal delay={200}>
                  <GlowCard className="glass-card">
                    <h3>Our Approach</h3>
                    <p style={{ color: "var(--muted)", lineHeight: 1.8 }}>{selected.approach}</p>
                    <div className="industry-capabilities" style={{ marginTop: 16 }}>
                      {selected.capabilities.map((cap) => (
                        <span key={cap} className="industry-chip">{cap}</span>
                      ))}
                    </div>
                  </GlowCard>
                </Reveal>

                <Reveal delay={300}>
                  <GlowCard className="glass-card industry-result-card" style={{ borderTop: `3px solid ${selected.color}` }}>
                    <p className="mini-label">Featured Result</p>
                    <h3>{selected.caseStudy.client}</h3>
                    <strong style={{ color: selected.color, fontSize: "1.1rem" }}>{selected.caseStudy.result}</strong>
                    <div className="industry-tech-used" style={{ marginTop: 16 }}>
                      <p className="mini-label" style={{ marginBottom: 8 }}>Tech Stack</p>
                      {selected.techStack.map((tech) => (
                        <span key={tech} className="tech-chip">{tech}</span>
                      ))}
                    </div>
                  </GlowCard>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Cross-Industry CTA ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Cross-Industry Capabilities" title="Core capabilities that power every vertical." description="While each industry has unique needs, our foundational capabilities — AI, Cloud, Web, and App engineering — create a consistent quality bar across all sectors." />
          </Reveal>
          <div className="card-grid four-up">
            {[
              { icon: "🧠", title: "AI & ML", text: "Intelligent systems tailored to industry-specific use cases" },
              { icon: "☁️", title: "Cloud Infrastructure", text: "Compliant, scalable architectures for regulated industries" },
              { icon: "🌐", title: "Web Platforms", text: "Conversion-optimized digital experiences for every sector" },
              { icon: "📱", title: "Mobile Apps", text: "Industry-specific apps with deep integration capabilities" },
            ].map((cap, i) => (
              <Reveal key={cap.title} delay={i * 80}>
                <GlowCard className="glass-card value-card">
                  <div className="value-card-icon">{cap.icon}</div>
                  <h3>{cap.title}</h3>
                  <p>{cap.text}</p>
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
