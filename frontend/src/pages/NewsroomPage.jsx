import { useState } from "react";
import { Link } from "react-router-dom";
import { newsroomStories, newsCategories, mediaKit } from "../content/companyContent";
import { CTASection, PageHero, SectionHeading } from "../components/Layout";
import { Reveal, GlowCard } from "../components/AnimationProvider";

const typeColors = {
  "Press Release": "#00CEFF",
  "Company Update": "#6C5CE7",
  Partnership: "#6AF7E1",
  "Leadership Note": "#C44CFF",
  "Media Coverage": "#FFD93D",
  Event: "#FF6B9D",
};

export function NewsroomPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const featured = newsroomStories.find((s) => s.featured);
  const filtered = activeFilter === "All"
    ? newsroomStories.filter((s) => !s.featured)
    : newsroomStories.filter((s) => s.type === activeFilter && !s.featured);

  return (
    <>
      <PageHero
        badge="Newsroom"
        title="Company updates, press releases, and industry announcements."
        description="The latest from CloudSoft Technology — product launches, partnerships, leadership insights, and media coverage."
      >
        <div className="hero-actions" style={{ marginTop: 24 }}>
          <Link className="button button-solid" to="/contact">📧 Press Inquiries</Link>
          <Link className="button button-outline" to="/about">About CloudSoft →</Link>
        </div>
      </PageHero>

      {/* ── Featured Story ── */}
      {featured && (
        <section className="content-section">
          <div className="container">
            <Reveal>
              <GlowCard className="glass-card newsroom-featured">
                <div className="newsroom-featured-inner">
                  <span className="insight-category-badge" style={{ background: (typeColors[featured.type] || "#00CEFF") + "22", color: typeColors[featured.type] || "#00CEFF" }}>
                    {featured.type}
                  </span>
                  <h2>{featured.title}</h2>
                  <p>{featured.summary}</p>
                  <div className="insight-meta">
                    <span>{featured.date}</span>
                  </div>
                  <button className="button button-solid" style={{ marginTop: 16 }}>Read Full Story →</button>
                </div>
              </GlowCard>
            </Reveal>
          </div>
        </section>
      )}

      {/* ── Category Filters ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ All Updates" title="Browse by category." />
          </Reveal>
          <Reveal delay={100}>
            <div className="insight-filters">
              {newsCategories.map((cat) => (
                <button
                  key={cat}
                  className={`insight-filter-btn${activeFilter === cat ? " insight-filter-active" : ""}`}
                  onClick={() => setActiveFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="card-grid three-up">
            {filtered.map((story, index) => (
              <Reveal key={story.title} delay={index * 60}>
                <GlowCard className="glass-card newsroom-card">
                  <div className="newsroom-card-top">
                    <span className="insight-category-badge" style={{ background: (typeColors[story.type] || "#00CEFF") + "22", color: typeColors[story.type] || "#00CEFF" }}>
                      {story.type}
                    </span>
                    <span style={{ color: "var(--muted)", fontSize: "0.8rem" }}>{story.date}</span>
                  </div>
                  <h3>{story.title}</h3>
                  <p style={{ color: "var(--muted)", lineHeight: 1.7 }}>{story.summary}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Media Kit ── */}
      <section className="content-section alternate-surface premium-section">
        <div className="container split-section">
          <Reveal>
            <div>
              <SectionHeading label="✦ Media Kit" title="Resources for journalists and media professionals." />
              <p style={{ color: "var(--muted)", marginTop: 14, lineHeight: 1.7, maxWidth: 420 }}>
                Download our brand assets, company fact sheet, and executive headshots for media coverage.
              </p>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="card-grid two-up" style={{ gap: 16 }}>
              <GlowCard className="glass-card" style={{ padding: 24 }}>
                <h4>📄 Brand Guidelines</h4>
                <p style={{ color: "var(--muted)", margin: "8px 0 16px" }}>{mediaKit.brandGuidelines}</p>
                <button className="button button-outline">Download PDF</button>
              </GlowCard>
              <GlowCard className="glass-card" style={{ padding: 24 }}>
                <h4>🏢 Company Facts</h4>
                <div style={{ display: "grid", gap: 6, marginTop: 8 }}>
                  <span style={{ color: "var(--muted)", fontSize: "0.85rem" }}>Founded: {mediaKit.companyFacts.founded}</span>
                  <span style={{ color: "var(--muted)", fontSize: "0.85rem" }}>HQ: {mediaKit.companyFacts.headquarters}</span>
                  <span style={{ color: "var(--muted)", fontSize: "0.85rem" }}>Team: {mediaKit.companyFacts.employees}</span>
                  <span style={{ color: "var(--muted)", fontSize: "0.85rem" }}>Programs: {mediaKit.companyFacts.programsDelivered}</span>
                </div>
              </GlowCard>
              <GlowCard className="glass-card" style={{ padding: 24, gridColumn: "1 / -1" }}>
                <h4>📧 Press Contact</h4>
                <p style={{ color: "var(--muted)", margin: "8px 0 0" }}>
                  {mediaKit.pressContact.name} · <a href={`mailto:${mediaKit.pressContact.email}`} style={{ color: "var(--accent)" }}>{mediaKit.pressContact.email}</a> · {mediaKit.pressContact.phone}
                </p>
              </GlowCard>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
