import { useState } from "react";
import { Link } from "react-router-dom";
import { serviceCards, processSteps, techStack, comparisonFeatures, serviceFaqs } from "../content/siteContent";
import { CTASection, PageHero, SectionHeading } from "../components/Layout";
import { Reveal, CounterGrid, GlowCard, TechBadge, AccordionItem } from "../components/AnimationProvider";

const serviceStats = [
  { value: "120+", label: "Programs Delivered", icon: "📊" },
  { value: "4", label: "Service Lines", icon: "⚡" },
  { value: "8+", label: "Industries Served", icon: "🏢" },
  { value: "96%", label: "Delivery Health", icon: "💚" },
];

export function ServicesPage() {
  const [openFaq, setOpenFaq] = useState(-1);

  return (
    <>
      {/* ── Hero ── */}
      <PageHero
        badge="Our Services"
        title="Premium digital engineering — from strategy to scale."
        description="We combine AI intelligence, cloud infrastructure, web excellence, and app innovation into one unified operating model. Every service line is designed to make your business look, operate, and perform like a Fortune 500 leader."
      >
        <div className="hero-actions" style={{ marginTop: 24 }}>
          <Link className="button button-solid" to="/contact">🚀 Start Your Project</Link>
          <Link className="button button-outline" to="/case-studies">See Results →</Link>
        </div>
      </PageHero>

      {/* ── Service Stats ── */}
      <section className="content-section">
        <div className="container">
          <Reveal>
            <CounterGrid items={serviceStats} />
          </Reveal>
        </div>
      </section>

      {/* ── Service Portfolio ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Service Portfolio" title="Four pillars of premium digital engineering." description="Each service line is staffed by senior-led pods with 5+ years average experience, dedicated to shipping at the highest quality bar." />
          </Reveal>
          <div className="card-grid two-up">
            {serviceCards.map((card, i) => (
              <Reveal key={card.title} delay={i * 100}>
                <GlowCard className="glass-card service-card large-card">
                  <div className="card-icon">{card.icon}</div>
                  <p className="mini-label">{card.eyebrow}</p>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <div className="bullet-row">
                    {card.bullets.map(b => <span key={b} className="industry-chip">{b}</span>)}
                  </div>
                  <div className="service-card-stat">
                    <strong>{card.stats.metric}</strong>
                    <span>{card.stats.label}</span>
                  </div>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process Timeline ── */}
      <section className="content-section alternate-surface premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Our Process" title="Discovery to scale — a proven 4-phase methodology." description="Every engagement follows our battle-tested framework that ensures premium quality, predictable timelines, and measurable outcomes." />
          </Reveal>
          <Reveal delay={200}>
            <div className="process-timeline">
              {processSteps.map((step, i) => (
                <div key={step.step} className="process-timeline-step">
                  <div className="process-timeline-num">{step.icon}</div>
                  <h4>{step.title}</h4>
                  <p>{step.description}</p>
                  <div className="process-deliverables">
                    {step.deliverables.map(d => <span key={d} className="process-deliverable">{d}</span>)}
                  </div>
                  <span className="process-duration">{step.duration}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Tech Stack ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Technology Stack" title="Built with the world's best tools — mastered by our engineers." />
          </Reveal>
          <div className="tech-stack-grid">
            {techStack.map((category, ci) => (
              <Reveal key={category.category} delay={ci * 80}>
                <div className="tech-category">
                  <h4>{category.category}</h4>
                  <div className="tech-category-items">
                    {category.items.map((item) => (
                      <TechBadge key={item.name} name={item.name} icon={item.icon} />
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why CloudSoft ── */}
      <section className="content-section alternate-surface premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Why CloudSoft" title="See how we compare to traditional agencies and consultancies." />
          </Reveal>
          <Reveal delay={200}>
            <div className="comparison-table">
              <div className="ct-header">
                <span>Feature</span>
                <span>CloudSoft</span>
                <span>Others</span>
              </div>
              {comparisonFeatures.map((row) => (
                <div key={row.feature} className="ct-row">
                  <span className="ct-feature">{row.feature}</span>
                  <span className="ct-cloudsoft"><span className="ct-check">✓</span> {row.cloudsoft}</span>
                  <span className="ct-others"><span className="ct-x">✗</span> {row.others}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="content-section premium-section">
        <div className="container split-section">
          <Reveal>
            <div>
              <SectionHeading label="✦ FAQ" title="Common questions about working with us." />
              <p style={{ color: "var(--muted)", marginTop: 12, lineHeight: 1.7 }}>
                Can't find your answer? <Link to="/contact" style={{ color: "var(--accent)" }}>Reach out to our team</Link> — we typically respond within 24 hours.
              </p>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div>
              {serviceFaqs.map((faq, i) => (
                <AccordionItem
                  key={faq.q}
                  question={faq.q}
                  answer={faq.a}
                  index={i}
                  isOpen={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
