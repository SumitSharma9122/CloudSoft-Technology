import { useState } from "react";
import { Link } from "react-router-dom";
import { insightCategories, featuredInsight, insightArticles, trendingTopics } from "../content/insightsContent";
import { CTASection, PageHero, SectionHeading } from "../components/Layout";
import { Reveal, GlowCard } from "../components/AnimationProvider";

const categoryColors = {
  Blog: "#00CEFF",
  "White Paper": "#C44CFF",
  Research: "#6AF7E1",
  Event: "#FFD93D",
};

export function InsightsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? insightArticles
    : insightArticles.filter((a) => a.category === activeCategory);

  return (
    <>
      {/* ── Hero ── */}
      <PageHero
        badge="Insights & Thought Leadership"
        title="Ideas that shape the future of enterprise technology."
        description="Research, perspectives, and practical frameworks from CloudSoft's engineering and strategy leaders — helping businesses navigate AI, cloud, and digital transformation."
      >
        <div className="hero-actions" style={{ marginTop: 24 }}>
          <Link className="button button-solid" to="/contact">📩 Subscribe to Updates</Link>
          <Link className="button button-outline" to="/about">About Our Team →</Link>
        </div>
      </PageHero>

      {/* ── Featured Insight ── */}
      <section className="content-section">
        <div className="container">
          <Reveal>
            <GlowCard className="glass-card insight-featured-card">
              <div className="insight-featured-inner">
                <div className="insight-featured-content">
                  <span className="insight-category-badge" style={{ background: categoryColors[featuredInsight.category] + "22", color: categoryColors[featuredInsight.category] }}>
                    {featuredInsight.category}
                  </span>
                  <h2>{featuredInsight.title}</h2>
                  <p>{featuredInsight.description}</p>
                  <div className="insight-meta">
                    <span className="insight-author">{featuredInsight.author}</span>
                    <span className="insight-separator">·</span>
                    <span>{featuredInsight.date}</span>
                    <span className="insight-separator">·</span>
                    <span>{featuredInsight.readTime}</span>
                  </div>
                  <button className="button button-solid" style={{ marginTop: 16 }}>Read Full Report →</button>
                </div>
                <div className="insight-featured-visual">
                  <div className="insight-featured-graphic">
                    <div className="ifg-ring ifg-ring-1" />
                    <div className="ifg-ring ifg-ring-2" />
                    <div className="ifg-core">
                      <span>📊</span>
                      <strong>Featured Report</strong>
                    </div>
                  </div>
                </div>
              </div>
            </GlowCard>
          </Reveal>
        </div>
      </section>

      {/* ── Category Filters ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Latest Insights" title="Explore our latest thinking across AI, cloud, and digital transformation." />
          </Reveal>
          <Reveal delay={100}>
            <div className="insight-filters">
              {insightCategories.map((cat) => (
                <button
                  key={cat}
                  className={`insight-filter-btn${activeCategory === cat ? " insight-filter-active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                  {cat !== "All" && <span className="insight-filter-count">{insightArticles.filter((a) => a.category === cat).length}</span>}
                </button>
              ))}
            </div>
          </Reveal>

          {/* ── Article Grid ── */}
          <div className="card-grid three-up">
            {filtered.map((article, i) => (
              <Reveal key={article.id} delay={i * 60}>
                <GlowCard className="glass-card insight-article-card">
                  <div className="insight-article-top">
                    <span className="insight-category-badge" style={{ background: (categoryColors[article.category] || "#00CEFF") + "22", color: categoryColors[article.category] || "#00CEFF" }}>
                      {article.category}
                    </span>
                    <span className="insight-read-time">{article.readTime}</span>
                  </div>
                  <h3>{article.title}</h3>
                  <p>{article.description}</p>
                  <div className="insight-tags">
                    {article.tags.map((tag) => (
                      <span key={tag} className="insight-tag">{tag}</span>
                    ))}
                  </div>
                  <div className="insight-article-footer">
                    <div className="insight-author-info">
                      <strong>{article.author}</strong>
                      <span>{article.date}</span>
                    </div>
                  </div>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trending Topics ── */}
      <section className="content-section alternate-surface premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Trending Topics" title="What enterprise leaders are reading right now." />
          </Reveal>
          <Reveal delay={100}>
            <div className="insight-trending-grid">
              {trendingTopics.map((topic, i) => (
                <span key={topic} className="insight-trending-pill">{topic}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <GlowCard className="glass-card insight-newsletter-card">
              <div className="insight-newsletter-inner">
                <div>
                  <SectionHeading label="✦ Stay Informed" title="Get the latest insights delivered to your inbox." />
                  <p style={{ color: "var(--muted)", maxWidth: 420, lineHeight: 1.7 }}>
                    Join 2,000+ CTOs, VPs, and engineering leaders who read our monthly insights on AI, cloud, and digital transformation.
                  </p>
                </div>
                <form className="insight-newsletter-form" onSubmit={(e) => { e.preventDefault(); alert("Thanks for subscribing!"); e.target.reset(); }}>
                  <input type="email" placeholder="Enter your email" required />
                  <button type="submit" className="button button-solid">Subscribe →</button>
                </form>
              </div>
            </GlowCard>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
