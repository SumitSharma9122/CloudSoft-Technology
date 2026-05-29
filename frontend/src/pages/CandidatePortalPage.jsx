import { useEffect, useState } from "react";
import { apiBaseUrl, departmentFilters } from "../content/siteContent";
import { PageHero, SectionHeading } from "../components/Layout";

const candidateTokenKey = "cs_candidate_token";

async function apiRequest(path, options = {}, token = "") {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(`${apiBaseUrl}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Request failed");
  return data;
}

export function CandidatePortalPage() {
  const [token, setToken] = useState(() => sessionStorage.getItem(candidateTokenKey) || "");
  const [candidate, setCandidate] = useState(null);
  const [applications, setApplications] = useState([]);
  const [message, setMessage] = useState("");
  const [authMode, setAuthMode] = useState("login");
  const [loginForm, setLoginForm] = useState({ name: "", email: "", password: "" });
  const [alertForm, setAlertForm] = useState({ department: "All", location: "All", type: "All" });

  async function loadCandidateSession(currentToken) {
    const [me, apps] = await Promise.all([
      apiRequest("/candidate-auth/me", {}, currentToken),
      apiRequest("/candidate/applications", {}, currentToken),
    ]);
    setCandidate(me.candidate);
    setApplications(apps.applications || []);
  }

  useEffect(() => {
    if (!token) return;
    loadCandidateSession(token).catch(() => {
      sessionStorage.removeItem(candidateTokenKey);
      setToken("");
      setCandidate(null);
      setApplications([]);
    });
  }, [token]);

  async function handleAuthSubmit(e) {
    e.preventDefault();
    setMessage("");
    try {
      const path = authMode === "register" ? "/candidate-auth/register" : "/candidate-auth/login";
      const body = authMode === "register"
        ? loginForm
        : { email: loginForm.email, password: loginForm.password };
      const data = await apiRequest(path, {
        method: "POST",
        body: JSON.stringify(body),
      });
      sessionStorage.setItem(candidateTokenKey, data.token);
      setToken(data.token);
      setCandidate(data.candidate || null);
      setLoginForm({ name: "", email: "", password: "" });
      await loadCandidateSession(data.token);
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function handleWithdraw(id) {
    try {
      await apiRequest(`/candidate/applications/${id}/withdraw`, { method: "PATCH" }, token);
      await loadCandidateSession(token);
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function handleAlert(e) {
    e.preventDefault();
    try {
      const data = await apiRequest("/candidate/job-alerts", {
        method: "POST",
        body: JSON.stringify(alertForm),
      }, token);
      setMessage(data.message || "Alert saved.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  function handleLogout() {
    sessionStorage.removeItem(candidateTokenKey);
    setToken("");
    setCandidate(null);
    setApplications([]);
  }

  return (
    <>
      <PageHero
        badge="Candidate Portal"
        title="Create your ID and track applications."
        description="Candidates can now create their own account, sign in, manage job alerts, and withdraw applications from one place."
        actions={candidate ? <button className="button button-outline" onClick={handleLogout}>Sign Out</button> : null}
      />

      <section className="content-section">
        <div className="container split-section">
          {!candidate ? (
            <div className="glass-card" style={{ padding: 24 }}>
              <SectionHeading label="Candidate Access" title={authMode === "register" ? "Create your candidate ID." : "Sign in to your portal."} />
              <div className="cr-filters" style={{ marginBottom: 18 }}>
                <button className={`cr-filter-pill ${authMode === "login" ? "cr-filter-on" : ""}`} onClick={() => setAuthMode("login")}>Login</button>
                <button className={`cr-filter-pill ${authMode === "register" ? "cr-filter-on" : ""}`} onClick={() => setAuthMode("register")}>Create Account</button>
              </div>
              <form className="admin-job-form" onSubmit={handleAuthSubmit}>
                {authMode === "register" ? (
                  <div className="admin-field">
                    <label>Full Name</label>
                    <input value={loginForm.name} onChange={(e) => setLoginForm((prev) => ({ ...prev, name: e.target.value }))} required={authMode === "register"} />
                  </div>
                ) : null}
                <div className="admin-field">
                  <label>Email</label>
                  <input type="email" value={loginForm.email} onChange={(e) => setLoginForm((prev) => ({ ...prev, email: e.target.value }))} required />
                </div>
                <div className="admin-field">
                  <label>Password</label>
                  <input type="password" value={loginForm.password} onChange={(e) => setLoginForm((prev) => ({ ...prev, password: e.target.value }))} required />
                </div>
                <div className="admin-form-actions">
                  <button type="submit" className="button button-solid">{authMode === "register" ? "Create ID" : "Sign In"}</button>
                  {message ? <span className="admin-success-msg">{message}</span> : null}
                </div>
              </form>
            </div>
          ) : (
            <div className="glass-card" style={{ padding: 24 }}>
              <SectionHeading label="My Applications" title={`Welcome, ${candidate.name}.`} />
              <div style={{ display: "grid", gap: 14 }}>
                {applications.map((application) => (
                  <div key={application.id} className="glass-card" style={{ padding: 16 }}>
                    <strong>{application.jobTitle}</strong>
                    <p style={{ margin: "6px 0 0", color: "var(--muted)" }}>{application.location}</p>
                    <p style={{ margin: "6px 0 0" }}>Status: {application.status}</p>
                    {application.status !== "Withdrawn" ? (
                      <button className="button button-outline" type="button" onClick={() => handleWithdraw(application.id)}>
                        Withdraw Application
                      </button>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="glass-card" style={{ padding: 24 }}>
            <SectionHeading label="Job Alerts" title="Save your job alert preferences." />
            {candidate ? (
              <form className="admin-job-form" onSubmit={handleAlert}>
                <div className="admin-field">
                  <label>Department</label>
                  <select value={alertForm.department} onChange={(e) => setAlertForm((prev) => ({ ...prev, department: e.target.value }))}>
                    {departmentFilters.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </div>
                <div className="admin-field">
                  <label>Location</label>
                  <input value={alertForm.location} onChange={(e) => setAlertForm((prev) => ({ ...prev, location: e.target.value }))} placeholder="All or Hazaribagh / Remote" />
                </div>
                <div className="admin-field">
                  <label>Job Type</label>
                  <input value={alertForm.type} onChange={(e) => setAlertForm((prev) => ({ ...prev, type: e.target.value }))} placeholder="All / Full-time / Internship" />
                </div>
                <div className="admin-form-actions">
                  <button type="submit" className="button button-solid">Save Alert</button>
                </div>
              </form>
            ) : (
              <p style={{ color: "var(--muted)", margin: 0 }}>Create your candidate ID or sign in first to save alert preferences.</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
