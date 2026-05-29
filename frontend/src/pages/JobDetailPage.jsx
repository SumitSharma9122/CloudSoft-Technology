import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { apiBaseUrl } from "../content/siteContent";
import { CTASection, PageHero, SectionHeading } from "../components/Layout";

async function apiRequest(path) {
  const response = await fetch(`${apiBaseUrl}${path}`);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Request failed");
  return data;
}

export function JobDetailPage() {
  const { jobId } = useParams();
  const [job, setJob] = useState(null);
  const [similarJobs, setSimilarJobs] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    apiRequest(`/jobs/${jobId}`)
      .then((data) => {
        if (ignore) return;
        setJob(data.job || null);
        setSimilarJobs(data.similarJobs || []);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      });
    return () => {
      ignore = true;
    };
  }, [jobId]);

  if (error) {
    return (
      <section className="content-section">
        <div className="container">
          <div className="glass-card" style={{ padding: 24 }}>
            <p>{error}</p>
            <Link className="button button-outline" to="/careers">Back to Careers</Link>
          </div>
        </div>
      </section>
    );
  }

  if (!job) {
    return (
      <section className="content-section">
        <div className="container">
          <div className="glass-card" style={{ padding: 24 }}>
            <p>Loading role details...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageHero
        badge={job.department}
        title={job.title}
        description={`${job.location} · ${job.type} · ${job.experience || "Open to strong candidates"}`}
        actions={
          <>
            <a className="button button-solid" href={`/careers#open-roles`}>Apply From Careers</a>
            <Link className="button button-outline" to="/candidate-portal">Candidate Portal</Link>
          </>
        }
      />

      <section className="content-section">
        <div className="container split-section">
          <div className="glass-card" style={{ padding: 24 }}>
            <SectionHeading label="Role Overview" title="What this role covers." />
            <p style={{ color: "var(--muted)", lineHeight: 1.8 }}>{job.description || job.summary}</p>
            <div className="cr-skills" style={{ marginTop: 16 }}>
              {(job.skills || []).map((skill) => <span key={skill} className="cr-skill">{skill}</span>)}
            </div>
          </div>
          <div className="glass-card" style={{ padding: 24 }}>
            <SectionHeading label="Role Details" title="Hiring details at a glance." />
            <div style={{ display: "grid", gap: 12 }}>
              <p style={{ margin: 0 }}><strong>Salary:</strong> {job.salaryRange || "Shared during interview process"}</p>
              <p style={{ margin: 0 }}><strong>Visibility:</strong> {job.visibility || "public"}</p>
              <p style={{ margin: 0 }}><strong>Posted:</strong> {job.publishDate || "Open now"}</p>
              <p style={{ margin: 0 }}><strong>Closes:</strong> {job.expiryDate || "Until filled"}</p>
            </div>
            {job.workflowStages?.length ? (
              <>
                <SectionHeading label="Interview Flow" title="What to expect next." />
                <div className="cr-skills">
                  {job.workflowStages.map((stage) => <span key={stage} className="cr-skill">{stage}</span>)}
                </div>
              </>
            ) : null}
          </div>
        </div>
      </section>

      {similarJobs.length ? (
        <section className="content-section">
          <div className="container">
            <SectionHeading label="Similar Roles" title="More openings you may like." />
            <div className="card-grid three-up">
              {similarJobs.map((item) => (
                <article key={item.id} className="glass-card" style={{ padding: 22 }}>
                  <strong>{item.title}</strong>
                  <p style={{ color: "var(--muted)", margin: "8px 0 14px" }}>{item.location}</p>
                  <Link className="button button-outline" to={`/careers/${item.id}`}>View Role</Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CTASection />
    </>
  );
}
