import { useEffect, useMemo, useState } from "react";
import { apiBaseUrl, departmentFilters } from "../content/siteContent";
import { PageHero, SectionHeading } from "../components/Layout";

const authTokenKey = "cs_auth_token";

const defaultJobForm = {
  id: "",
  title: "",
  department: "Engineering",
  location: "Hazaribagh, Jharkhand, India",
  type: "Full-time",
  experience: "",
  salaryRange: "",
  skills: "",
  summary: "",
  description: "",
  visibility: "public",
  publishDate: new Date().toISOString().slice(0, 10),
  expiryDate: "",
  screeningQuestions: "",
  workflowStages: "Application Review, Recruiter Screen, Technical Interview, Offer",
  status: "active",
};

const defaultMemberForm = {
  name: "",
  email: "",
  role: "Recruiter",
  password: "",
};

const defaultMessageForm = {
  candidateName: "",
  candidateEmail: "",
  subject: "",
  body: "",
  template: "Interview Invite",
};

const defaultSettings = {
  departments: ["Engineering", "Design", "AI & ML", "Cloud & DevOps", "Product", "HR", "Sales"],
  locations: ["Hazaribagh, Jharkhand, India", "Remote"],
  jobTypes: ["Full-time", "Part-time", "Contract", "Internship"],
  emailTemplates: {
    applicationReceived: "",
    interviewInvite: "",
    rejection: "",
  },
  consentText: "",
  customFields: [],
  branding: {
    primaryColor: "#4f7cff",
    secondaryColor: "#18b5ff",
    logoText: "CloudSoft Technology",
  },
};

const appStatusOptions = ["New", "Reviewed", "Shortlisted", "Interview", "Offer", "Hired", "Rejected", "Withdrawn"];

const demoAccounts = [
  { label: "Recruiter", email: "recruiter@cloudsofttechnology.in", password: "Recruiter@123" },
  { label: "HR", email: "hr@cloudsofttechnology.in", password: "HR@123" },
  { label: "Admin", email: "admin@cloudsofttechnology.in", password: "Admin@123" },
];

const roleMeta = {
  Recruiter: {
    badge: "Recruiter Workspace",
    accent: "#18b5ff",
    title: "Manage live roles and candidate movement.",
    tabs: [
      { key: "overview", label: "Overview" },
      { key: "roles", label: "Roles" },
      { key: "candidates", label: "Candidates" },
      { key: "reports", label: "Reports" },
      { key: "messages", label: "Messages" },
    ],
  },
  HR: {
    badge: "HR Review Workspace",
    accent: "#8b5cf6",
    title: "Review pipeline quality and move candidates forward.",
    tabs: [
      { key: "overview", label: "Overview" },
      { key: "candidates", label: "Candidate Review" },
      { key: "reports", label: "Reports" },
      { key: "messages", label: "Messages" },
    ],
  },
  Admin: {
    badge: "Admin Control Center",
    accent: "#22c55e",
    title: "Oversee jobs, team access, settings, and audit history.",
    tabs: [
      { key: "overview", label: "Overview" },
      { key: "roles", label: "Roles" },
      { key: "candidates", label: "Candidates" },
      { key: "reports", label: "Reports" },
      { key: "messages", label: "Messages" },
      { key: "team", label: "Team Access" },
      { key: "settings", label: "Settings" },
      { key: "audit", label: "Audit" },
    ],
  },
};

function getStoredToken() {
  return sessionStorage.getItem(authTokenKey) || "";
}

function formatTimestamp(value) {
  if (!value) return "Just now";
  try {
    return new Date(value).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return value;
  }
}

async function apiRequest(path, options = {}, token = "") {
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(`${apiBaseUrl}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }
  return data;
}

function splitCommaList(value) {
  return String(value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function panelStyle() {
  return {
    padding: 24,
    borderRadius: 18,
    border: "1px solid rgba(255,255,255,0.08)",
    background: "linear-gradient(180deg, rgba(20,18,44,0.96), rgba(12,11,28,0.96))",
    boxShadow: "0 18px 40px rgba(0,0,0,0.18)",
  };
}

function inputStyle() {
  return {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.10)",
    background: "rgba(255,255,255,0.03)",
    color: "var(--text)",
  };
}

function selectStyle() {
  return inputStyle();
}

function fieldGridStyle(columns = 2) {
  return {
    display: "grid",
    gap: 14,
    gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
  };
}

function miniText(text) {
  return <p style={{ margin: 0, color: "var(--muted)", fontSize: ".92rem" }}>{text}</p>;
}

function StatusPill({ value }) {
  const styles = {
    active: { color: "#6af7e1", bg: "rgba(106,247,225,0.14)" },
    draft: { color: "#ffd166", bg: "rgba(255,209,102,0.14)" },
    paused: { color: "#ff9f6b", bg: "rgba(255,159,107,0.14)" },
    public: { color: "#18b5ff", bg: "rgba(24,181,255,0.14)" },
    internal: { color: "#c084fc", bg: "rgba(192,132,252,0.14)" },
    New: { color: "#18b5ff", bg: "rgba(24,181,255,0.14)" },
    Reviewed: { color: "#ffd166", bg: "rgba(255,209,102,0.14)" },
    Shortlisted: { color: "#6af7e1", bg: "rgba(106,247,225,0.14)" },
    Interview: { color: "#c084fc", bg: "rgba(192,132,252,0.14)" },
    Offer: { color: "#f472b6", bg: "rgba(244,114,182,0.14)" },
    Hired: { color: "#22c55e", bg: "rgba(34,197,94,0.14)" },
    Rejected: { color: "#f87171", bg: "rgba(248,113,113,0.14)" },
    Withdrawn: { color: "#94a3b8", bg: "rgba(148,163,184,0.14)" },
    activeMember: { color: "#22c55e", bg: "rgba(34,197,94,0.14)" },
    inactive: { color: "#f87171", bg: "rgba(248,113,113,0.14)" },
  };
  const style = styles[value] || styles.active;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "6px 10px",
        borderRadius: 999,
        background: style.bg,
        color: style.color,
        fontSize: ".78rem",
        fontWeight: 700,
      }}
    >
      {value}
    </span>
  );
}

function Sidebar({ session, activeTab, onTabChange, onSignOut }) {
  const meta = roleMeta[session.role] || roleMeta.Recruiter;

  return (
    <aside style={{ ...panelStyle(), display: "grid", gap: 18, alignContent: "start", height: "fit-content" }}>
      <div>
        <p className="section-badge" style={{ color: meta.accent, marginBottom: 10 }}>{meta.badge}</p>
        <h3 style={{ margin: 0 }}>{session.name}</h3>
        <p style={{ margin: "8px 0 0", color: "var(--muted)" }}>{session.email}</p>
        <p style={{ margin: "10px 0 0", color: "var(--muted)", fontSize: ".92rem" }}>{meta.title}</p>
      </div>

      <div style={{ display: "grid", gap: 8 }}>
        {meta.tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => onTabChange(tab.key)}
            style={{
              textAlign: "left",
              padding: "12px 14px",
              borderRadius: 12,
              border: activeTab === tab.key ? `1px solid ${meta.accent}` : "1px solid rgba(255,255,255,0.06)",
              background: activeTab === tab.key ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.02)",
              color: "var(--text)",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <button type="button" className="button button-outline" onClick={onSignOut}>
        Sign Out
      </button>
    </aside>
  );
}

function Metrics({ metrics }) {
  return (
    <div className="card-grid four-up">
      {metrics.map((metric) => (
        <article key={metric.title} className="glass-card metric-panel" style={{ padding: 20 }}>
          <p className="mini-label">{metric.title}</p>
          <strong style={{ fontSize: "1.95rem", display: "block" }}>{metric.value}</strong>
          <span style={{ color: "var(--muted)", fontSize: ".86rem" }}>{metric.delta}</span>
        </article>
      ))}
    </div>
  );
}

function LoginView({ credentials, setCredentials, onLogin, error, loading }) {
  return (
    <section className="page-section">
      <div className="container">
        <PageHero
          badge="Internal Access"
          title="CloudSoft hiring console"
          description="Private workspace for recruiters, HR reviewers, and company admins. Public visitors should use the careers and candidate portal pages."
          aside={
            <div style={panelStyle()}>
              <SectionHeading label="Access Roles" title="Who uses this console." />
              <div style={{ display: "grid", gap: 12, marginTop: 14 }}>
                <div>
                  <strong>Recruiter</strong>
                  {miniText("Posts roles, manages active listings, and handles candidate movement for owned jobs.")}
                </div>
                <div>
                  <strong>HR Reviewer</strong>
                  {miniText("Reviews submitted applications, keeps pipeline quality high, and updates hiring outcomes.")}
                </div>
                <div>
                  <strong>Admin</strong>
                  {miniText("Controls team access, configuration, audit visibility, and full hiring oversight.")}
                </div>
              </div>
            </div>
          }
        >
          <div style={{ maxWidth: 520, marginTop: 24, ...panelStyle() }}>
            <SectionHeading label="Member Login" title="Sign in to your role-based workspace." />
            <div style={{ display: "grid", gap: 14, marginTop: 18 }}>
              <label>
                <span style={{ display: "block", marginBottom: 8 }}>Company email</span>
                <input
                  style={inputStyle()}
                  value={credentials.email}
                  onChange={(event) => setCredentials((current) => ({ ...current, email: event.target.value }))}
                  placeholder="name@cloudsofttechnology.in"
                />
              </label>
              <label>
                <span style={{ display: "block", marginBottom: 8 }}>Password</span>
                <input
                  type="password"
                  style={inputStyle()}
                  value={credentials.password}
                  onChange={(event) => setCredentials((current) => ({ ...current, password: event.target.value }))}
                  placeholder="Enter your password"
                />
              </label>



              {error ? <p style={{ margin: 0, color: "#fca5a5" }}>{error}</p> : null}

              <button type="button" className="button button-solid" onClick={onLogin} disabled={loading}>
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </div>
          </div>
        </PageHero>
      </div>
    </section>
  );
}

function OverviewPanel({ dashboard, jobs, applications, role }) {
  const liveJobs = jobs.filter((job) => job.status === "active");
  const candidateQueue = applications.filter((app) => app.status === "New" || app.status === "Reviewed");

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <Metrics metrics={dashboard.metrics || []} />

      <div className="split-section">
        <section style={panelStyle()}>
          <SectionHeading
            label="Workspace Summary"
            title={role === "Admin" ? "Everything across the hiring operation." : "Your active hiring picture."}
            description="This overview keeps the most important signals in one place so the team can move quickly."
          />
          <div style={{ display: "grid", gap: 12, marginTop: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 14 }}>
              <span>Active roles</span>
              <strong>{liveJobs.length}</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 14 }}>
              <span>Applications needing review</span>
              <strong>{candidateQueue.length}</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 14 }}>
              <span>Shortlisted candidates</span>
              <strong>{applications.filter((item) => item.status === "Shortlisted").length}</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 14 }}>
              <span>Hired candidates</span>
              <strong>{applications.filter((item) => item.status === "Hired").length}</strong>
            </div>
          </div>
        </section>

        <section style={panelStyle()}>
          <SectionHeading label="How Posting Works" title="Simple workflow for the hiring team." />
          <ol style={{ margin: "14px 0 0", paddingLeft: 18, color: "var(--muted)", display: "grid", gap: 10 }}>
            <li>Go to the <strong style={{ color: "var(--text)" }}>Roles</strong> tab and publish a job.</li>
            <li>The role appears on the public careers page if visibility is set to <strong style={{ color: "var(--text)" }}>public</strong>.</li>
            <li>Candidates apply from the website and land directly in <strong style={{ color: "var(--text)" }}>Candidates</strong>.</li>
            <li>Recruiters and HR update status, notes, rating, and communication logs.</li>
            <li>Admin manages internal access, settings, and audit history.</li>
          </ol>
        </section>
      </div>

      <div className="split-section">
        <section style={panelStyle()}>
          <SectionHeading label="Recent Roles" title="Latest job activity." />
          <div style={{ display: "grid", gap: 14, marginTop: 14 }}>
            {jobs.slice(0, 5).map((job) => (
              <article key={job.id} style={{ paddingBottom: 12, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
                  <strong>{job.title}</strong>
                  <StatusPill value={job.status || "active"} />
                </div>
                <p style={{ margin: "6px 0 0", color: "var(--muted)" }}>
                  {job.department} | {job.location}
                </p>
              </article>
            ))}
            {!jobs.length ? miniText("No roles in this workspace yet.") : null}
          </div>
        </section>

        <section style={panelStyle()}>
          <SectionHeading label="Recent Candidates" title="Newest applications in queue." />
          <div style={{ display: "grid", gap: 14, marginTop: 14 }}>
            {applications.slice(0, 5).map((application) => (
              <article key={application.id} style={{ paddingBottom: 12, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
                  <strong>{application.name}</strong>
                  <StatusPill value={application.status || "New"} />
                </div>
                <p style={{ margin: "6px 0 0", color: "var(--muted)" }}>
                  {application.jobTitle} | {formatTimestamp(application.submittedAt)}
                </p>
              </article>
            ))}
            {!applications.length ? miniText("Applications will show here once candidates start applying.") : null}
          </div>
        </section>
      </div>
    </div>
  );
}

function RolesPanel({
  role,
  jobs,
  jobForm,
  jobMessage,
  onJobFormChange,
  onSubmitJob,
  onEditJob,
  onDuplicateJob,
  onDeleteJob,
  onQuickStatus,
  savingJob,
}) {
  return (
    <div style={{ display: "grid", gap: 24 }}>
      {(role === "Recruiter" || role === "Admin") ? (
        <section style={panelStyle()}>
          <SectionHeading
            label={jobForm.id ? "Edit Role" : "Post a Job"}
            title={jobForm.id ? "Update an existing role." : "Create a professional public or internal role."}
            description="This form is the recruiter workspace. Once published, public roles appear on the careers page automatically."
          />
          <div style={{ ...fieldGridStyle(2), marginTop: 18 }}>
            <label>
              <span style={{ display: "block", marginBottom: 8 }}>Job title</span>
              <input style={inputStyle()} value={jobForm.title} onChange={(event) => onJobFormChange("title", event.target.value)} />
            </label>
            <label>
              <span style={{ display: "block", marginBottom: 8 }}>Department</span>
              <select style={selectStyle()} value={jobForm.department} onChange={(event) => onJobFormChange("department", event.target.value)}>
                {departmentFilters.filter((item) => item !== "All").map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              <span style={{ display: "block", marginBottom: 8 }}>Location</span>
              <input style={inputStyle()} value={jobForm.location} onChange={(event) => onJobFormChange("location", event.target.value)} />
            </label>
            <label>
              <span style={{ display: "block", marginBottom: 8 }}>Employment type</span>
              <select style={selectStyle()} value={jobForm.type} onChange={(event) => onJobFormChange("type", event.target.value)}>
                {["Full-time", "Part-time", "Contract", "Internship"].map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              <span style={{ display: "block", marginBottom: 8 }}>Experience</span>
              <input style={inputStyle()} value={jobForm.experience} onChange={(event) => onJobFormChange("experience", event.target.value)} placeholder="3 to 5 years" />
            </label>
            <label>
              <span style={{ display: "block", marginBottom: 8 }}>Salary range</span>
              <input style={inputStyle()} value={jobForm.salaryRange} onChange={(event) => onJobFormChange("salaryRange", event.target.value)} placeholder="10 to 16 LPA" />
            </label>
            <label>
              <span style={{ display: "block", marginBottom: 8 }}>Visibility</span>
              <select style={selectStyle()} value={jobForm.visibility} onChange={(event) => onJobFormChange("visibility", event.target.value)}>
                <option value="public">Public</option>
                <option value="internal">Internal only</option>
              </select>
            </label>
            <label>
              <span style={{ display: "block", marginBottom: 8 }}>Status</span>
              <select style={selectStyle()} value={jobForm.status} onChange={(event) => onJobFormChange("status", event.target.value)}>
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="draft">Draft</option>
              </select>
            </label>
            <label>
              <span style={{ display: "block", marginBottom: 8 }}>Publish date</span>
              <input type="date" style={inputStyle()} value={jobForm.publishDate} onChange={(event) => onJobFormChange("publishDate", event.target.value)} />
            </label>
            <label>
              <span style={{ display: "block", marginBottom: 8 }}>Expiry date</span>
              <input type="date" style={inputStyle()} value={jobForm.expiryDate} onChange={(event) => onJobFormChange("expiryDate", event.target.value)} />
            </label>
            <label style={{ gridColumn: "1 / -1" }}>
              <span style={{ display: "block", marginBottom: 8 }}>Skills</span>
              <input
                style={inputStyle()}
                value={jobForm.skills}
                onChange={(event) => onJobFormChange("skills", event.target.value)}
                placeholder="React, Node.js, MongoDB, AWS"
              />
            </label>
            <label style={{ gridColumn: "1 / -1" }}>
              <span style={{ display: "block", marginBottom: 8 }}>Role summary</span>
              <textarea style={{ ...inputStyle(), minHeight: 90 }} value={jobForm.summary} onChange={(event) => onJobFormChange("summary", event.target.value)} />
            </label>
            <label style={{ gridColumn: "1 / -1" }}>
              <span style={{ display: "block", marginBottom: 8 }}>Job description</span>
              <textarea style={{ ...inputStyle(), minHeight: 130 }} value={jobForm.description} onChange={(event) => onJobFormChange("description", event.target.value)} />
            </label>
            <label>
              <span style={{ display: "block", marginBottom: 8 }}>Screening questions</span>
              <textarea
                style={{ ...inputStyle(), minHeight: 90 }}
                value={jobForm.screeningQuestions}
                onChange={(event) => onJobFormChange("screeningQuestions", event.target.value)}
                placeholder="Do you have 3+ years of Node.js experience?, Can you work from Jharkhand or remote?"
              />
            </label>
            <label>
              <span style={{ display: "block", marginBottom: 8 }}>Workflow stages</span>
              <textarea
                style={{ ...inputStyle(), minHeight: 90 }}
                value={jobForm.workflowStages}
                onChange={(event) => onJobFormChange("workflowStages", event.target.value)}
                placeholder="Application Review, Recruiter Screen, Technical Interview, Offer"
              />
            </label>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 18 }}>
            <button type="button" className="button button-solid" onClick={onSubmitJob} disabled={savingJob}>
              {savingJob ? "Saving..." : jobForm.id ? "Save Changes" : "Publish Role"}
            </button>
            {jobForm.id ? (
              <button type="button" className="button button-outline" onClick={() => onJobFormChange("__reset__", "")}>
                Cancel Edit
              </button>
            ) : null}
          </div>
          {jobMessage ? <p style={{ margin: "12px 0 0", color: "#93c5fd" }}>{jobMessage}</p> : null}
        </section>
      ) : null}

      <section style={panelStyle()}>
        <SectionHeading
          label="Role Library"
          title={role === "HR" ? "Published roles for review." : "Manage active, paused, and draft roles."}
          description="Recruiters own posting and maintenance. Admin has full visibility. HR can monitor without job editing noise."
        />

        <div style={{ display: "grid", gap: 14, marginTop: 18 }}>
          {jobs.map((job) => (
            <article key={job.id} style={{ padding: 18, borderRadius: 14, border: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between", alignItems: "start" }}>
                <div>
                  <strong style={{ fontSize: "1.05rem" }}>{job.title}</strong>
                  <p style={{ margin: "8px 0 0", color: "var(--muted)" }}>
                    {job.department} | {job.location} | {job.type}
                  </p>
                  <p style={{ margin: "8px 0 0", color: "var(--muted)", fontSize: ".88rem" }}>
                    Updated {formatTimestamp(job.updatedAt || job.createdAt)}
                  </p>
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "flex-end" }}>
                  <StatusPill value={job.status || "active"} />
                  <StatusPill value={job.visibility || "public"} />
                </div>
              </div>

              <p style={{ margin: "14px 0 0", color: "var(--muted)" }}>{job.summary || "No summary added yet."}</p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 16 }}>
                {(role === "Recruiter" || role === "Admin") ? (
                  <>
                    <button type="button" className="button button-outline" onClick={() => onEditJob(job)}>Edit</button>
                    <button type="button" className="button button-outline" onClick={() => onDuplicateJob(job.id)}>Duplicate</button>
                    <button
                      type="button"
                      className="button button-outline"
                      onClick={() => onQuickStatus(job.id, job.status === "active" ? "paused" : "active")}
                    >
                      {job.status === "active" ? "Pause" : "Activate"}
                    </button>
                    <button type="button" className="button button-outline" onClick={() => onDeleteJob(job.id)}>
                      Delete
                    </button>
                  </>
                ) : null}
              </div>
            </article>
          ))}
          {!jobs.length ? miniText("No jobs available in this workspace yet.") : null}
        </div>
      </section>
    </div>
  );
}

function CandidateReviewPanel({
  applications,
  selectedApplicationId,
  setSelectedApplicationId,
  reviewDraft,
  setReviewDraft,
  onStatusChange,
  onSaveReview,
}) {
  const selected = applications.find((item) => item.id === selectedApplicationId) || applications[0] || null;

  useEffect(() => {
    if (!selected) return;
    setReviewDraft({
      status: selected.status || "New",
      rating: String(selected.rating || 0),
      internalNotes: selected.internalNotes || "",
    });
  }, [selected?.id]);

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <div className="split-section">
        <section style={panelStyle()}>
          <SectionHeading
            label="Candidate Pipeline"
            title="Review applications and move them forward."
            description="Recruiters and HR share one clean review workspace instead of mixing candidate data into the public site."
          />
          <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
            {applications.map((application) => (
              <button
                key={application.id}
                type="button"
                onClick={() => setSelectedApplicationId(application.id)}
                style={{
                  textAlign: "left",
                  padding: 16,
                  borderRadius: 14,
                  border: selected?.id === application.id ? "1px solid rgba(24,181,255,0.7)" : "1px solid rgba(255,255,255,0.07)",
                  background: selected?.id === application.id ? "rgba(24,181,255,0.08)" : "rgba(255,255,255,0.02)",
                  color: "var(--text)",
                  cursor: "pointer",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
                  <strong>{application.name}</strong>
                  <StatusPill value={application.status || "New"} />
                </div>
                <p style={{ margin: "8px 0 0", color: "var(--muted)" }}>{application.jobTitle}</p>
                <p style={{ margin: "6px 0 0", color: "var(--muted)", fontSize: ".85rem" }}>
                  {application.email} | {formatTimestamp(application.submittedAt)}
                </p>
              </button>
            ))}
            {!applications.length ? miniText("No applications have been submitted yet.") : null}
          </div>
        </section>

        <section style={panelStyle()}>
          <SectionHeading label="Application Review" title={selected ? selected.name : "Select a candidate"} />
          {selected ? (
            <div style={{ display: "grid", gap: 14, marginTop: 16 }}>
              <div style={{ ...fieldGridStyle(2) }}>
                <div>
                  <strong>{selected.jobTitle}</strong>
                  <p style={{ margin: "8px 0 0", color: "var(--muted)" }}>{selected.department} | {selected.location}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <StatusPill value={selected.status || "New"} />
                </div>
              </div>

              <div style={{ ...fieldGridStyle(2) }}>
                <div>{miniText(`Email: ${selected.email || "-"}`)}</div>
                <div>{miniText(`Phone: ${selected.phone || "-"}`)}</div>
                <div>{miniText(`Current location: ${selected.currentLocation || "-"}`)}</div>
                <div>{miniText(`Current company: ${selected.currentCompany || "-"}`)}</div>
                <div>{miniText(`Experience: ${selected.experienceYears || "-"}`)}</div>
                <div>{miniText(`Expected CTC: ${selected.expectedCtc || "-"}`)}</div>
                <div>{miniText(`Notice period: ${selected.noticePeriod || "-"}`)}</div>
                <div>{miniText(`Portfolio: ${selected.portfolio || "-"}`)}</div>
              </div>

              {selected.photoUrl ? (
                <div>
                  <p className="mini-label">Profile photo</p>
                  <img
                    src={selected.photoUrl}
                    alt={selected.name}
                    style={{ width: 72, height: 72, borderRadius: 14, objectFit: "cover", border: "1px solid rgba(255,255,255,0.08)" }}
                  />
                </div>
              ) : null}

              {selected.resumeDataUrl ? (
                <div>
                  <p className="mini-label">Resume</p>
                  <a href={selected.resumeDataUrl} download={selected.resumeName || "resume"} style={{ color: "#7dd3fc" }}>
                    Download {selected.resumeName || "resume"}
                  </a>
                </div>
              ) : null}

              {selected.coverLetter ? (
                <div>
                  <p className="mini-label">Cover letter</p>
                  <p style={{ margin: 0, color: "var(--muted)" }}>{selected.coverLetter}</p>
                </div>
              ) : null}

              {Array.isArray(selected.screeningAnswers) && selected.screeningAnswers.length ? (
                <div>
                  <p className="mini-label">Screening answers</p>
                  <div style={{ display: "grid", gap: 8 }}>
                    {selected.screeningAnswers.map((item, index) => (
                      <div key={`${item.question}-${index}`} style={{ padding: 12, borderRadius: 12, background: "rgba(255,255,255,0.02)" }}>
                        <strong style={{ display: "block", marginBottom: 6 }}>{item.question}</strong>
                        <span style={{ color: "var(--muted)" }}>{item.answer || "No answer provided"}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              <div style={fieldGridStyle(2)}>
                <label>
                  <span style={{ display: "block", marginBottom: 8 }}>Status</span>
                  <select
                    style={selectStyle()}
                    value={reviewDraft.status}
                    onChange={(event) => setReviewDraft((current) => ({ ...current, status: event.target.value }))}
                  >
                    {appStatusOptions.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </label>
                <label>
                  <span style={{ display: "block", marginBottom: 8 }}>Rating</span>
                  <select
                    style={selectStyle()}
                    value={reviewDraft.rating}
                    onChange={(event) => setReviewDraft((current) => ({ ...current, rating: event.target.value }))}
                  >
                    {["0", "1", "2", "3", "4", "5"].map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </label>
              </div>

              <label>
                <span style={{ display: "block", marginBottom: 8 }}>Internal notes</span>
                <textarea
                  style={{ ...inputStyle(), minHeight: 130 }}
                  value={reviewDraft.internalNotes}
                  onChange={(event) => setReviewDraft((current) => ({ ...current, internalNotes: event.target.value }))}
                />
              </label>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                <button type="button" className="button button-solid" onClick={() => onSaveReview(selected.id, reviewDraft)}>
                  Save Review
                </button>
                <button type="button" className="button button-outline" onClick={() => onStatusChange(selected.id, reviewDraft.status)}>
                  Update Status Only
                </button>
              </div>
            </div>
          ) : (
            <p style={{ marginTop: 16, color: "var(--muted)" }}>Choose a candidate from the left panel to review details.</p>
          )}
        </section>
      </div>
    </div>
  );
}

function ReportsPanel({ reports }) {
  const sourceEntries = Object.entries(reports.bySource || {});

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <Metrics
        metrics={[
          { title: "Jobs", value: String(reports.totals?.jobs || 0), delta: "Roles in this workspace" },
          { title: "Applications", value: String(reports.totals?.applications || 0), delta: "Profiles captured from the website" },
          { title: "Shortlisted", value: String(reports.totals?.shortlisted || 0), delta: "Candidates moved forward" },
          { title: "Hired", value: String(reports.totals?.hired || 0), delta: "Closed successfully" },
        ]}
      />

      <div className="split-section">
        <section style={panelStyle()}>
          <SectionHeading label="Applications by Role" title="Where candidate volume is landing." />
          <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
            {(reports.byJob || []).map((job) => (
              <div key={job.id} style={{ display: "flex", justifyContent: "space-between", gap: 12, paddingBottom: 10, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <div>
                  <strong>{job.title}</strong>
                  <p style={{ margin: "6px 0 0", color: "var(--muted)" }}>{job.status} | {job.visibility}</p>
                </div>
                <strong>{job.applicants}</strong>
              </div>
            ))}
            {!reports.byJob?.length ? miniText("No reporting data yet.") : null}
          </div>
        </section>

        <section style={panelStyle()}>
          <SectionHeading label="Source Mix" title="How candidates are finding CloudSoft." />
          <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
            {sourceEntries.map(([source, count]) => (
              <div key={source} style={{ display: "flex", justifyContent: "space-between", gap: 12, paddingBottom: 10, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <span>{source}</span>
                <strong>{count}</strong>
              </div>
            ))}
            {!sourceEntries.length ? miniText("Source reporting will appear after applications come in.") : null}
          </div>
        </section>
      </div>
    </div>
  );
}

function MessagesPanel({ messageForm, onMessageChange, onSend, communications, messageStatus }) {
  return (
    <div style={{ display: "grid", gap: 24 }}>
      <div className="split-section">
        <section style={panelStyle()}>
          <SectionHeading label="Recruiter Message" title="Store candidate communication records." />
          <div style={{ ...fieldGridStyle(2), marginTop: 16 }}>
            <label>
              <span style={{ display: "block", marginBottom: 8 }}>Candidate name</span>
              <input style={inputStyle()} value={messageForm.candidateName} onChange={(event) => onMessageChange("candidateName", event.target.value)} />
            </label>
            <label>
              <span style={{ display: "block", marginBottom: 8 }}>Candidate email</span>
              <input style={inputStyle()} value={messageForm.candidateEmail} onChange={(event) => onMessageChange("candidateEmail", event.target.value)} />
            </label>
            <label>
              <span style={{ display: "block", marginBottom: 8 }}>Template</span>
              <select style={selectStyle()} value={messageForm.template} onChange={(event) => onMessageChange("template", event.target.value)}>
                {["Interview Invite", "Application Update", "Rejection", "Offer Discussion"].map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              <span style={{ display: "block", marginBottom: 8 }}>Subject</span>
              <input style={inputStyle()} value={messageForm.subject} onChange={(event) => onMessageChange("subject", event.target.value)} />
            </label>
            <label style={{ gridColumn: "1 / -1" }}>
              <span style={{ display: "block", marginBottom: 8 }}>Message body</span>
              <textarea style={{ ...inputStyle(), minHeight: 140 }} value={messageForm.body} onChange={(event) => onMessageChange("body", event.target.value)} />
            </label>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <button type="button" className="button button-solid" onClick={onSend}>Save Message Log</button>
          </div>
          {messageStatus ? <p style={{ margin: "12px 0 0", color: "#93c5fd" }}>{messageStatus}</p> : null}
        </section>

        <section style={panelStyle()}>
          <SectionHeading label="Communication Log" title="Recent messages from the hiring team." />
          <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
            {communications.map((entry) => (
              <article key={entry.id} style={{ paddingBottom: 12, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                  <strong>{entry.subject}</strong>
                  <span style={{ color: "var(--muted)", fontSize: ".84rem" }}>{formatTimestamp(entry.sentAt)}</span>
                </div>
                <p style={{ margin: "6px 0 0", color: "var(--muted)" }}>
                  {entry.candidateName || entry.candidateEmail} | {entry.template}
                </p>
                <p style={{ margin: "6px 0 0", color: "var(--muted)", fontSize: ".88rem" }}>{entry.body}</p>
              </article>
            ))}
            {!communications.length ? miniText("No communication logs recorded yet.") : null}
          </div>
        </section>
      </div>
    </div>
  );
}

function TeamPanel({ members, memberForm, onMemberFormChange, onCreateMember, onToggleMember, memberStatus }) {
  return (
    <div style={{ display: "grid", gap: 24 }}>
      <section style={panelStyle()}>
        <SectionHeading
          label="Team Access"
          title="Create recruiter, HR, and admin accounts."
          description="Only admins can create or disable internal IDs. This is how the company controls who can access the hiring console."
        />
        <div style={{ ...fieldGridStyle(2), marginTop: 16 }}>
          <label>
            <span style={{ display: "block", marginBottom: 8 }}>Full name</span>
            <input style={inputStyle()} value={memberForm.name} onChange={(event) => onMemberFormChange("name", event.target.value)} />
          </label>
          <label>
            <span style={{ display: "block", marginBottom: 8 }}>Company email</span>
            <input style={inputStyle()} value={memberForm.email} onChange={(event) => onMemberFormChange("email", event.target.value)} />
          </label>
          <label>
            <span style={{ display: "block", marginBottom: 8 }}>Role</span>
            <select style={selectStyle()} value={memberForm.role} onChange={(event) => onMemberFormChange("role", event.target.value)}>
              {["Recruiter", "HR", "Admin"].map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
          <label>
            <span style={{ display: "block", marginBottom: 8 }}>Temporary password</span>
            <input type="password" style={inputStyle()} value={memberForm.password} onChange={(event) => onMemberFormChange("password", event.target.value)} />
          </label>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
          <button type="button" className="button button-solid" onClick={onCreateMember}>Create Member ID</button>
        </div>
        {memberStatus ? <p style={{ margin: "12px 0 0", color: "#93c5fd" }}>{memberStatus}</p> : null}
      </section>

      <section style={panelStyle()}>
        <SectionHeading label="Member Directory" title="Current internal access list." />
        <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
          {members.map((member) => (
            <article key={member.id} style={{ padding: 16, borderRadius: 14, border: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "start" }}>
                <div>
                  <strong>{member.name}</strong>
                  <p style={{ margin: "8px 0 0", color: "var(--muted)" }}>{member.email} | {member.role}</p>
                </div>
                <StatusPill value={member.status === "active" ? "activeMember" : "inactive"} />
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
                <button
                  type="button"
                  className="button button-outline"
                  onClick={() => onToggleMember(member.id, member.status === "active" ? "inactive" : "active")}
                >
                  {member.status === "active" ? "Deactivate" : "Activate"}
                </button>
              </div>
            </article>
          ))}
          {!members.length ? miniText("No members found.") : null}
        </div>
      </section>
    </div>
  );
}

function SettingsPanel({ settings, onSettingsChange, onSaveSettings, settingsStatus }) {
  return (
    <section style={panelStyle()}>
      <SectionHeading label="System Settings" title="Core hiring configuration for CloudSoft." />
      <div style={{ ...fieldGridStyle(2), marginTop: 16 }}>
        <label>
          <span style={{ display: "block", marginBottom: 8 }}>Departments</span>
          <textarea
            style={{ ...inputStyle(), minHeight: 90 }}
            value={(settings.departments || []).join(", ")}
            onChange={(event) => onSettingsChange("departments", splitCommaList(event.target.value))}
          />
        </label>
        <label>
          <span style={{ display: "block", marginBottom: 8 }}>Locations</span>
          <textarea
            style={{ ...inputStyle(), minHeight: 90 }}
            value={(settings.locations || []).join(", ")}
            onChange={(event) => onSettingsChange("locations", splitCommaList(event.target.value))}
          />
        </label>
        <label>
          <span style={{ display: "block", marginBottom: 8 }}>Job types</span>
          <textarea
            style={{ ...inputStyle(), minHeight: 90 }}
            value={(settings.jobTypes || []).join(", ")}
            onChange={(event) => onSettingsChange("jobTypes", splitCommaList(event.target.value))}
          />
        </label>
        <label>
          <span style={{ display: "block", marginBottom: 8 }}>Custom fields</span>
          <textarea
            style={{ ...inputStyle(), minHeight: 90 }}
            value={(settings.customFields || []).join(", ")}
            onChange={(event) => onSettingsChange("customFields", splitCommaList(event.target.value))}
          />
        </label>
        <label style={{ gridColumn: "1 / -1" }}>
          <span style={{ display: "block", marginBottom: 8 }}>Consent text</span>
          <textarea
            style={{ ...inputStyle(), minHeight: 90 }}
            value={settings.consentText || ""}
            onChange={(event) => onSettingsChange("consentText", event.target.value)}
          />
        </label>
        <label>
          <span style={{ display: "block", marginBottom: 8 }}>Application received email</span>
          <textarea
            style={{ ...inputStyle(), minHeight: 100 }}
            value={settings.emailTemplates?.applicationReceived || ""}
            onChange={(event) => onSettingsChange("emailTemplates.applicationReceived", event.target.value)}
          />
        </label>
        <label>
          <span style={{ display: "block", marginBottom: 8 }}>Interview invite email</span>
          <textarea
            style={{ ...inputStyle(), minHeight: 100 }}
            value={settings.emailTemplates?.interviewInvite || ""}
            onChange={(event) => onSettingsChange("emailTemplates.interviewInvite", event.target.value)}
          />
        </label>
        <label style={{ gridColumn: "1 / -1" }}>
          <span style={{ display: "block", marginBottom: 8 }}>Rejection email</span>
          <textarea
            style={{ ...inputStyle(), minHeight: 100 }}
            value={settings.emailTemplates?.rejection || ""}
            onChange={(event) => onSettingsChange("emailTemplates.rejection", event.target.value)}
          />
        </label>
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
        <button type="button" className="button button-solid" onClick={onSaveSettings}>Save Settings</button>
      </div>
      {settingsStatus ? <p style={{ margin: "12px 0 0", color: "#93c5fd" }}>{settingsStatus}</p> : null}
    </section>
  );
}

function AuditPanel({ logs }) {
  return (
    <section style={panelStyle()}>
      <SectionHeading label="Audit Trail" title="Recent actions across the hiring system." />
      <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
        {logs.map((log) => (
          <article key={log.id} style={{ paddingBottom: 12, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
              <strong>{log.action}</strong>
              <span style={{ color: "var(--muted)", fontSize: ".84rem" }}>{formatTimestamp(log.createdAt)}</span>
            </div>
            <p style={{ margin: "6px 0 0", color: "var(--muted)" }}>
              {log.actorName || log.actorEmail || "System"} | {log.entityType} | {log.description || "-"}
            </p>
          </article>
        ))}
        {!logs.length ? miniText("No audit logs available.") : null}
      </div>
    </section>
  );
}

function renderTabContent({
  activeTab,
  session,
  dashboard,
  jobs,
  applications,
  reports,
  jobForm,
  jobMessage,
  setJobForm,
  handleSubmitJob,
  handleEditJob,
  handleDuplicateJob,
  handleDeleteJob,
  handleQuickStatus,
  savingJob,
  selectedApplicationId,
  setSelectedApplicationId,
  reviewDraft,
  setReviewDraft,
  handleApplicationStatus,
  handleSaveReview,
  messageForm,
  setMessageForm,
  handleSaveMessage,
  communications,
  messageStatus,
  members,
  memberForm,
  setMemberForm,
  handleCreateMember,
  handleMemberStatus,
  memberStatus,
  settings,
  setSettings,
  handleSaveSettings,
  settingsStatus,
  auditLogs,
}) {
  switch (activeTab) {
    case "overview":
      return <OverviewPanel dashboard={dashboard} jobs={jobs} applications={applications} role={session.role} />;
    case "roles":
      return (
        <RolesPanel
          role={session.role}
          jobs={jobs}
          jobForm={jobForm}
          jobMessage={jobMessage}
          onJobFormChange={(field, value) => {
            if (field === "__reset__") {
              setJobForm(defaultJobForm);
              return;
            }
            setJobForm((current) => ({ ...current, [field]: value }));
          }}
          onSubmitJob={handleSubmitJob}
          onEditJob={handleEditJob}
          onDuplicateJob={handleDuplicateJob}
          onDeleteJob={handleDeleteJob}
          onQuickStatus={handleQuickStatus}
          savingJob={savingJob}
        />
      );
    case "candidates":
      return (
        <CandidateReviewPanel
          applications={applications}
          selectedApplicationId={selectedApplicationId}
          setSelectedApplicationId={setSelectedApplicationId}
          reviewDraft={reviewDraft}
          setReviewDraft={setReviewDraft}
          onStatusChange={handleApplicationStatus}
          onSaveReview={handleSaveReview}
        />
      );
    case "reports":
      return <ReportsPanel reports={reports} />;
    case "messages":
      return (
        <MessagesPanel
          messageForm={messageForm}
          onMessageChange={(field, value) => setMessageForm((current) => ({ ...current, [field]: value }))}
          onSend={handleSaveMessage}
          communications={communications}
          messageStatus={messageStatus}
        />
      );
    case "team":
      return (
        <TeamPanel
          members={members}
          memberForm={memberForm}
          onMemberFormChange={(field, value) => setMemberForm((current) => ({ ...current, [field]: value }))}
          onCreateMember={handleCreateMember}
          onToggleMember={handleMemberStatus}
          memberStatus={memberStatus}
        />
      );
    case "settings":
      return (
        <SettingsPanel
          settings={settings}
          onSettingsChange={(field, value) => {
            if (field.startsWith("emailTemplates.")) {
              const key = field.split(".")[1];
              setSettings((current) => ({
                ...current,
                emailTemplates: {
                  ...(current.emailTemplates || {}),
                  [key]: value,
                },
              }));
              return;
            }
            setSettings((current) => ({ ...current, [field]: value }));
          }}
          onSaveSettings={handleSaveSettings}
          settingsStatus={settingsStatus}
        />
      );
    case "audit":
      return <AuditPanel logs={auditLogs} />;
    default:
      return <OverviewPanel dashboard={dashboard} jobs={jobs} applications={applications} role={session.role} />;
  }
}

export function DashboardPage() {
  const [token, setToken] = useState(getStoredToken());
  const [session, setSession] = useState(null);
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [activeTab, setActiveTab] = useState("overview");
  const [dashboard, setDashboard] = useState({ metrics: [] });
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [reports, setReports] = useState({ totals: {}, byJob: [], bySource: {} });
  const [communications, setCommunications] = useState([]);
  const [members, setMembers] = useState([]);
  const [settings, setSettings] = useState(defaultSettings);
  const [auditLogs, setAuditLogs] = useState([]);
  const [jobForm, setJobForm] = useState(defaultJobForm);
  const [memberForm, setMemberForm] = useState(defaultMemberForm);
  const [messageForm, setMessageForm] = useState(defaultMessageForm);
  const [selectedApplicationId, setSelectedApplicationId] = useState("");
  const [reviewDraft, setReviewDraft] = useState({ status: "New", rating: "0", internalNotes: "" });
  const [loading, setLoading] = useState(Boolean(token));
  const [loginError, setLoginError] = useState("");
  const [pageError, setPageError] = useState("");
  const [jobMessage, setJobMessage] = useState("");
  const [messageStatus, setMessageStatus] = useState("");
  const [memberStatus, setMemberStatus] = useState("");
  const [settingsStatus, setSettingsStatus] = useState("");
  const [savingJob, setSavingJob] = useState(false);

  const roleMetaItem = roleMeta[session?.role] || roleMeta.Recruiter;

  const roleScopedJobs = useMemo(() => jobs, [jobs]);
  const roleScopedApplications = useMemo(() => applications, [applications]);

  async function loadSessionData(currentToken, currentSession) {
    setPageError("");
    const requests = [
      apiRequest("/internal/dashboard", {}, currentToken),
      apiRequest("/internal/jobs", {}, currentToken),
      apiRequest("/internal/applications", {}, currentToken),
      apiRequest("/internal/reports", {}, currentToken),
      apiRequest("/internal/communications", {}, currentToken),
    ];

    if (currentSession.role === "Admin") {
      requests.push(
        apiRequest("/internal/members", {}, currentToken),
        apiRequest("/internal/settings", {}, currentToken),
        apiRequest("/internal/audit-logs", {}, currentToken)
      );
    }

    try {
      const results = await Promise.all(requests);
      const [dashboardData, jobsData, applicationsData, reportsData, communicationsData, membersData, settingsData, auditData] = results;

      setDashboard(dashboardData || { metrics: [] });
      setJobs(jobsData.jobs || []);
      setApplications(applicationsData.applications || []);
      setReports(reportsData || { totals: {}, byJob: [], bySource: {} });
      setCommunications(communicationsData.communications || []);
      setMembers(membersData?.members || []);
      setSettings(settingsData?.settings || defaultSettings);
      setAuditLogs(auditData?.logs || []);
      setSelectedApplicationId((current) => current || applicationsData.applications?.[0]?.id || "");
    } catch (error) {
      setPageError(error.message || "Unable to load dashboard data");
      if (String(error.message || "").toLowerCase().includes("unauthorized") || String(error.message || "").toLowerCase().includes("invalid")) {
        handleSignOut();
      }
    }
  }

  useEffect(() => {
    let cancelled = false;

    async function restore() {
      if (!token) {
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const data = await apiRequest("/auth/me", {}, token);
        if (cancelled) return;
        setSession(data.member);
        setActiveTab((roleMeta[data.member.role] || roleMeta.Recruiter).tabs[0].key);
        await loadSessionData(token, data.member);
      } catch {
        if (cancelled) return;
        sessionStorage.removeItem(authTokenKey);
        setToken("");
        setSession(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    restore();
    return () => {
      cancelled = true;
    };
  }, [token]);

  function handleSignOut() {
    sessionStorage.removeItem(authTokenKey);
    setToken("");
    setSession(null);
    setJobs([]);
    setApplications([]);
    setReports({ totals: {}, byJob: [], bySource: {} });
    setCommunications([]);
    setMembers([]);
    setSettings(defaultSettings);
    setAuditLogs([]);
    setJobForm(defaultJobForm);
    setMemberForm(defaultMemberForm);
    setMessageForm(defaultMessageForm);
    setSelectedApplicationId("");
    setJobMessage("");
    setMessageStatus("");
    setMemberStatus("");
    setSettingsStatus("");
    setActiveTab("overview");
  }

  async function handleLogin() {
    setLoginError("");
    setLoading(true);
    try {
      const data = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify(credentials),
      });
      sessionStorage.setItem(authTokenKey, data.token);
      setToken(data.token);
      setSession(data.member);
      setActiveTab((roleMeta[data.member.role] || roleMeta.Recruiter).tabs[0].key);
    } catch (error) {
      setLoginError(error.message || "Unable to sign in");
    } finally {
      setLoading(false);
    }
  }

  async function refreshConsole() {
    if (!token || !session) return;
    await loadSessionData(token, session);
  }

  async function handleSubmitJob() {
    if (!(session?.role === "Recruiter" || session?.role === "Admin")) return;
    setSavingJob(true);
    setJobMessage("");
    try {
      const payload = {
        title: jobForm.title,
        department: jobForm.department,
        location: jobForm.location,
        type: jobForm.type,
        experience: jobForm.experience,
        salaryRange: jobForm.salaryRange,
        skills: splitCommaList(jobForm.skills),
        summary: jobForm.summary,
        description: jobForm.description,
        visibility: jobForm.visibility,
        publishDate: jobForm.publishDate,
        expiryDate: jobForm.expiryDate,
        screeningQuestions: splitCommaList(jobForm.screeningQuestions).map((question) => ({ question, type: "text" })),
        workflowStages: splitCommaList(jobForm.workflowStages),
        status: jobForm.status,
      };

      if (jobForm.id) {
        await apiRequest(`/internal/jobs/${jobForm.id}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        }, token);
        setJobMessage("Role updated successfully.");
      } else {
        await apiRequest("/internal/jobs", {
          method: "POST",
          body: JSON.stringify(payload),
        }, token);
        setJobMessage("Role published successfully.");
      }

      setJobForm(defaultJobForm);
      await refreshConsole();
    } catch (error) {
      setJobMessage(error.message || "Unable to save role");
    } finally {
      setSavingJob(false);
    }
  }

  function handleEditJob(job) {
    setActiveTab("roles");
    setJobForm({
      id: job.id,
      title: job.title || "",
      department: job.department || "Engineering",
      location: job.location || "Hazaribagh, Jharkhand, India",
      type: job.type || "Full-time",
      experience: job.experience || "",
      salaryRange: job.salaryRange || "",
      skills: Array.isArray(job.skills) ? job.skills.join(", ") : "",
      summary: job.summary || "",
      description: job.description || "",
      visibility: job.visibility || "public",
      publishDate: job.publishDate || new Date().toISOString().slice(0, 10),
      expiryDate: job.expiryDate || "",
      screeningQuestions: Array.isArray(job.screeningQuestions) ? job.screeningQuestions.map((item) => item.question).join(", ") : "",
      workflowStages: Array.isArray(job.workflowStages) ? job.workflowStages.join(", ") : "",
      status: job.status || "active",
    });
    setJobMessage("");
  }

  async function handleDuplicateJob(jobId) {
    try {
      await apiRequest(`/internal/jobs/${jobId}/duplicate`, { method: "POST" }, token);
      setJobMessage("Role duplicated successfully.");
      await refreshConsole();
    } catch (error) {
      setJobMessage(error.message || "Unable to duplicate role");
    }
  }

  async function handleQuickStatus(jobId, status) {
    try {
      await apiRequest(`/internal/jobs/${jobId}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      }, token);
      setJobMessage(`Role marked as ${status}.`);
      await refreshConsole();
    } catch (error) {
      setJobMessage(error.message || "Unable to update role status");
    }
  }

  async function handleDeleteJob(jobId) {
    try {
      await apiRequest(`/internal/jobs/${jobId}`, { method: "DELETE" }, token);
      setJobMessage("Role deleted successfully.");
      if (jobForm.id === jobId) setJobForm(defaultJobForm);
      await refreshConsole();
    } catch (error) {
      setJobMessage(error.message || "Unable to delete role");
    }
  }

  async function handleApplicationStatus(applicationId, status) {
    try {
      await apiRequest(`/internal/applications/${applicationId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      }, token);
      await refreshConsole();
    } catch (error) {
      setPageError(error.message || "Unable to update application status");
    }
  }

  async function handleSaveReview(applicationId, review) {
    try {
      await apiRequest(`/internal/applications/${applicationId}/review`, {
        method: "PATCH",
        body: JSON.stringify({
          status: review.status,
          rating: Number(review.rating || 0),
          internalNotes: review.internalNotes,
        }),
      }, token);
      await refreshConsole();
    } catch (error) {
      setPageError(error.message || "Unable to save candidate review");
    }
  }

  async function handleSaveMessage() {
    setMessageStatus("");
    try {
      await apiRequest("/internal/communications", {
        method: "POST",
        body: JSON.stringify(messageForm),
      }, token);
      setMessageForm(defaultMessageForm);
      setMessageStatus("Communication log saved.");
      await refreshConsole();
    } catch (error) {
      setMessageStatus(error.message || "Unable to save message log");
    }
  }

  async function handleCreateMember() {
    setMemberStatus("");
    try {
      await apiRequest("/internal/members", {
        method: "POST",
        body: JSON.stringify(memberForm),
      }, token);
      setMemberForm(defaultMemberForm);
      setMemberStatus("Member ID created successfully.");
      await refreshConsole();
    } catch (error) {
      setMemberStatus(error.message || "Unable to create member");
    }
  }

  async function handleMemberStatus(memberId, status) {
    setMemberStatus("");
    try {
      await apiRequest(`/internal/members/${memberId}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      }, token);
      setMemberStatus(`Member marked ${status}.`);
      await refreshConsole();
    } catch (error) {
      setMemberStatus(error.message || "Unable to update member");
    }
  }

  async function handleSaveSettings() {
    setSettingsStatus("");
    try {
      await apiRequest("/internal/settings", {
        method: "PATCH",
        body: JSON.stringify(settings),
      }, token);
      setSettingsStatus("Settings updated successfully.");
      await refreshConsole();
    } catch (error) {
      setSettingsStatus(error.message || "Unable to save settings");
    }
  }

  if (!session) {
    return <LoginView credentials={credentials} setCredentials={setCredentials} onLogin={handleLogin} error={loginError} loading={loading} />;
  }

  return (
    <section className="page-section">
      <div className="container" style={{ display: "grid", gap: 24 }}>
        <PageHero
          badge={roleMetaItem.badge}
          title={session.role === "Admin" ? "Hiring operations control center" : session.role === "HR" ? "Candidate review workspace" : "Recruiter operations workspace"}
          description="Internal dashboard for CloudSoft members only. Public jobs live on the careers site, while recruiter and admin work stays here."
          actions={
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <button type="button" className="button button-solid" onClick={refreshConsole}>Refresh Data</button>
              {(session.role === "Recruiter" || session.role === "Admin") ? (
                <button type="button" className="button button-outline" onClick={() => setActiveTab("roles")}>Post a Job</button>
              ) : null}
              <button type="button" className="button button-outline" onClick={() => setActiveTab("candidates")}>Review Candidates</button>
            </div>
          }
          aside={
            <div style={panelStyle()}>
              <SectionHeading label="Workspace Rules" title="Cleaner split between public and internal areas." />
              <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
                {miniText("Public website: careers page, job details, candidate apply flow, and candidate portal.")}
                {miniText("Recruiter workspace: role posting, role edits, candidate pipeline, and communication logs.")}
                {miniText("Admin workspace: internal access, settings, and audit visibility.")}
              </div>
            </div>
          }
        />

        {pageError ? (
          <div style={{ ...panelStyle(), padding: 18, color: "#fca5a5" }}>
            {pageError}
          </div>
        ) : null}

        <div
          style={{
            display: "grid",
            gap: 24,
            gridTemplateColumns: "280px minmax(0, 1fr)",
            alignItems: "start",
          }}
        >
          <Sidebar session={session} activeTab={activeTab} onTabChange={setActiveTab} onSignOut={handleSignOut} />

          <div style={{ display: "grid", gap: 24 }}>
            {renderTabContent({
              activeTab,
              session,
              dashboard,
              jobs: roleScopedJobs,
              applications: roleScopedApplications,
              reports,
              jobForm,
              jobMessage,
              setJobForm,
              handleSubmitJob,
              handleEditJob,
              handleDuplicateJob,
              handleDeleteJob,
              handleQuickStatus,
              savingJob,
              selectedApplicationId,
              setSelectedApplicationId,
              reviewDraft,
              setReviewDraft,
              handleApplicationStatus,
              handleSaveReview,
              messageForm,
              setMessageForm,
              handleSaveMessage,
              communications,
              messageStatus,
              members,
              memberForm,
              setMemberForm,
              handleCreateMember,
              handleMemberStatus,
              memberStatus,
              settings,
              setSettings,
              handleSaveSettings,
              settingsStatus,
              auditLogs,
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
