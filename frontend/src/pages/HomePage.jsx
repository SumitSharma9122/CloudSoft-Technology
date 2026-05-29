import { Link } from "react-router-dom";
import {
  capabilityPillars,
  caseStudies,
  executiveMetrics,
  heroHighlights,
  industries,
  solutionTracks,
  testimonials,
  techStack,
  clientLogos,
} from "../content/siteContent";
import { CTASection, SectionHeading, StatGrid } from "../components/Layout";
import { Reveal, Counter, GlowCard, TechBadge } from "../components/AnimationProvider";

const trustSignals = [
  "Enterprise-grade delivery pods",
  "AI · Cloud · Web · Mobile — one unified operating model",
  "Design excellence meets production-grade engineering",
  "Real-time dashboards, automation & client growth systems",
];

const operatingStages = [
  { label: "Discover", icon: "🔍", title: "Map the opportunity landscape", text: "We decode brand ambitions, customer pain points, and operational bottlenecks into a single, actionable transformation roadmap." },
  { label: "Design", icon: "✨", title: "Craft premium experiences before a single line of code", text: "Interaction design, design systems, solution architecture, and service blueprints — aligned, validated, and ready for engineering." },
  { label: "Engineer", icon: "⚡", title: "Ship with cloud-grade quality and zero compromise", text: "Frontend, backend, automation, integrations, and CI/CD — built together so every release feels polished and production-confident." },
  { label: "Scale", icon: "🚀", title: "Turn your platform into a growth machine", text: "Analytics, A/B testing, performance optimization, and executive reporting keep the system evolving long after launch day." },
];

const studioHighlights = [
  { icon: "🎨", title: "Brand Presence", text: "Digital experiences that instantly feel credible, modern, and worth every penny of your investment." },
  { icon: "🤖", title: "Intelligent Operations", text: "AI-driven workflows, smart dashboards, and predictive analytics for faster, sharper decision-making." },
  { icon: "💎", title: "Digital Products", text: "Customer-facing platforms engineered for trust, engagement, retention, and measurable business scale." },
];

export function HomePage() {
  return (
    <>
      {/* ── Premium Hero ── */}
      <section className="premium-hero">
        <div className="container premium-hero-grid">
          <div className="premium-hero-copy">
            <Reveal>
              <div className="hero-announce">
                <span className="announce-pill"><span className="announce-dot" />CloudSoft Technology</span>
                <span className="announce-text">Where ambitious ideas meet world-class execution</span>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="premium-title">
                We Build
                <span>Digital Empires.</span>
                <span>Not Just Websites.</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="premium-description">
                CloudSoft Technology is a premium AI, Cloud, Web & App engineering
                company that helps ambitious businesses look like industry leaders,
                operate with surgical precision, and scale without limits.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="hero-actions">
                <Link className="button button-solid" to="/contact">🚀 Build With CloudSoft</Link>
                <Link className="button button-outline" to="/case-studies">See Our Premium Work →</Link>
              </div>
            </Reveal>
            <div className="hero-proof-grid">
              {executiveMetrics.map((item, i) => (
                <Reveal key={item.label} delay={400 + i * 80}>
                  <article className="proof-card">
                    <Counter value={item.value} label={item.label} />
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal direction="right" delay={200}>
            <div className="hero-command">
              <div className="command-shell">
                <div className="command-glow" />
                <div className="command-header">
                  <div>
                    <p className="section-badge">Live Command Center</p>
                    <h2>Enterprise Launch Architecture</h2>
                  </div>
                  <span className="live-pill"><span className="signal-dot" /> Live</span>
                </div>
                <div className="command-grid">
                  <article className="command-card command-card-featured">
                    <p className="mini-label">Core Stack</p>
                    <strong>AI + Cloud + Experience</strong>
                    <p>One unified operating system powering your brand, automation, product delivery, and exponential growth.</p>
                  </article>
                  <article className="command-card">
                    <span className="signal-dot" />
                    <strong>96%</strong>
                    <p>Program health across all active transformation streams.</p>
                  </article>
                  <article className="command-card">
                    <span className="signal-dot amber" />
                    <strong>4 Parallel</strong>
                    <p>Delivery tracks under one unified leadership view.</p>
                  </article>
                </div>
                <div className="command-stream">
                  {heroHighlights.map((item) => (
                    <div key={item} className="stream-row"><span className="dot" /><p>{item}</p></div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="marquee-shell">
          <div className="marquee-track">
            {[...trustSignals, ...trustSignals].map((item, index) => (
              <span key={`${item}-${index}`} className="marquee-item">{item}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Client Logos ── */}
      <Reveal>
        <section className="client-logos-section">
          <div className="container">
            <p className="client-logos-label">Trusted by innovative companies</p>
            <div className="client-logos-strip">
              {clientLogos.map((logo, i) => (
                <Reveal key={logo} delay={i * 40} direction="scale">
                  <span className="client-logo-pill">{logo}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── Executive Impression ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading
              label="✦ Executive Impression"
              title="Your website should close deals before your sales team picks up the phone."
              description="In a world where buyers judge credibility in 3 seconds, we create digital experiences so polished, so premium, that prospects immediately know they're dealing with a serious company."
            />
          </Reveal>
          <div className="hero-story-grid">
            <Reveal delay={100}>
              <article className="story-panel story-panel-large">
                <p className="mini-label">Why It Matters</p>
                <h3>First impressions aren't just important — they're everything.</h3>
                <p>94% of first impressions are design-related. We engineer premium company experiences that radiate authority, sophistication, and trustworthiness from the very first pixel.</p>
              </article>
            </Reveal>
            {studioHighlights.map((item, i) => (
              <Reveal key={item.title} delay={200 + i * 100}>
                <article className="story-panel">
                  <div className="card-icon">{item.icon}</div>
                  <p className="mini-label">{item.title}</p>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Capability Architecture ── */}
      <section className="content-section alternate-surface premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Capability Architecture" title="Everything you need to dominate your market — under one roof." />
          </Reveal>
          <div className="mosaic-grid">
            {capabilityPillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 100} direction="scale">
                <GlowCard className={index === 0 ? "glass-card service-card mosaic-card mosaic-card-wide" : "glass-card service-card mosaic-card"}>
                  <div className="card-icon">{pillar.icon}</div>
                  <p className="mini-label">{pillar.title}</p>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Operating Model ── */}
      <section className="content-section premium-section">
        <div className="container operating-grid">
          <div className="operating-intro">
            <Reveal>
              <SectionHeading
                label="✦ Operating Model"
                title="From raw idea to premium business platform — here's how we do it."
                description="This is where world-class design taste meets deep technical expertise. Every phase is engineered to make the end product look refined and perform like a Fortune 500 asset."
              />
            </Reveal>
            <Reveal delay={200}>
              <StatGrid items={executiveMetrics} />
            </Reveal>
          </div>
          <div className="operating-rail">
            {operatingStages.map((stage, index) => (
              <Reveal key={stage.label} delay={index * 120} direction="right">
                <article className="process-card">
                  <div className="process-step"><span>{stage.icon}</span></div>
                  <div>
                    <p className="mini-label">{stage.label}</p>
                    <h3>{stage.title}</h3>
                    <p>{stage.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Solutions ── */}
      <section className="content-section premium-section">
        <div className="container split-spotlight">
          <div className="spotlight-panel">
            <Reveal>
              <SectionHeading label="✦ Solutions" title="The perfect blend of AI, Cloud, Web & App power for explosive growth." />
            </Reveal>
            <div className="stack-list">
              {solutionTracks.map((track, i) => (
                <Reveal key={track.title} delay={i * 100}>
                  <GlowCard className="line-card">
                    <h3>{track.icon} {track.title}</h3>
                    <p>{track.text}</p>
                    {track.outcomes && (
                      <div className="solution-outcomes">
                        {track.outcomes.map(o => <span key={o} className="solution-outcome">{o}</span>)}
                      </div>
                    )}
                  </GlowCard>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal direction="right" delay={200}>
            <div className="network-panel">
              <div className="network-ring ring-one" />
              <div className="network-ring ring-two" />
              <div className="network-core"><span>CloudSoft</span><strong>Delivery Hub</strong></div>
              <div className="network-node node-one">🧠 AI Systems</div>
              <div className="network-node node-two">☁️ Cloud Platform</div>
              <div className="network-node node-three">🌐 Brand Websites</div>
              <div className="network-node node-four">📱 Apps & Products</div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Tech Stack ── */}
      <section className="content-section alternate-surface premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Technology Stack" title="Built with the world's best tools — mastered by our engineers." />
          </Reveal>
          <div className="tech-stack-grid">
            {techStack.map((category, ci) => (
              <Reveal key={category.category} delay={ci * 100}>
                <div className="tech-category">
                  <h4>{category.category}</h4>
                  <div className="tech-category-items">
                    {category.items.map((item, ii) => (
                      <Reveal key={item.name} delay={ci * 100 + ii * 50} direction="scale">
                        <TechBadge name={item.name} icon={item.icon} />
                      </Reveal>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Industries ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Industry Expertise" title="Trusted across sectors where credibility, speed & performance are non-negotiable." />
          </Reveal>
          <Reveal delay={200}>
            <div className="industry-ribbon">
              {[...industries, ...industries].map((industry, index) => (
                <span key={`${industry}-${index}`} className="industry-chip">{industry}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Case Studies ── */}
      <section className="content-section alternate-surface premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Case Studies" title="Real results that prove premium design + strong execution = business growth." />
          </Reveal>
          <div className="card-grid three-up">
            {caseStudies.slice(0, 3).map((study, index) => (
              <Reveal key={study.client} delay={index * 120}>
                <GlowCard className="glass-card case-card elevated-card" color={`${study.color}22`}>
                  <div className="case-accent-bar" style={{ background: study.color }} />
                  <div className="case-rank">{`0${index + 1}`}</div>
                  <p className="mini-label">{study.category}</p>
                  <h3>{study.client}</h3>
                  <strong className="case-outcome">{study.outcome}</strong>
                  <p>{study.detail}</p>
                  <div className="case-metrics-row">
                    {study.metrics.map(m => (
                      <div key={m.label} className="case-metric-mini">
                        <strong>{m.value}</strong><span>{m.label}</span>
                      </div>
                    ))}
                  </div>
                </GlowCard>
              </Reveal>
            ))}
          </div>
          <Reveal delay={400}>
            <div style={{ textAlign: "center", marginTop: 28 }}>
              <Link className="button button-outline" to="/case-studies">View All Case Studies →</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Dashboard Preview ── */}
      <section className="content-section premium-section">
        <div className="container dashboard-preview">
          <Reveal>
            <div className="dashboard-copy">
              <SectionHeading
                label="✦ Leadership Visibility"
                title="One command center to understand growth, delivery & momentum — at a glance."
                description="We build premium dashboard experiences that give executives X-ray vision into every metric that matters — no clutter, no noise, just clarity."
              />
              <Link className="button button-solid" to="/contact">Discuss Your Dashboard →</Link>
            </div>
          </Reveal>
          <Reveal direction="right" delay={200}>
            <div className="dashboard-stage">
              <div className="dashboard-stage-header">
                <span className="live-pill"><span className="signal-dot" /> Portfolio Overview</span>
                <strong>CloudSoft Control Room</strong>
              </div>
              <div className="dashboard-metrics">
                <article><span>Revenue Pipeline</span><strong>$4.8M</strong></article>
                <article><span>AI Programs</span><strong>11</strong></article>
                <article><span>Health Score</span><strong>96%</strong></article>
              </div>
              <div className="dashboard-bars">
                <div><span>AI Delivery</span><i style={{ width: "92%" }} /></div>
                <div><span>Cloud Migration</span><i style={{ width: "84%" }} /></div>
                <div><span>Web Experience</span><i style={{ width: "96%" }} /></div>
                <div><span>App Productization</span><i style={{ width: "88%" }} /></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="content-section alternate-surface premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Client Voice" title="The kind of feedback that only follows exceptional execution." />
          </Reveal>
          <div className="testimonial-stage">
            {testimonials.map((item, index) => (
              <Reveal key={item.author} delay={index * 120}>
                <article className="glass-card quote-card testimonial-card">
                  <div className="testimonial-index">{`0${index + 1}`}</div>
                  <p>"{item.quote}"</p>
                  <strong>{item.author}</strong>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
