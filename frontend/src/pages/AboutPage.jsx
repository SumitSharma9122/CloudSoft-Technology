import { Link } from "react-router-dom";
import {
  aboutStats, companyValues, companyTimeline, leadershipNotes,
  globalPresence, cultureHighlights, foundersData, certifications
} from "../content/siteContent";
import { CTASection, PageHero, SectionHeading } from "../components/Layout";
import { Reveal, CounterGrid, GlowCard, TimelineItem } from "../components/AnimationProvider";

export function AboutPage() {
  return (
    <>
      {/* ── Hero ── */}
      <PageHero
        badge="About CloudSoft"
        title="We make ambitious companies look and operate like industry leaders."
        description="CloudSoft Technology is a premium AI, Cloud, Web & App engineering company founded on one conviction: every business deserves technology that looks extraordinary, performs flawlessly, and creates undeniable competitive advantage."
      >
        <div className="hero-actions" style={{ marginTop: 24 }}>
          <Link className="button button-solid" to="/contact">🤝 Partner With Us</Link>
          <Link className="button button-outline" to="/careers">Join Our Team →</Link>
        </div>
      </PageHero>

      {/* ── Company Stats ── */}
      <section className="content-section">
        <div className="container">
          <Reveal>
            <CounterGrid items={aboutStats} />
          </Reveal>
        </div>
      </section>

      {/* ── Mission / Vision / Values ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Our Values" title="The principles that guide every decision and every line of code." description="These aren't posters on a wall — they're how we hire, how we work, and how we hold ourselves accountable." />
          </Reveal>
          <div className="card-grid three-up">
            {companyValues.map((val, i) => (
              <Reveal key={val.title} delay={i * 80}>
                <GlowCard className="glass-card value-card">
                  <div className="value-card-icon">{val.icon}</div>
                  <h3>{val.title}</h3>
                  <p>{val.description}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Company Timeline ── */}
      <section className="content-section alternate-surface premium-section">
        <div className="container split-section">
          <Reveal>
            <div>
              <SectionHeading label="✦ Our Journey" title="From 3 engineers to 120+ — building India's premium engineering brand." />
              <p style={{ color: "var(--muted)", marginTop: 14, lineHeight: 1.7, maxWidth: 420 }}>
                Every milestone represents a step toward our vision: making premium digital engineering accessible to ambitious businesses worldwide.
              </p>
            </div>
          </Reveal>
          <div className="timeline-track">
            {companyTimeline.map((item, i) => (
              <TimelineItem key={item.year} year={item.year} title={item.title} description={item.description} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Meet the Founders ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ The Visionaries" title="Meet the Founders" description="The driving force behind CloudSoft Technology's uncompromising commitment to engineering excellence." />
          </Reveal>
          <div className="card-grid two-up" style={{ marginTop: "2rem" }}>
            {foundersData.map((founder, i) => (
              <Reveal key={founder.name} delay={i * 100}>
                <GlowCard className="glass-card founder-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '3rem 2rem' }}>
                  <img src={founder.image} alt={founder.name} style={{ width: 120, height: 120, borderRadius: '50%', marginBottom: '1.5rem', border: '3px solid var(--accent)' }} />
                  <h3 style={{ marginBottom: '0.25rem', fontSize: '1.5rem' }}>{founder.name}</h3>
                  <p style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{founder.role}</p>
                  <p style={{ color: 'var(--muted)', lineHeight: 1.6, marginBottom: '1.5rem', maxWidth: '400px' }}>{founder.bio}</p>
                  <a href={`mailto:${founder.email}`} className="button button-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', padding: '0.5rem 1rem' }}>
                    ✉️ {founder.email}
                  </a>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Leadership Principles ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Leadership Principles" title="How we think, operate, and deliver — at every level." />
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

      {/* ── Global Presence ── */}
      <section className="content-section alternate-surface premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Our Office" title="Engineering excellence, delivered from Jharkhand." description="Our headquarters in Hazaribagh drives digital transformation for global enterprises and government partners." />
          </Reveal>
          <div className="card-grid" style={{ gridTemplateColumns: "1fr", maxWidth: "600px", margin: "0 auto" }}>
            {globalPresence.map((loc, i) => (
              <Reveal key={loc.region} delay={i * 100}>
                <GlowCard className="glass-card presence-card">
                  <div className="presence-card-icon">{loc.icon}</div>
                  <h4>{loc.region}</h4>
                  <span className="presence-role">{loc.role}</span>
                  <span className="presence-cities">{loc.cities}</span>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Certifications & Partnerships ── */}
      <section className="content-section alternate-surface premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Trust & Compliance" title="Certifications & Partnerships" description="We operate at the highest standards of security, quality, and process maturity required by global enterprises." />
          </Reveal>
          <div className="card-grid three-up">
            {certifications.map((cert, i) => (
              <Reveal key={cert.name} delay={i * 80}>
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

      {/* ── Culture ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Culture" title="Why the best engineers and designers choose CloudSoft." description="We don't just build great products — we build a great place to build great products." />
          </Reveal>
          <div className="card-grid four-up">
            {cultureHighlights.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <GlowCard className="glass-card value-card">
                  <div className="value-card-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section alternate-surface premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="Explore More" title="Additional company pages for a more complete public presence." />
          </Reveal>
          <div className="card-grid three-up">
            {[
              { title: "Meet the Team", text: "Profiles, specialties, and delivery strengths across CloudSoft.", to: "/team" },
              { title: "Newsroom", text: "Company updates, announcements, and leadership notes.", to: "/newsroom" },
              { title: "Impact & Trust", text: "Programs, recognitions, and credibility signals for clients and candidates.", to: "/impact" },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
                <GlowCard className="glass-card value-card">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <Link className="button button-outline" to={item.to}>Open Page</Link>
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
