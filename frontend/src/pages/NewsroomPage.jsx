import { Link } from "react-router-dom";
import { newsroomStories } from "../content/companyContent";
import { CTASection, PageHero, SectionHeading } from "../components/Layout";
import { Reveal } from "../components/AnimationProvider";

export function NewsroomPage() {
  return (
    <>
      <PageHero
        badge="Newsroom"
        title="Company updates, announcements, and leadership notes."
        description="A clean place for company news, delivery updates, press-ready announcements, and perspective from the CloudSoft team."
      >
        <div className="hero-actions" style={{ marginTop: 24 }}>
          <Link className="button button-solid" to="/contact">Press and partnerships</Link>
          <Link className="button button-outline" to="/about">About CloudSoft</Link>
        </div>
      </PageHero>

      <section className="content-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="Latest Stories" title="Recent updates from CloudSoft." />
          </Reveal>
          <div className="card-grid three-up">
            {newsroomStories.map((story, index) => (
              <Reveal key={story.title} delay={index * 90}>
                <article className="glass-card" style={{ padding: 24, minHeight: 260 }}>
                  <p className="mini-label" style={{ marginBottom: 10 }}>{story.type}</p>
                  <h3 style={{ marginBottom: 10 }}>{story.title}</h3>
                  <p style={{ color: "var(--muted)", margin: "0 0 14px" }}>{story.date}</p>
                  <p style={{ color: "var(--muted)", lineHeight: 1.7, margin: 0 }}>{story.summary}</p>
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
