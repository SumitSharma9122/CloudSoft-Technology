import { Link } from "react-router-dom";
import { solutionTracks, industries, leadershipNotes, executiveMetrics } from "../content/siteContent";
import { CTASection, PageHero, SectionHeading } from "../components/Layout";
import { Reveal, CounterGrid, GlowCard } from "../components/AnimationProvider";

const industryDetails = [
  { name: "Fintech & Banking", icon: "🏦", tagline: "Intelligent risk, compliance, and customer trust" },
  { name: "Healthcare & MedTech", icon: "🏥", tagline: "Patient-first platforms with HIPAA compliance" },
  { name: "SaaS & Cloud", icon: "☁️", tagline: "Scale-ready architecture and growth systems" },
  { name: "E-Commerce & Retail", icon: "🛒", tagline: "Conversion-optimized shopping experiences" },
  { name: "Manufacturing & IoT", icon: "🏭", tagline: "Smart factory dashboards and predictive ops" },
  { name: "Logistics & Supply Chain", icon: "🚛", tagline: "Real-time visibility and route optimization" },
  { name: "EdTech & Learning", icon: "🎓", tagline: "Engaging learning with adaptive difficulty" },
  { name: "Media & Entertainment", icon: "🎬", tagline: "Content platforms with intelligent curation" },
];

export function SolutionsPage() {
  return (
    <>
      {/* ── Hero ── */}
      <PageHero
        badge="Solutions"
        title="Outcome-focused systems architected around real business problems."
        description="We don't sell technology — we engineer business outcomes. Each solution track is designed to solve a specific category of business challenge with precision, speed, and premium execution quality."
      >
        <div className="hero-actions" style={{ marginTop: 24 }}>
          <Link className="button button-solid" to="/contact">💬 Discuss Your Roadmap</Link>
          <Link className="button button-outline" to="/case-studies">View Case Studies →</Link>
        </div>
      </PageHero>

      {/* ── Solution Tracks ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Solution Tracks" title="Four strategic tracks, each designed around specific business outcomes." />
          </Reveal>
          <div className="card-grid two-up">
            {solutionTracks.map((track, i) => (
              <Reveal key={track.title} delay={i * 100}>
                <GlowCard className="glass-card service-card large-card">
                  <div className="solution-icon">{track.icon}</div>
                  <h3>{track.title}</h3>
                  <p>{track.text}</p>
                  <div className="solution-outcomes">
                    {track.outcomes.map(o => <span key={o} className="solution-outcome">{o}</span>)}
                  </div>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Architecture Visualization ── */}
      <section className="content-section alternate-surface premium-section">
        <div className="container split-spotlight">
          <Reveal>
            <div className="spotlight-panel">
              <SectionHeading label="✦ Integrated Architecture" title="One delivery hub connecting all four pillars of digital transformation." description="Our solutions don't operate in silos. AI informs web experiences, cloud powers app performance, and data flows seamlessly between all systems." />
              <div style={{ marginTop: 20 }}>
                <Link className="button button-outline" to="/services">Explore Services →</Link>
              </div>
            </div>
          </Reveal>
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

      {/* ── Industry Solutions ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Industry Solutions" title="Deep vertical expertise across 8+ sectors." description="We understand the unique compliance, UX, and scale requirements of each industry we serve." />
          </Reveal>
          <div className="card-grid four-up">
            {industryDetails.map((ind, i) => (
              <Reveal key={ind.name} delay={i * 60}>
                <GlowCard className="glass-card industry-card">
                  <div className="industry-card-icon">{ind.icon}</div>
                  <h4>{ind.name}</h4>
                  <p>{ind.tagline}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── How We Operate ── */}
      <section className="content-section alternate-surface premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ How We Operate" title="Principles that drive every engagement." />
          </Reveal>
          <div className="card-grid three-up">
            {leadershipNotes.map((note, i) => (
              <Reveal key={note.title} delay={i * 100}>
                <GlowCard className="glass-card value-card">
                  <div className="value-card-icon">{note.icon}</div>
                  <h3>{note.title}</h3>
                  <p>{note.text}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Results Proof ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Proven Results" title="The metrics that matter — across all engagements." />
          </Reveal>
          <Reveal delay={200}>
            <CounterGrid items={executiveMetrics} />
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
