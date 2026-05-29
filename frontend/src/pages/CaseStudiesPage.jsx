import { Link } from "react-router-dom";
import { caseStudies, testimonials } from "../content/siteContent";
import { CTASection, PageHero, SectionHeading } from "../components/Layout";
import { Reveal, CounterGrid, GlowCard, Counter } from "../components/AnimationProvider";

const aggregateStats = [
  { value: "6", label: "Projects Showcased", icon: "📁" },
  { value: "34%", label: "Avg Conversion Lift", icon: "📈" },
  { value: "99.1%", label: "Accuracy Achieved", icon: "🎯" },
  { value: "$4.2M", label: "Revenue Generated", icon: "💰" },
];

const methodology = [
  { num: "01", title: "Discover", text: "Deep-dive into business goals, pain points, and technical landscape." },
  { num: "02", title: "Design", text: "Premium UX/UI, architecture blueprints, and validation sprints." },
  { num: "03", title: "Build", text: "Agile engineering with CI/CD, testing, and weekly demos." },
  { num: "04", title: "Scale", text: "Launch, monitor, optimize, and continuously improve." },
];

export function CaseStudiesPage() {
  const featured = caseStudies[0];
  const rest = caseStudies.slice(1);

  return (
    <>
      {/* ── Hero ── */}
      <PageHero
        badge="Case Studies"
        title="Real results that prove premium design + strong execution = business growth."
        description="Every project below represents a business transformation — not just a website or app build. We measure success in revenue impact, user engagement, and operational efficiency."
      >
        <div className="hero-actions" style={{ marginTop: 24 }}>
          <Link className="button button-solid" to="/contact">🚀 Start Your Project</Link>
        </div>
      </PageHero>

      {/* ── Featured Case Study ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <div className="featured-case">
              <p className="mini-label">⭐ Featured Project</p>
              <p className="section-badge">{featured.category}</p>
              <h2>{featured.client}</h2>
              <span className="featured-case-outcome">{featured.outcome}</span>
              <p>{featured.detail}</p>
              <div className="featured-case-metrics">
                {featured.metrics.map(m => (
                  <div key={m.label} className="featured-case-metric">
                    <Counter value={m.value} label={m.label} />
                  </div>
                ))}
              </div>
              <div className="featured-case-footer">
                <div className="tech-chips">
                  {featured.techUsed.map(t => <span key={t} className="tech-chip">{t}</span>)}
                </div>
                <span className="timeline-badge">⏱ {featured.timeline}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Case Study Grid ── */}
      <section className="content-section alternate-surface premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ All Projects" title="Enterprise transformations across AI, Cloud, Web & App." />
          </Reveal>
          <div className="card-grid three-up">
            {rest.map((study, index) => (
              <Reveal key={study.client} delay={index * 100}>
                <GlowCard className="glass-card case-card elevated-card" color={`${study.color}22`}>
                  <div className="case-accent-bar" style={{ background: study.color }} />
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
                  <div className="tech-chips">
                    {study.techUsed.map(t => <span key={t} className="tech-chip">{t}</span>)}
                  </div>
                  <span className="timeline-badge">⏱ {study.timeline}</span>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Results Counter ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Aggregate Impact" title="The numbers behind our engineering excellence." />
          </Reveal>
          <Reveal delay={200}>
            <CounterGrid items={aggregateStats} />
          </Reveal>
        </div>
      </section>

      {/* ── Methodology ── */}
      <section className="content-section alternate-surface premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Our Methodology" title="How we consistently deliver exceptional results." />
          </Reveal>
          <div className="card-grid four-up">
            {methodology.map((m, i) => (
              <Reveal key={m.num} delay={i * 100}>
                <GlowCard className="glass-card methodology-card">
                  <div className="process-step">{m.num}</div>
                  <h4>{m.title}</h4>
                  <p>{m.text}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Client Voice" title="Feedback from the leaders we serve." />
          </Reveal>
          <div className="card-grid three-up">
            {testimonials.map((item, i) => (
              <Reveal key={item.author} delay={i * 100}>
                <article className="glass-card quote-card">
                  <div className="testimonial-index">{`0${i + 1}`}</div>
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
