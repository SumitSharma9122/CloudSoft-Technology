import { useEffect, useState, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  apiBaseUrl,
  cultureHighlights,
  careerPerks,
  careerTestimonials,
  careerStats,
  departmentFilters,
} from "../content/siteContent";
import { CTASection, SectionHeading } from "../components/Layout";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  currentLocation: "",
  currentCompany: "",
  experienceYears: "",
  expectedCtc: "",
  noticePeriod: "",
  photoUrl: "",
  role: "",
  portfolio: "",
  coverLetter: "",
  source: "Direct",
  screeningAnswers: [],
  consent: false,
  note: "",
  resumeName: "",
  resumeType: "",
  resumeSize: 0,
  resumeDataUrl: "",
};

async function apiRequest(path, options = {}) {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }
  return data;
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Unable to read selected file"));
    reader.readAsDataURL(file);
  });
}

/* ───── Intersection Observer Hook ───── */
function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function Reveal({ children, className = "", delay = 0, direction = "up" }) {
  const [ref, vis] = useReveal();
  const cls = direction === "left" ? "rv-left" : direction === "right" ? "rv-right" : direction === "scale" ? "rv-scale" : "rv-up";
  return (
    <div ref={ref} className={`rv ${cls} ${vis ? "rv-show" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ───── Animated Counter ───── */
function Counter({ value, label }) {
  const [ref, vis] = useReveal();
  const [display, setDisplay] = useState(value.replace(/[\d.]+/, "0"));
  useEffect(() => {
    if (!vis) return;
    const m = value.match(/[\d.]+/);
    if (!m) { setDisplay(value); return; }
    const target = parseFloat(m[0]);
    const pre = value.substring(0, value.indexOf(m[0]));
    const suf = value.substring(value.indexOf(m[0]) + m[0].length);
    const dur = 2000, start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const e = 1 - Math.pow(1 - p, 4);
      setDisplay(`${pre}${Math.floor(e * target)}${suf}`);
      if (p < 1) requestAnimationFrame(tick); else setDisplay(value);
    };
    requestAnimationFrame(tick);
  }, [vis, value]);
  return (
    <div ref={ref} className="cr-stat">
      <strong>{display}</strong>
      <span>{label}</span>
    </div>
  );
}

/* ───── Department Color System ───── */
const DC = {
  "Engineering":    { bg: "rgba(0,206,255,0.12)", bd: "rgba(0,206,255,0.35)", c: "#00CEFF", g: "linear-gradient(135deg,#00CEFF,#6AF7E1)" },
  "Design":         { bg: "rgba(255,107,157,0.12)", bd: "rgba(255,107,157,0.35)", c: "#FF6B9D", g: "linear-gradient(135deg,#FF6B9D,#C44CFF)" },
  "Cloud & DevOps": { bg: "rgba(106,247,225,0.12)", bd: "rgba(106,247,225,0.35)", c: "#6AF7E1", g: "linear-gradient(135deg,#6AF7E1,#00CEFF)" },
  "AI & ML":        { bg: "rgba(196,76,255,0.12)", bd: "rgba(196,76,255,0.35)", c: "#C44CFF", g: "linear-gradient(135deg,#C44CFF,#FF6B9D)" },
  "Product":        { bg: "rgba(255,217,61,0.12)", bd: "rgba(255,217,61,0.35)", c: "#FFD93D", g: "linear-gradient(135deg,#FFD93D,#FF6B9D)" },
};
const getDC = (d) => DC[d] || { bg: "rgba(108,92,231,0.12)", bd: "rgba(108,92,231,0.35)", c: "#6C5CE7", g: "linear-gradient(135deg,#6C5CE7,#00CEFF)" };

/* ───── SVG Icons ───── */
const Icon = {
  search: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>,
  pin: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>,
  clock: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>,
  arrow: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>,
  chevron: (r) => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: r ? "rotate(180deg)" : "", transition: "transform .3s" }}><polyline points="6,9 12,15 18,9"/></svg>,
  x: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>,
  check: <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#6AF7E1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>,
  brief: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>,
  star: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>,
};

/* ═══════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════════════════ */
export function CareersPage() {
  const [jobs, setJobs] = useState([]);
  const [filter, setFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [expandedJob, setExpandedJob] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [tIdx, setTIdx] = useState(0);
  const [submitMessage, setSubmitMessage] = useState("");
  const [resumeLabel, setResumeLabel] = useState("");
  const [portalEmail, setPortalEmail] = useState("");
  const [portalResults, setPortalResults] = useState([]);
  const [portalMessage, setPortalMessage] = useState("");
  const [alertForm, setAlertForm] = useState({ email: "", department: "All", location: "All", type: "All" });
  const [alertMessage, setAlertMessage] = useState("");

  /* Fetch jobs */
  useEffect(() => {
    let ignore = false;
    async function loadJobs() {
      try {
        const data = await apiRequest("/jobs");
        if (!ignore) setJobs(data.jobs || []);
      } catch {
        if (!ignore) setJobs([]);
      }
    }
    loadJobs();
    return () => {
      ignore = true;
    };
  }, []);

  /* Auto-rotate testimonials */
  useEffect(() => {
    const t = setInterval(() => setTIdx((i) => (i + 1) % careerTestimonials.length), 5000);
    return () => clearInterval(t);
  }, []);

  const activeJobs = jobs.filter((j) => j.status === "active" || !j.status);
  const locations = ["All", ...new Set(activeJobs.map((job) => job.location).filter(Boolean))];
  const jobTypes = ["All", ...new Set(activeJobs.map((job) => job.type).filter(Boolean))];
  const filtered = activeJobs.filter((j) => {
    const matchDept = filter === "All" || j.department === filter;
    const matchLocation = locationFilter === "All" || j.location === locationFilter;
    const matchType = typeFilter === "All" || j.type === typeFilter;
    const matchSearch = !search || j.title.toLowerCase().includes(search.toLowerCase()) || (j.skills && j.skills.some(s => s.toLowerCase().includes(search.toLowerCase())));
    const postedAt = new Date(j.createdAt || Date.now());
    const ageDays = Math.floor((Date.now() - postedAt.getTime()) / 86400000);
    const matchDate = dateFilter === "All" || (dateFilter === "7" && ageDays <= 7) || (dateFilter === "30" && ageDays <= 30);
    return matchDept && matchLocation && matchType && matchSearch && matchDate;
  });

  function openApply(job) {
    setSelectedJob(job);
    setForm({
      ...initialForm,
      role: job.title,
      screeningAnswers: Array.isArray(job.screeningQuestions)
        ? job.screeningQuestions.map((item) => ({ question: item.question, answer: "" }))
        : [],
    });
    setStatus("");
    setSubmitMessage("");
    setResumeLabel("");
    setSubmitted(false);
    setShowModal(true);
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    setShowModal(false);
    document.body.style.overflow = "";
  }

  async function handleResumeChange(e) {
    const file = e.target.files?.[0];
    if (!file) {
      setResumeLabel("");
      setForm((prev) => ({ ...prev, resumeName: "", resumeType: "", resumeSize: 0, resumeDataUrl: "" }));
      return;
    }
    if (file.size > 1_500_000) {
      setStatus("error");
      setSubmitMessage("Resume file should be under 1.5 MB.");
      e.target.value = "";
      return;
    }
    try {
      const dataUrl = await fileToDataUrl(file);
      setResumeLabel(`${file.name} - ${Math.max(1, Math.round(file.size / 1024))} KB`);
      setStatus("");
      setSubmitMessage("");
      setForm((prev) => ({
        ...prev,
        resumeName: file.name,
        resumeType: file.type || "application/octet-stream",
        resumeSize: file.size,
        resumeDataUrl: dataUrl,
      }));
    } catch (error) {
      setStatus("error");
      setSubmitMessage(error.message);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setSubmitMessage("");
    try {
      const response = await apiRequest("/applications", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          jobId: selectedJob?.id || "",
          role: selectedJob?.title || form.role,
        }),
      });
      setSubmitMessage(response.message || "");
      setSubmitted(true);
      setStatus("");
    } catch (error) {
      setStatus("error");
      setSubmitMessage(error.message);
    }
  }

  async function handlePortalLookup(e) {
    e.preventDefault();
    setPortalMessage("");
    try {
      const response = await apiRequest("/candidate-portal/lookup", {
        method: "POST",
        body: JSON.stringify({ email: portalEmail }),
      });
      setPortalResults(response.applications || []);
      setPortalMessage(response.applications?.length ? "" : "No applications found for this email yet.");
    } catch (error) {
      setPortalResults([]);
      setPortalMessage(error.message);
    }
  }

  async function handleJobAlert(e) {
    e.preventDefault();
    setAlertMessage("");
    try {
      const response = await apiRequest("/job-alerts", {
        method: "POST",
        body: JSON.stringify(alertForm),
      });
      setAlertMessage(response.message || "Job alert saved.");
    } catch (error) {
      setAlertMessage(error.message);
    }
  }

  return (
    <>
      {/* ═══════════ 1. CINEMATIC HERO — NVIDIA/TESLA STYLE ═══════════ */}
      <section className="cr-hero">
        <div className="cr-hero-bg" aria-hidden="true">
          <div className="cr-orb cr-orb-1" />
          <div className="cr-orb cr-orb-2" />
          <div className="cr-orb cr-orb-3" />
          <div className="cr-orb cr-orb-4" />
          <div className="cr-grid-overlay" />
          <div className="cr-hero-beam" />
        </div>

        <div className="container cr-hero-inner">
          <div className="cr-hero-badge">
            <span className="cr-live-dot" />
            We're Hiring — {activeJobs.length} Open Role{activeJobs.length !== 1 ? "s" : ""}
          </div>

          <h1 className="cr-hero-title">
            <span className="cr-line cr-line-1">Build the</span>
            <span className="cr-line cr-line-2">Future</span>
            <span className="cr-line cr-line-3">with Us</span>
          </h1>

          <p className="cr-hero-sub">
            Join world-class engineers, designers, and strategists shipping premium technology 
            from Hazaribagh, Jharkhand, India for the world's most ambitious companies.
          </p>

          <div className="cr-hero-btns">
            <a href="#open-roles" className="cr-btn cr-btn-primary">
              {Icon.search} Explore Open Roles
            </a>
            <a href="#culture" className="cr-btn cr-btn-ghost">Our Culture</a>
          </div>

          {/* Quick stats in hero — Apple style */}
          <p className="cr-member-login-note">
            CloudSoft team member? <a href="/dashboard">Company Login</a>
          </p>
          <div className="cr-hero-stats">
            {careerStats.map((s) => (
              <div key={s.label} className="cr-hero-stat">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="cr-scroll-hint" aria-hidden="true">
          <div className="cr-scroll-mouse"><div className="cr-scroll-dot" /></div>
          <span>Scroll to explore</span>
        </div>
      </section>

      {/* ═══════════ 2. TRUSTED BY — GOOGLE STYLE LOGOS STRIP ═══════════ */}
      <section className="cr-trust">
        <div className="container">
          <p className="cr-trust-label">Our team has delivered for</p>
          <div className="cr-trust-strip">
            {["NovaBank", "PulseCare", "Velora Commerce", "Orion Freight", "TechFlow", "DataVault", "CloudPeak", "NexGen AI"].map((name) => (
              <div key={name} className="cr-trust-logo">{name}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ 3. WHY JOIN — CULTURE SECTION ═══════════ */}
      <section className="cr-section" id="culture">
        <div className="container">
          <Reveal>
            <SectionHeading label="Why CloudSoft" title="An environment built for people who care about craft." />
          </Reveal>
          <div className="cr-culture-grid">
            {cultureHighlights.map((item, i) => (
              <Reveal key={item.title} delay={i * 100}>
                <article className="cr-culture-card">
                  <div className="cr-culture-icon-wrap">
                    <span className="cr-culture-emoji">{item.icon}</span>
                    <div className="cr-culture-icon-glow" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="cr-card-shine" />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ 4. HIRING PROCESS — GOOGLE/APPLE STYLE ═══════════ */}
      <section className="cr-section cr-section-alt">
        <div className="container">
          <Reveal>
            <SectionHeading label="How We Hire" title="Transparent, fast, and respectful." description="Our process is designed to be straightforward. No trick questions, no endless rounds." />
          </Reveal>
          <div className="cr-process-track">
            {[
              { step: "01", title: "Apply Online", desc: "Submit your profile through our careers page. We review every application." },
              { step: "02", title: "Recruiter Screen", desc: "A 30-minute call to understand your background and expectations." },
              { step: "03", title: "Technical Round", desc: "A hands-on assessment tailored to your role — real problems, not puzzles." },
              { step: "04", title: "Team Interview", desc: "Meet the team you'll work with. Culture fit goes both ways." },
              { step: "05", title: "Offer & Onboard", desc: "Fast turnaround on offers. Structured onboarding from day one." },
            ].map((s, i) => (
              <Reveal key={s.step} delay={i * 80}>
                <div className="cr-process-step">
                  <div className="cr-process-num">{s.step}</div>
                  <div className="cr-process-line" />
                  <div className="cr-process-content">
                    <h4>{s.title}</h4>
                    <p>{s.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ 5. OPEN POSITIONS — NVIDIA/AMAZON STYLE ═══════════ */}
      <section className="cr-section" id="open-roles">
        <div className="container">
          <Reveal>
            <SectionHeading label="Open Roles" title="Find your next chapter." description="Explore current openings across engineering, design, cloud, AI, and product." />
          </Reveal>

          <Reveal delay={60}>
            <div className="glass-card" style={{ padding: 20, marginBottom: 20 }}>
              <SectionHeading label="Hiring at CloudSoft" title="Explore open roles published by our talent team." />
              <p style={{ color: "var(--muted)", margin: "8px 0 0" }}>Yahan sirf currently active openings dikhte hain. Aap role details dekhkar directly apply kar sakte hain, aur aapki profile privately hiring team tak pahunchti hai.</p>
            </div>
          </Reveal>

          {/* Search + Filters — Google style */}
          <Reveal delay={100}>
            <div className="cr-search-bar">
              <div className="cr-search-input-wrap">
                {Icon.search}
                <input
                  className="cr-search-input"
                  placeholder="Search by title, skill, or keyword..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                {search && (
                  <button className="cr-search-clear" onClick={() => setSearch("")}>
                    {Icon.x}
                  </button>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="cr-filters">
              {departmentFilters.map((d) => {
                const count = d === "All" ? activeJobs.length : activeJobs.filter((j) => j.department === d).length;
                const dc = d !== "All" ? getDC(d) : null;
                return (
                  <button
                    key={d}
                    className={`cr-filter-pill ${filter === d ? "cr-filter-on" : ""}`}
                    onClick={() => setFilter(d)}
                    style={filter === d && dc ? { borderColor: dc.bd, background: dc.bg, color: dc.c } : {}}
                  >
                    {d === "All" ? "All Departments" : d}
                    <span className="cr-filter-count" style={dc && filter === d ? { background: `${dc.c}22`, color: dc.c } : {}}>{count}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="cr-filters" style={{ marginTop: 12 }}>
              <select className="cr-search-input" value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)}>
                {locations.map((item) => <option key={item}>{item}</option>)}
              </select>
              <select className="cr-search-input" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
                {jobTypes.map((item) => <option key={item}>{item}</option>)}
              </select>
              <select className="cr-search-input" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)}>
                <option value="All">Any date</option>
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
              </select>
            </div>
          </Reveal>

          {/* Results count */}
          <p className="cr-results-count">{filtered.length} role{filtered.length !== 1 ? "s" : ""} found</p>

          {/* Job Cards */}
          {filtered.length > 0 ? (
            <div className="cr-jobs-grid">
              {filtered.map((job, i) => {
                const dc = getDC(job.department);
                const isOpen = expandedJob === job.id;
                return (
                  <Reveal key={job.id} delay={i * 60}>
                    <article className={`cr-job-card ${isOpen ? "cr-job-open" : ""}`}>
                      <div className="cr-job-top">
                        <span className="cr-dept-tag" style={{ background: dc.bg, borderColor: dc.bd, color: dc.c }}>{job.department}</span>
                        <span className="cr-job-type-tag">{job.type}</span>
                      </div>

                      <h3 className="cr-job-title">{job.title}</h3>

                      <div className="cr-job-meta">
                        <span className="cr-meta-item">{Icon.pin} {job.location}</span>
                        <span className="cr-meta-item">{Icon.clock} {job.experience || "Any"}</span>
                        {job.salaryRange && <span className="cr-meta-item">{Icon.brief} {job.salaryRange}</span>}
                      </div>

                      <p className="cr-job-summary">{job.summary}</p>

                      {job.skills && job.skills.length > 0 && (
                        <div className="cr-skills">
                          {job.skills.map((s) => <span key={s} className="cr-skill">{s}</span>)}
                        </div>
                      )}

                      {isOpen && job.description && (
                        <div className="cr-job-desc-full">
                          <p>{job.description}</p>
                          {job.workflowStages?.length ? (
                            <div className="cr-skills" style={{ marginTop: 12 }}>
                              {job.workflowStages.map((stage) => <span key={stage} className="cr-skill">{stage}</span>)}
                            </div>
                          ) : null}
                        </div>
                      )}

                      <div className="cr-job-footer">
                        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                          <button className="cr-toggle-desc" onClick={() => setExpandedJob(isOpen ? null : job.id)}>
                            {isOpen ? "Show less" : "Read more"} {Icon.chevron(isOpen)}
                          </button>
                          <Link className="cr-toggle-desc" to={`/careers/${job.id}`}>
                            Full details
                          </Link>
                        </div>
                        <button className="cr-btn cr-btn-apply" onClick={() => openApply(job)}>
                          Apply Now {Icon.arrow}
                        </button>
                      </div>

                      {/* Hover glow */}
                      <div className="cr-job-glow" style={{ background: `radial-gradient(circle,${dc.c}15,transparent 70%)` }} />
                    </article>
                  </Reveal>
                );
              })}
            </div>
          ) : (
            <div className="cr-empty">
              <span className="cr-empty-icon">🔍</span>
              <h3>No roles match your search</h3>
              <p>Try a different keyword or department filter.</p>
              <button className="cr-btn cr-btn-ghost" onClick={() => { setFilter("All"); setSearch(""); }}>Reset Filters</button>
            </div>
          )}
        </div>
      </section>

      {/* ═══════════ APPLICATION MODAL ═══════════ */}
      {showModal && (
        <div className="cr-modal-bg" onClick={closeModal}>
          <div className="cr-modal" onClick={(e) => e.stopPropagation()}>
            <button className="cr-modal-x" onClick={closeModal}>{Icon.x}</button>

            {!submitted ? (
              <>
                <div className="cr-modal-head">
                  <span className="cr-modal-badge">Apply Now</span>
                  <h2>{selectedJob?.title}</h2>
                  <p>{selectedJob?.department} · {selectedJob?.location}</p>
                </div>
                <form className="cr-modal-form" onSubmit={handleSubmit}>
                  <div className="cr-form-2col">
                    <div className="cr-field">
                      <label>Full Name *</label>
                      <input required placeholder="Your name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
                    </div>
                    <div className="cr-field">
                      <label>Email *</label>
                      <input required type="email" placeholder="you@email.com" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
                    </div>
                  </div>
                  <div className="cr-form-2col">
                    <div className="cr-field">
                      <label>Phone Number *</label>
                      <input required placeholder="+91 98xxxxxx" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
                    </div>
                    <div className="cr-field">
                      <label>Current Location *</label>
                      <input required placeholder="Hazaribagh, Jharkhand" value={form.currentLocation} onChange={(e) => setForm((f) => ({ ...f, currentLocation: e.target.value }))} />
                    </div>
                  </div>
                  <div className="cr-form-2col">
                    <div className="cr-field">
                      <label>Role</label>
                      <input value={form.role} readOnly className="cr-readonly" />
                    </div>
                    <div className="cr-field">
                      <label>Portfolio / LinkedIn</label>
                      <input placeholder="https://..." value={form.portfolio} onChange={(e) => setForm((f) => ({ ...f, portfolio: e.target.value }))} />
                    </div>
                  </div>
                  <div className="cr-form-2col">
                    <div className="cr-field">
                      <label>Current Company</label>
                      <input placeholder="Your current company" value={form.currentCompany} onChange={(e) => setForm((f) => ({ ...f, currentCompany: e.target.value }))} />
                    </div>
                    <div className="cr-field">
                      <label>Total Experience</label>
                      <input placeholder="3 years" value={form.experienceYears} onChange={(e) => setForm((f) => ({ ...f, experienceYears: e.target.value }))} />
                    </div>
                  </div>
                  <div className="cr-form-2col">
                    <div className="cr-field">
                      <label>Expected CTC</label>
                      <input placeholder="INR 8 LPA" value={form.expectedCtc} onChange={(e) => setForm((f) => ({ ...f, expectedCtc: e.target.value }))} />
                    </div>
                    <div className="cr-field">
                      <label>Notice Period</label>
                      <input placeholder="30 days" value={form.noticePeriod} onChange={(e) => setForm((f) => ({ ...f, noticePeriod: e.target.value }))} />
                    </div>
                  </div>
                  <div className="cr-form-2col">
                    <div className="cr-field">
                      <label>Profile Photo URL</label>
                      <input placeholder="https://..." value={form.photoUrl} onChange={(e) => setForm((f) => ({ ...f, photoUrl: e.target.value }))} />
                    </div>
                    <div className="cr-field">
                      <label>Resume *</label>
                      <label className="cr-upload-field">
                        <input type="file" accept=".pdf,.doc,.docx" onChange={handleResumeChange} />
                        <span>{resumeLabel || "Upload PDF or DOC"}</span>
                      </label>
                    </div>
                  </div>
                  <div className="cr-form-2col">
                    <div className="cr-field">
                      <label>Cover Letter</label>
                      <textarea rows="3" placeholder="Optional cover letter" value={form.coverLetter} onChange={(e) => setForm((f) => ({ ...f, coverLetter: e.target.value }))} />
                    </div>
                    <div className="cr-field">
                      <label>How did you hear about us?</label>
                      <select value={form.source} onChange={(e) => setForm((f) => ({ ...f, source: e.target.value }))}>
                        <option>Direct</option>
                        <option>LinkedIn</option>
                        <option>Indeed</option>
                        <option>Referral</option>
                        <option>Social Media</option>
                      </select>
                    </div>
                  </div>
                  {form.screeningAnswers?.length ? (
                    <div className="cr-field">
                      <label>Screening Questions</label>
                      <div className="cr-screening-list">
                        {form.screeningAnswers.map((item, index) => (
                          <div key={`${item.question}-${index}`} className="cr-field">
                            <label>{item.question}</label>
                            <input
                              placeholder="Your answer"
                              value={item.answer}
                              onChange={(e) => setForm((f) => ({
                                ...f,
                                screeningAnswers: f.screeningAnswers.map((answerItem, answerIndex) =>
                                  answerIndex === index ? { ...answerItem, answer: e.target.value } : answerItem
                                ),
                              }))}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}
                  <div className="cr-field">
                    <label>Why this role?</label>
                    <textarea placeholder="What excites you about this opportunity..." value={form.note} onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))} rows="3" />
                  </div>
                  <label className="cr-consent-row">
                    <input type="checkbox" checked={form.consent} onChange={(e) => setForm((f) => ({ ...f, consent: e.target.checked }))} />
                    <span>I consent to CloudSoft storing and reviewing my application data for hiring purposes.</span>
                  </label>
                  <button className="cr-btn cr-btn-primary cr-btn-submit" type="submit" disabled={status === "sending" || !form.resumeDataUrl || !form.consent}>
                    {status === "sending" ? <span className="cr-spinner" /> : <>Submit Application {Icon.arrow}</>}
                  </button>
                  {status === "error" ? <p style={{ color: "#FF6B9D", margin: 0 }}>{submitMessage || "Something went wrong while submitting your application."}</p> : null}
                </form>
              </>
            ) : (
              <div className="cr-success">
                <div className="cr-success-ring">{Icon.check}</div>
                <h2>Application Received! 🎉</h2>
                <p>{submitMessage || <>Thanks <strong>{form.name}</strong>! We've received your application for <strong>{selectedJob?.title}</strong>. Our team will review and respond within 3–5 business days.</>}</p>
                <button className="cr-btn cr-btn-ghost" onClick={closeModal}>Close</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ═══════════ 6. TESTIMONIALS — APPLE/EXPEDIA STYLE ═══════════ */}
      <section className="cr-section cr-section-alt">
        <div className="container">
          <Reveal>
            <SectionHeading label="Life at CloudSoft" title="Hear from the team." />
          </Reveal>
          <div className="cr-testimonials">
            {careerTestimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <article className={`cr-testi-card ${i === tIdx ? "cr-testi-active" : ""}`}>
                  <div className="cr-testi-quote-mark">❝</div>
                  <blockquote>{t.quote}</blockquote>
                  <div className="cr-testi-author">
                    <div className="cr-avatar" style={{ background: Object.values(DC)[i % 5].g }}>
                      {t.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <strong>{t.name}</strong>
                      <span>{t.role} · {t.department}</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="cr-testi-dots">
            {careerTestimonials.map((_, i) => (
              <button key={i} className={`cr-dot ${i === tIdx ? "cr-dot-on" : ""}`} onClick={() => setTIdx(i)} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ 7. PERKS — GOOGLE/TCS STYLE ═══════════ */}
      <section className="cr-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="Perks & Benefits" title="Everything you need to thrive." />
          </Reveal>
          <div className="cr-perks-grid">
            {careerPerks.map((p, i) => (
              <Reveal key={p.title} delay={i * 60}>
                <article className="cr-perk">
                  <div className="cr-perk-icon">{p.icon}</div>
                  <h4>{p.title}</h4>
                  <p>{p.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ 8. GENERAL APPLICATION CTA ═══════════ */}
      <section className="cr-section cr-section-alt">
        <div className="container split-section">
          <Reveal>
            <div className="glass-card" style={{ padding: 24 }}>
              <SectionHeading label="Candidate Portal" title="Track your applications." description="Use the same email you applied with to see current status updates." />
              <form className="admin-job-form" onSubmit={handlePortalLookup}>
                <div className="admin-field">
                  <label>Email</label>
                  <input type="email" value={portalEmail} onChange={(e) => setPortalEmail(e.target.value)} placeholder="you@email.com" required />
                </div>
                <div className="admin-form-actions">
                  <button type="submit" className="button button-solid">Check Status</button>
                  {portalMessage ? <span className="admin-error-msg">{portalMessage}</span> : null}
                </div>
              </form>
              {portalResults.length ? (
                <div style={{ display: "grid", gap: 12, marginTop: 18 }}>
                  {portalResults.map((application) => (
                    <div key={application.id} className="glass-card" style={{ padding: 16 }}>
                      <strong>{application.jobTitle}</strong>
                      <p style={{ margin: "6px 0 0", color: "var(--muted)" }}>{application.location}</p>
                      <p style={{ margin: "6px 0 0" }}>Status: {application.status}</p>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="glass-card" style={{ padding: 24 }}>
              <SectionHeading label="Job Alerts" title="Subscribe for matching openings." description="Candidates can save preferences and get future role alerts." />
              <form className="admin-job-form" onSubmit={handleJobAlert}>
                <div className="admin-field">
                  <label>Email</label>
                  <input type="email" value={alertForm.email} onChange={(e) => setAlertForm((prev) => ({ ...prev, email: e.target.value }))} required />
                </div>
                <div className="admin-form-grid">
                  <div className="admin-field">
                    <label>Department</label>
                    <select value={alertForm.department} onChange={(e) => setAlertForm((prev) => ({ ...prev, department: e.target.value }))}>
                      {departmentFilters.map((item) => <option key={item}>{item}</option>)}
                    </select>
                  </div>
                  <div className="admin-field">
                    <label>Location</label>
                    <select value={alertForm.location} onChange={(e) => setAlertForm((prev) => ({ ...prev, location: e.target.value }))}>
                      {locations.map((item) => <option key={item}>{item}</option>)}
                    </select>
                  </div>
                  <div className="admin-field">
                    <label>Job Type</label>
                    <select value={alertForm.type} onChange={(e) => setAlertForm((prev) => ({ ...prev, type: e.target.value }))}>
                      {jobTypes.map((item) => <option key={item}>{item}</option>)}
                    </select>
                  </div>
                </div>
                <div className="admin-form-actions">
                  <button type="submit" className="button button-solid">Save Alert</button>
                  {alertMessage ? <span className="admin-success-msg">{alertMessage}</span> : null}
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="cr-section cr-section-alt">
        <div className="container">
          <Reveal direction="scale">
            <div className="cr-cta-box">
              <div className="cr-cta-glow" />
              <h2>Don't see the right role?</h2>
              <p>We're always looking for exceptional people. Send us your profile and we'll reach out when the perfect opportunity opens.</p>
              <button className="cr-btn cr-btn-primary" onClick={() => openApply({ title: "General Application", department: "Open", location: "Remote" })}>
                Send Your Profile {Icon.arrow}
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
