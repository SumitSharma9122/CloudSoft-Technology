const crypto = require("node:crypto");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("node:path");
const helmet = require("helmet");
const compression = require("compression");
const rateLimit = require("express-rate-limit");
const morgan = require("morgan");
const { MongoClient, ObjectId } = require("mongodb");
dotenv.config();

const IS_PRODUCTION = process.env.NODE_ENV === "production";
const PORT = Number(process.env.PORT || 8081);
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = process.env.MONGODB_DB_NAME || "cloudsoft_technology";
const AUTH_TOKEN_SECRET = process.env.AUTH_TOKEN_SECRET || "cloudsoft-local-secret";
const ALLOWED_ORIGINS = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(",").map((o) => o.trim())
  : ["http://localhost:5173", `http://localhost:${PORT}`];

const DEFAULT_MEMBERS = [
  {
    name: "Sumit Sharma",
    email: "sumitsharma155@cloudsofttechnology.in",
    role: "Admin",
    password: "Bagodar@9166",
  },
];

const DEFAULT_JOBS = [];

const COMPANY_JSON = {
  name: "CloudSoft Technology",
  tagline: "Premium AI, cloud, web, and app delivery",
  specialties: ["AI and ML", "Cloud engineering", "Website development", "Application development"],
  hq: "Hazaribagh, Jharkhand, India",
  presence: "India",
};

const SERVICES_JSON = {
  services: [
    { title: "AI Product Engineering", description: "Copilots, retrieval systems, MLOps, and automation programs." },
    { title: "Cloud and Platform", description: "Secure cloud engineering, modernization, SRE, and cost optimization." },
    { title: "Enterprise Web", description: "Premium React experiences, content systems, portals, and analytics-enabled journeys." },
    { title: "Mobile and Apps", description: "Cross-platform product development with lifecycle support and performance optimization." },
  ],
};

const CASE_STUDIES_JSON = {
  caseStudies: [
    { client: "NovaBank", category: "AI Risk Intelligence", outcome: "Reduced manual underwriting review time by 61%." },
    { client: "Velora Commerce", category: "Performance Commerce Platform", outcome: "Lifted conversion by 34% after replatforming." },
    { client: "PulseCare", category: "Patient Experience App", outcome: "Reached 4.8 app rating with 52% faster onboarding." },
  ],
};

/* ═══════════════════════════════════════════════════
   Express App Setup — Production Hardened
   ═══════════════════════════════════════════════════ */
const app = express();

// Trust proxy (needed behind Nginx / cloud load balancers for correct IP & rate limiting)
app.set("trust proxy", 1);

// Security headers
app.use(helmet({ contentSecurityPolicy: false }));

// Response compression
app.use(compression());

// CORS — locked to allowed origins in production
app.use(cors({
  origin: IS_PRODUCTION ? ALLOWED_ORIGINS : true,
  credentials: true,
}));

// Request logging
app.use(morgan(IS_PRODUCTION ? "combined" : "dev"));

// Body parsing
app.use(express.json({ limit: "5mb" }));

// Global rate limit — 100 requests per minute per IP
const globalLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests. Please try again later." },
});
app.use("/api", globalLimiter);

// Strict rate limit for auth endpoints — 10 attempts per 15 minutes
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many login attempts. Please try again after 15 minutes." },
});
app.use("/api/auth/login", authLimiter);
app.use("/api/candidate-auth/login", authLimiter);
app.use("/api/candidate-auth/register", authLimiter);

// Serve static frontend files in production
if (IS_PRODUCTION) {
  app.use(express.static(path.join(__dirname, "../frontend/dist"), {
    maxAge: "1y",
    immutable: true,
  }));
  // index.html should not be cached
  app.use("/index.html", (_req, res, next) => {
    res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
    next();
  });
}

let db;
let mongoClient;

function nowIso() {
  return new Date().toISOString();
}

function isJobLive(job) {
  if ((job.status || "active") !== "active") return false;
  if ((job.visibility || "public") !== "public") return false;
  const today = new Date().toISOString().slice(0, 10);
  if (job.publishDate && job.publishDate > today) return false;
  if (job.expiryDate && job.expiryDate < today) return false;
  return true;
}

async function logAudit(actor, action, entityType, entityId, detail) {
  if (!db || !actor) return;
  await db.collection("auditLogs").insertOne({
    actorId: actor._id?.toString?.() || actor.memberId || "",
    actorName: actor.name || actor.email || "System",
    actorRole: actor.role || "System",
    action,
    entityType,
    entityId,
    detail: detail || "",
    createdAt: nowIso(),
  });
}

function safeTimingEqual(a, b) {
  const left = Buffer.from(String(a || ""), "utf8");
  const right = Buffer.from(String(b || ""), "utf8");
  if (left.length !== right.length) return false;
  return crypto.timingSafeEqual(left, right);
}

function validatePasswordPolicy(password) {
  const value = String(password || "");
  if (value.length < 8) return "Password must be at least 8 characters long";
  if (!/[A-Z]/.test(value)) return "Password must include at least one uppercase letter";
  if (!/[a-z]/.test(value)) return "Password must include at least one lowercase letter";
  if (!/[0-9]/.test(value)) return "Password must include at least one number";
  return "";
}

function base64UrlEncode(input) {
  return Buffer.from(input).toString("base64url");
}

function base64UrlDecode(input) {
  return Buffer.from(input, "base64url").toString("utf8");
}

function createPasswordHash(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password, passwordHash) {
  const [salt, hash] = String(passwordHash || "").split(":");
  if (!salt || !hash) return false;
  const incoming = crypto.scryptSync(password, salt, 64).toString("hex");
  return safeTimingEqual(hash, incoming);
}

function signToken(member, accountType = "member") {
  const payload = {
    memberId: member._id.toString(),
    email: member.email,
    role: member.role,
    accountType,
    exp: Date.now() + 1000 * 60 * 60 * 12,
  };
  const payloadPart = base64UrlEncode(JSON.stringify(payload));
  const signature = crypto.createHmac("sha256", AUTH_TOKEN_SECRET).update(payloadPart).digest("base64url");
  return `${payloadPart}.${signature}`;
}

function verifyToken(token) {
  if (!token || !token.includes(".")) return null;
  const [payloadPart, signature] = token.split(".");
  const expected = crypto.createHmac("sha256", AUTH_TOKEN_SECRET).update(payloadPart).digest("base64url");
  if (!safeTimingEqual(signature, expected)) return null;
  const payload = JSON.parse(base64UrlDecode(payloadPart));
  if (payload.exp < Date.now()) return null;
  return payload;
}

function mapJob(job) {
  return {
    id: job._id.toString(),
    title: job.title,
    department: job.department,
    location: job.location,
    type: job.type,
    experience: job.experience,
    salaryRange: job.salaryRange,
    skills: job.skills || [],
    summary: job.summary,
    description: job.description,
    screeningQuestions: Array.isArray(job.screeningQuestions) ? job.screeningQuestions : [],
    workflowStages: Array.isArray(job.workflowStages) ? job.workflowStages : [],
    visibility: job.visibility || "public",
    publishDate: job.publishDate || "",
    expiryDate: job.expiryDate || "",
    status: job.status,
    createdById: job.createdById || null,
    createdByName: job.createdByName || null,
    createdAt: job.createdAt,
    updatedAt: job.updatedAt,
  };
}

function mapApplication(application) {
  return {
    id: application._id.toString(),
    jobId: application.jobId,
    jobTitle: application.jobTitle,
    department: application.department,
    location: application.location,
    name: application.name,
    email: application.email,
    phone: application.phone || "",
    currentLocation: application.currentLocation || "",
    currentCompany: application.currentCompany || "",
    experienceYears: application.experienceYears || "",
    expectedCtc: application.expectedCtc || "",
    noticePeriod: application.noticePeriod || "",
    photoUrl: application.photoUrl || "",
    portfolio: application.portfolio || "",
    coverLetter: application.coverLetter || "",
    source: application.source || "Direct",
    screeningAnswers: Array.isArray(application.screeningAnswers) ? application.screeningAnswers : [],
    consent: Boolean(application.consent),
    note: application.note || "",
    role: application.role || application.jobTitle,
    resumeName: application.resumeName || "",
    resumeType: application.resumeType || "",
    resumeSize: application.resumeSize || 0,
    resumeDataUrl: application.resumeDataUrl || "",
    status: application.status || "New",
    rating: Number(application.rating || 0),
    internalNotes: application.internalNotes || "",
    ownerMemberId: application.ownerMemberId || null,
    submittedAt: application.submittedAt,
    reviewedAt: application.reviewedAt || null,
  };
}

function mapMember(member) {
  return {
    id: member._id.toString(),
    name: member.name,
    email: member.email,
    role: member.role,
    status: member.status || "active",
    createdAt: member.createdAt,
  };
}

function mapCandidateUser(candidate) {
  return {
    id: candidate._id.toString(),
    name: candidate.name,
    email: candidate.email,
    status: candidate.status || "active",
    createdAt: candidate.createdAt,
  };
}

function authRequired(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  const payload = verifyToken(token);
  if (!payload) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  req.auth = payload;
  next();
}

async function loadCandidate(req, res, next) {
  try {
    if (req.auth.accountType !== "candidate") {
      res.status(401).json({ error: "Candidate session required" });
      return;
    }
    const candidate = await db.collection("candidateUsers").findOne({ _id: new ObjectId(req.auth.memberId) });
    if (!candidate || candidate.status !== "active") {
      res.status(401).json({ error: "Candidate account is inactive" });
      return;
    }
    req.candidate = candidate;
    next();
  } catch {
    res.status(401).json({ error: "Invalid candidate session" });
  }
}

async function loadMember(req, res, next) {
  try {
    const member = await db.collection("members").findOne({ _id: new ObjectId(req.auth.memberId) });
    if (!member || member.status !== "active") {
      res.status(401).json({ error: "Member account is inactive" });
      return;
    }
    req.member = member;
    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid session" });
  }
}

function requireRoles(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.member.role)) {
      res.status(403).json({ error: "Forbidden" });
      return;
    }
    next();
  };
}

async function seedDatabase() {
  const members = db.collection("members");
  const jobs = db.collection("jobs");

  if ((await members.countDocuments()) === 0) {
    await members.insertMany(
      DEFAULT_MEMBERS.map((member) => ({
        name: member.name,
        email: member.email.toLowerCase(),
        role: member.role,
        passwordHash: createPasswordHash(member.password),
        status: "active",
        createdAt: nowIso(),
      }))
    );
  }

  if ((await jobs.countDocuments()) === 0) {
    const recruiter = await members.findOne({ email: "recruiter@cloudsofttechnology.in" });
    const now = nowIso();
    if (DEFAULT_JOBS.length > 0) {
      await jobs.insertMany(
        DEFAULT_JOBS.map((job) => ({
          ...job,
          createdById: recruiter ? recruiter._id.toString() : null,
          createdByName: recruiter ? recruiter.name : "CloudSoft Recruiter",
          createdAt: now,
          updatedAt: now,
        }))
      );
    }
  }
}

async function ensureDatabaseIndexes() {
  await Promise.all([
    db.collection("members").createIndex({ email: 1 }, { unique: true }),
    db.collection("candidateUsers").createIndex({ email: 1 }, { unique: true }),
    db.collection("jobs").createIndex({ createdById: 1, status: 1 }),
    db.collection("applications").createIndex({ email: 1, submittedAt: -1 }),
    db.collection("applications").createIndex({ ownerMemberId: 1, status: 1 }),
    db.collection("jobAlerts").createIndex({ email: 1 }, { unique: true }),
    db.collection("communications").createIndex({ senderId: 1, sentAt: -1 }),
    db.collection("auditLogs").createIndex({ createdAt: -1 }),
  ]);
}

async function buildDashboard(member) {
  const jobFilter = member.role === "Recruiter" ? { createdById: member._id.toString() } : {};
  const applicationFilter = member.role === "Recruiter" ? { ownerMemberId: member._id.toString() } : {};

  const [totalRoles, activeRoles, applications, shortlisted, membersCount, recentApplications, recentRoles] = await Promise.all([
    db.collection("jobs").countDocuments(jobFilter),
    db.collection("jobs").countDocuments({ ...jobFilter, status: "active" }),
    db.collection("applications").countDocuments(applicationFilter),
    db.collection("applications").countDocuments({ ...applicationFilter, status: "Shortlisted" }),
    db.collection("members").countDocuments({ status: "active" }),
    db.collection("applications").find(applicationFilter).sort({ submittedAt: -1 }).limit(5).toArray(),
    db.collection("jobs").find(jobFilter).sort({ updatedAt: -1 }).limit(5).toArray(),
  ]);

  return {
    metrics: [
      { title: "Live Roles", value: String(activeRoles), delta: `${totalRoles} total roles in workspace` },
      { title: "Applications", value: String(applications), delta: "Candidate submissions saved in MongoDB" },
      { title: "Shortlisted", value: String(shortlisted), delta: "Profiles moved forward by the hiring team" },
      { title: "Active Members", value: String(membersCount), delta: "Internal HR, recruiter, and admin accounts" },
    ],
    recentApplications: recentApplications.map(mapApplication),
    recentRoles: recentRoles.map(mapJob),
  };
}

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    database: db ? DB_NAME : "disconnected",
    mongoUriConfigured: Boolean(MONGODB_URI),
    time: nowIso(),
  });
});

app.get("/api/company", (_req, res) => {
  res.json(COMPANY_JSON);
});

app.get("/api/services", (_req, res) => {
  res.json(SERVICES_JSON);
});

app.get("/api/case-studies", (_req, res) => {
  res.json(CASE_STUDIES_JSON);
});

app.post("/api/auth/login", async (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "");
  if (!email || !password) {
    res.status(400).json({ error: "Email and password are required" });
    return;
  }

  const member = await db.collection("members").findOne({ email });
  if (!member || member.status !== "active" || !verifyPassword(password, member.passwordHash)) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  await logAudit(member, "login", "member", member._id.toString(), "Member signed into internal console");

  res.json({
    token: signToken(member),
    member: mapMember(member),
  });
});

app.post("/api/candidate-auth/register", async (req, res) => {
  const name = String(req.body.name || "").trim();
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "").trim();
  if (!name || !email || !password) {
    res.status(400).json({ error: "Name, email, and password are required" });
    return;
  }
  const passwordPolicyError = validatePasswordPolicy(password);
  if (passwordPolicyError) {
    res.status(400).json({ error: passwordPolicyError });
    return;
  }
  const exists = await db.collection("candidateUsers").findOne({ email });
  if (exists) {
    res.status(409).json({ error: "Candidate account already exists" });
    return;
  }
  const candidate = {
    name,
    email,
    role: "Candidate",
    passwordHash: createPasswordHash(password),
    status: "active",
    createdAt: nowIso(),
  };
  const result = await db.collection("candidateUsers").insertOne(candidate);
  await logAudit(candidate, "register", "candidate", result.insertedId.toString(), email);
  res.status(201).json({
    token: signToken({ ...candidate, _id: result.insertedId }, "candidate"),
    candidate: mapCandidateUser({ ...candidate, _id: result.insertedId }),
  });
});

app.post("/api/candidate-auth/login", async (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "").trim();
  if (!email || !password) {
    res.status(400).json({ error: "Email and password are required" });
    return;
  }
  const candidate = await db.collection("candidateUsers").findOne({ email });
  if (!candidate || candidate.status !== "active" || !verifyPassword(password, candidate.passwordHash)) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }
  await logAudit(candidate, "login", "candidate", candidate._id.toString(), email);
  res.json({
    token: signToken(candidate, "candidate"),
    candidate: mapCandidateUser(candidate),
  });
});

app.get("/api/candidate-auth/me", authRequired, loadCandidate, async (req, res) => {
  res.json({ candidate: mapCandidateUser(req.candidate) });
});

app.get("/api/auth/me", authRequired, loadMember, async (req, res) => {
  res.json({ member: mapMember(req.member) });
});

app.get("/api/jobs", async (_req, res) => {
  const jobs = await db.collection("jobs").find({}).sort({ createdAt: -1 }).toArray();
  res.json({ jobs: jobs.filter(isJobLive).map(mapJob) });
});

app.get("/api/jobs/:id", async (req, res) => {
  const job = await db.collection("jobs").findOne({ _id: new ObjectId(req.params.id) }).catch(() => null);
  if (!job || !isJobLive(job)) {
    res.status(404).json({ error: "Job not found" });
    return;
  }
  const similarJobs = (await db.collection("jobs").find({ _id: { $ne: job._id } }).sort({ createdAt: -1 }).limit(6).toArray())
    .filter(isJobLive)
    .filter((item) => item.department === job.department)
    .slice(0, 3)
    .map(mapJob);
  res.json({ job: mapJob(job), similarJobs });
});

app.post("/api/applications", async (req, res) => {
  const jobId = String(req.body.jobId || "");
  const name = String(req.body.name || "").trim();
  const email = String(req.body.email || "").trim().toLowerCase();
  const resumeName = String(req.body.resumeName || "").trim();
  const resumeType = String(req.body.resumeType || "").trim();
  const resumeDataUrl = String(req.body.resumeDataUrl || "").trim();
  const resumeSize = Number(req.body.resumeSize || 0);

  if (!name || !email) {
    res.status(400).json({ error: "Name and email are required" });
    return;
  }
  if (!Boolean(req.body.consent)) {
    res.status(400).json({ error: "Candidate consent is required" });
    return;
  }
  if (resumeDataUrl && !resumeName) {
    res.status(400).json({ error: "Resume file metadata is incomplete" });
    return;
  }
  if (resumeSize > 1_500_000) {
    res.status(400).json({ error: "Resume file is too large. Please keep it under 1.5 MB." });
    return;
  }

  const job = jobId ? await db.collection("jobs").findOne({ _id: new ObjectId(jobId), status: "active" }).catch(() => null) : null;
  if (jobId && !job) {
    res.status(404).json({ error: "Job not found or not accepting applications" });
    return;
  }
  const roleTitle = String(req.body.role || (job ? job.title : "General Application")).trim();

  const application = {
    jobId: job ? job._id.toString() : null,
    jobTitle: job ? job.title : roleTitle,
    department: job ? job.department : "Open",
    location: job ? job.location : "Hazaribagh, Jharkhand, India",
    ownerMemberId: job ? job.createdById || null : null,
    name,
    email,
    phone: String(req.body.phone || "").trim(),
    currentLocation: String(req.body.currentLocation || "").trim(),
    currentCompany: String(req.body.currentCompany || "").trim(),
    experienceYears: String(req.body.experienceYears || "").trim(),
    expectedCtc: String(req.body.expectedCtc || "").trim(),
    noticePeriod: String(req.body.noticePeriod || "").trim(),
    photoUrl: String(req.body.photoUrl || "").trim(),
    portfolio: String(req.body.portfolio || "").trim(),
    coverLetter: String(req.body.coverLetter || "").trim(),
    source: String(req.body.source || "Direct").trim(),
    screeningAnswers: Array.isArray(req.body.screeningAnswers)
      ? req.body.screeningAnswers.map((item) => ({
          question: String(item?.question || "").trim(),
          answer: String(item?.answer || "").trim(),
        })).filter((item) => item.question)
      : [],
    consent: true,
    note: String(req.body.note || "").trim(),
    role: roleTitle,
    resumeName,
    resumeType,
    resumeSize,
    resumeDataUrl,
    status: "New",
    rating: 0,
    internalNotes: "",
    submittedAt: nowIso(),
  };

  const result = await db.collection("applications").insertOne(application);
  await logAudit({ name: name, email, role: "Candidate", memberId: result.insertedId.toString() }, "apply", "application", result.insertedId.toString(), application.jobTitle);
  res.status(201).json({
    message: `${name}, your application for ${application.jobTitle} has been received.`,
    application: { ...mapApplication({ ...application, _id: result.insertedId }) },
  });
});

app.post("/api/contact", async (req, res) => {
  const contact = {
    name: String(req.body.name || "").trim(),
    email: String(req.body.email || "").trim().toLowerCase(),
    company: String(req.body.company || "").trim(),
    service: String(req.body.service || "").trim(),
    message: String(req.body.message || "").trim(),
    submittedAt: new Date().toISOString(),
  };
  await db.collection("contacts").insertOne(contact);
  res.json({
    message: `${contact.name || "Team"}, thanks for reaching out to CloudSoft.`,
    receivedAt: contact.submittedAt,
  });
});

app.post("/api/job-alerts", async (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const preferences = {
    department: String(req.body.department || "All").trim(),
    location: String(req.body.location || "All").trim(),
    type: String(req.body.type || "All").trim(),
  };
  if (!email) {
    res.status(400).json({ error: "Email is required" });
    return;
  }
  await db.collection("jobAlerts").updateOne(
    { email },
    { $set: { email, preferences, updatedAt: nowIso() }, $setOnInsert: { createdAt: nowIso() } },
    { upsert: true }
  );
  res.json({ message: `Job alerts enabled for ${email}.` });
});

app.get("/api/candidate/applications", authRequired, loadCandidate, async (req, res) => {
  const applications = await db.collection("applications").find({ email: req.candidate.email }).sort({ submittedAt: -1 }).toArray();
  res.json({ applications: applications.map(mapApplication) });
});

app.post("/api/candidate/job-alerts", authRequired, loadCandidate, async (req, res) => {
  const preferences = {
    department: String(req.body.department || "All").trim(),
    location: String(req.body.location || "All").trim(),
    type: String(req.body.type || "All").trim(),
  };
  await db.collection("jobAlerts").updateOne(
    { email: req.candidate.email },
    { $set: { email: req.candidate.email, preferences, updatedAt: nowIso() }, $setOnInsert: { createdAt: nowIso() } },
    { upsert: true }
  );
  res.json({ message: `Job alerts enabled for ${req.candidate.email}.` });
});

app.post("/api/candidate-portal/lookup", async (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  if (!email) {
    res.status(400).json({ error: "Email is required" });
    return;
  }
  const applications = await db.collection("applications").find({ email }).sort({ submittedAt: -1 }).toArray();
  res.json({ applications: applications.map(mapApplication) });
});

app.patch("/api/candidate/applications/:id/withdraw", authRequired, loadCandidate, async (req, res) => {
  const result = await db.collection("applications").findOneAndUpdate(
    { _id: new ObjectId(req.params.id), email: req.candidate.email },
    { $set: { status: "Withdrawn", reviewedAt: nowIso() } },
    { returnDocument: "after" }
  );
  if (!result) {
    res.status(404).json({ error: "Application not found" });
    return;
  }
  await logAudit(req.candidate, "withdraw", "application", result._id.toString(), result.jobTitle);
  res.json({ application: mapApplication(result) });
});

app.patch("/api/candidate-portal/applications/:id/withdraw", async (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  if (!email) {
    res.status(400).json({ error: "Email is required" });
    return;
  }
  const result = await db.collection("applications").findOneAndUpdate(
    { _id: new ObjectId(req.params.id), email },
    { $set: { status: "Withdrawn", reviewedAt: nowIso() } },
    { returnDocument: "after" }
  );
  if (!result) {
    res.status(404).json({ error: "Application not found" });
    return;
  }
  await logAudit({ email, role: "Candidate", memberId: result._id.toString() }, "withdraw", "application", result._id.toString(), result.jobTitle);
  res.json({ application: mapApplication(result) });
});

app.get("/api/internal/dashboard", authRequired, loadMember, async (req, res) => {
  res.json(await buildDashboard(req.member));
});

app.get("/api/internal/reports", authRequired, loadMember, requireRoles("Admin", "Recruiter", "HR"), async (req, res) => {
  const jobFilter = req.member.role === "Recruiter" ? { createdById: req.member._id.toString() } : {};
  const applicationFilter = req.member.role === "Recruiter" ? { ownerMemberId: req.member._id.toString() } : {};
  const [jobs, applications] = await Promise.all([
    db.collection("jobs").find(jobFilter).toArray(),
    db.collection("applications").find(applicationFilter).toArray(),
  ]);
  const byJob = jobs.map((job) => ({
    id: job._id.toString(),
    title: job.title,
    applicants: applications.filter((application) => application.jobId === job._id.toString()).length,
    status: job.status,
    visibility: job.visibility || "public",
  }));
  const bySource = applications.reduce((acc, application) => {
    const key = application.source || "Direct";
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
  res.json({
    totals: {
      jobs: jobs.length,
      applications: applications.length,
      shortlisted: applications.filter((application) => application.status === "Shortlisted").length,
      hired: applications.filter((application) => application.status === "Hired").length,
    },
    byJob,
    bySource,
  });
});

app.get("/api/internal/jobs", authRequired, loadMember, async (req, res) => {
  const filter = req.member.role === "Recruiter" ? { createdById: req.member._id.toString() } : {};
  const jobs = await db.collection("jobs").find(filter).sort({ createdAt: -1 }).toArray();
  res.json({ jobs: jobs.map(mapJob) });
});

app.post("/api/internal/jobs", authRequired, loadMember, requireRoles("Admin", "Recruiter", "HR"), async (req, res) => {
  const now = nowIso();
  const job = {
    title: String(req.body.title || "").trim(),
    department: String(req.body.department || "Engineering").trim(),
    location: String(req.body.location || "Hazaribagh, Jharkhand, India").trim(),
    type: String(req.body.type || "Full-time").trim(),
    experience: String(req.body.experience || "").trim(),
    salaryRange: String(req.body.salaryRange || "").trim(),
    skills: Array.isArray(req.body.skills) ? req.body.skills.map((item) => String(item).trim()).filter(Boolean) : [],
    summary: String(req.body.summary || "").trim(),
    description: String(req.body.description || "").trim(),
    screeningQuestions: Array.isArray(req.body.screeningQuestions)
      ? req.body.screeningQuestions.map((item) => ({
          question: String(item?.question || "").trim(),
          type: String(item?.type || "text").trim() || "text",
        })).filter((item) => item.question)
      : [],
    workflowStages: Array.isArray(req.body.workflowStages)
      ? req.body.workflowStages.map((item) => String(item).trim()).filter(Boolean)
      : [],
    visibility: String(req.body.visibility || "public").trim(),
    publishDate: String(req.body.publishDate || now.slice(0, 10)).trim(),
    expiryDate: String(req.body.expiryDate || "").trim(),
    status: String(req.body.status || "active").trim(),
    createdById: req.member._id.toString(),
    createdByName: req.member.name,
    createdAt: now,
    updatedAt: now,
  };

  if (!job.title) {
    res.status(400).json({ error: "Job title is required" });
    return;
  }

  const result = await db.collection("jobs").insertOne(job);
  await logAudit(req.member, "create", "job", result.insertedId.toString(), job.title);
  res.status(201).json({ job: mapJob({ ...job, _id: result.insertedId }) });
});

app.patch("/api/internal/jobs/:id", authRequired, loadMember, requireRoles("Admin", "Recruiter", "HR"), async (req, res) => {
  const filter = { _id: new ObjectId(req.params.id) };
  if (req.member.role === "Recruiter") {
    filter.createdById = req.member._id.toString();
  }

  const update = {
    updatedAt: nowIso(),
  };

  const fields = ["title", "department", "location", "type", "experience", "salaryRange", "summary", "description", "status", "visibility", "publishDate", "expiryDate"];
  for (const field of fields) {
    if (req.body[field] !== undefined) {
      update[field] = String(req.body[field] || "").trim();
    }
  }
  if (Array.isArray(req.body.skills)) {
    update.skills = req.body.skills.map((item) => String(item).trim()).filter(Boolean);
  }
  if (Array.isArray(req.body.screeningQuestions)) {
    update.screeningQuestions = req.body.screeningQuestions.map((item) => ({
      question: String(item?.question || "").trim(),
      type: String(item?.type || "text").trim() || "text",
    })).filter((item) => item.question);
  }
  if (Array.isArray(req.body.workflowStages)) {
    update.workflowStages = req.body.workflowStages.map((item) => String(item).trim()).filter(Boolean);
  }

  const result = await db.collection("jobs").findOneAndUpdate(filter, { $set: update }, { returnDocument: "after" });
  if (!result) {
    res.status(404).json({ error: "Job not found" });
    return;
  }
  await logAudit(req.member, "update", "job", result._id.toString(), result.title);
  res.json({ job: mapJob(result) });
});

app.post("/api/internal/jobs/:id/duplicate", authRequired, loadMember, requireRoles("Admin", "Recruiter", "HR"), async (req, res) => {
  const existing = await db.collection("jobs").findOne({ _id: new ObjectId(req.params.id) }).catch(() => null);
  if (!existing) {
    res.status(404).json({ error: "Job not found" });
    return;
  }
  if (req.member.role === "Recruiter" && existing.createdById !== req.member._id.toString()) {
    res.status(403).json({ error: "Forbidden" });
    return;
  }
  const clone = {
    ...existing,
    title: `${existing.title} Copy`,
    status: "draft",
    createdById: req.member._id.toString(),
    createdByName: req.member.name,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  };
  delete clone._id;
  const result = await db.collection("jobs").insertOne(clone);
  await logAudit(req.member, "duplicate", "job", result.insertedId.toString(), clone.title);
  res.status(201).json({ job: mapJob({ ...clone, _id: result.insertedId }) });
});

app.delete("/api/internal/jobs/:id", authRequired, loadMember, requireRoles("Admin", "Recruiter", "HR"), async (req, res) => {
  const filter = { _id: new ObjectId(req.params.id) };
  if (req.member.role === "Recruiter") {
    filter.createdById = req.member._id.toString();
  }
  const result = await db.collection("jobs").findOneAndDelete(filter);
  if (!result) {
    res.status(404).json({ error: "Job not found" });
    return;
  }
  await logAudit(req.member, "delete", "job", result._id.toString(), result.title);
  res.json({ message: "Job deleted" });
});

app.get("/api/internal/applications", authRequired, loadMember, requireRoles("Admin", "Recruiter", "HR"), async (req, res) => {
  const filter = req.member.role === "Recruiter" ? { ownerMemberId: req.member._id.toString() } : {};
  const applications = await db.collection("applications").find(filter).sort({ submittedAt: -1 }).toArray();
  res.json({ applications: applications.map(mapApplication) });
});

app.patch("/api/internal/applications/:id/status", authRequired, loadMember, requireRoles("Admin", "Recruiter", "HR"), async (req, res) => {
  const nextStatus = String(req.body.status || "").trim();
  if (!nextStatus) {
    res.status(400).json({ error: "Status is required" });
    return;
  }

  const filter = { _id: new ObjectId(req.params.id) };
  if (req.member.role === "Recruiter") {
    filter.ownerMemberId = req.member._id.toString();
  }

  const result = await db.collection("applications").findOneAndUpdate(
    filter,
    { $set: { status: nextStatus, reviewedAt: new Date().toISOString() } },
    { returnDocument: "after" }
  );
  if (!result) {
    res.status(404).json({ error: "Application not found" });
    return;
  }
  await logAudit(req.member, "status-change", "application", result._id.toString(), nextStatus);
  res.json({ application: mapApplication(result) });
});

app.patch("/api/internal/applications/:id/review", authRequired, loadMember, requireRoles("Admin", "Recruiter", "HR"), async (req, res) => {
  const filter = { _id: new ObjectId(req.params.id) };
  if (req.member.role === "Recruiter") {
    filter.ownerMemberId = req.member._id.toString();
  }
  const review = {
    reviewedAt: nowIso(),
  };
  if (req.body.status !== undefined) review.status = String(req.body.status || "").trim() || "New";
  if (req.body.internalNotes !== undefined) review.internalNotes = String(req.body.internalNotes || "").trim();
  if (req.body.rating !== undefined) review.rating = Math.max(0, Math.min(5, Number(req.body.rating || 0)));

  const result = await db.collection("applications").findOneAndUpdate(
    filter,
    { $set: review },
    { returnDocument: "after" }
  );
  if (!result) {
    res.status(404).json({ error: "Application not found" });
    return;
  }
  await logAudit(req.member, "review", "application", result._id.toString(), `rating=${review.rating ?? ""}`);
  res.json({ application: mapApplication(result) });
});

app.get("/api/internal/communications", authRequired, loadMember, requireRoles("Admin", "Recruiter", "HR"), async (req, res) => {
  const filter = req.member.role === "Recruiter" ? { senderId: req.member._id.toString() } : {};
  const logs = await db.collection("communications").find(filter).sort({ sentAt: -1 }).limit(100).toArray();
  res.json({ communications: logs.map((item) => ({ ...item, id: item._id.toString() })) });
});

app.post("/api/internal/communications", authRequired, loadMember, requireRoles("Admin", "Recruiter", "HR"), async (req, res) => {
  const entry = {
    candidateEmail: String(req.body.candidateEmail || "").trim().toLowerCase(),
    candidateName: String(req.body.candidateName || "").trim(),
    subject: String(req.body.subject || "").trim(),
    body: String(req.body.body || "").trim(),
    template: String(req.body.template || "").trim(),
    senderId: req.member._id.toString(),
    senderName: req.member.name,
    sentAt: nowIso(),
  };
  if (!entry.candidateEmail || !entry.subject || !entry.body) {
    res.status(400).json({ error: "Candidate email, subject, and body are required" });
    return;
  }
  const result = await db.collection("communications").insertOne(entry);
  await logAudit(req.member, "communicate", "communication", result.insertedId.toString(), entry.subject);
  res.status(201).json({ communication: { ...entry, id: result.insertedId.toString() } });
});

app.get("/api/internal/members", authRequired, loadMember, requireRoles("Admin"), async (_req, res) => {
  const members = await db.collection("members").find({}).sort({ createdAt: -1 }).toArray();
  res.json({ members: members.map(mapMember) });
});

app.post("/api/internal/members", authRequired, loadMember, requireRoles("Admin"), async (req, res) => {
  const name = String(req.body.name || "").trim();
  const email = String(req.body.email || "").trim().toLowerCase();
  const role = String(req.body.role || "").trim();
  const password = String(req.body.password || "").trim();

  if (!name || !email || !role || !password) {
    res.status(400).json({ error: "Name, email, role, and password are required" });
    return;
  }
  const passwordPolicyError = validatePasswordPolicy(password);
  if (passwordPolicyError) {
    res.status(400).json({ error: passwordPolicyError });
    return;
  }

  const exists = await db.collection("members").findOne({ email });
  if (exists) {
    res.status(409).json({ error: "Member already exists" });
    return;
  }

  const member = {
    name,
    email,
    role,
    passwordHash: createPasswordHash(password),
    status: "active",
    createdAt: new Date().toISOString(),
  };

  const result = await db.collection("members").insertOne(member);
  await logAudit(req.member, "create", "member", result.insertedId.toString(), member.email);
  res.status(201).json({ member: mapMember({ ...member, _id: result.insertedId }) });
});

app.patch("/api/internal/members/:id", authRequired, loadMember, requireRoles("Admin"), async (req, res) => {
  const update = {};
  if (req.body.name !== undefined) update.name = String(req.body.name || "").trim();
  if (req.body.email !== undefined) update.email = String(req.body.email || "").trim().toLowerCase();
  if (req.body.role !== undefined) update.role = String(req.body.role || "").trim();
  if (req.body.status !== undefined) update.status = String(req.body.status || "").trim();
  if (req.body.password !== undefined && String(req.body.password || "").trim()) {
    const nextPassword = String(req.body.password).trim();
    const passwordPolicyError = validatePasswordPolicy(nextPassword);
    if (passwordPolicyError) {
      res.status(400).json({ error: passwordPolicyError });
      return;
    }
    update.passwordHash = createPasswordHash(nextPassword);
  }
  const result = await db.collection("members").findOneAndUpdate(
    { _id: new ObjectId(req.params.id) },
    { $set: update },
    { returnDocument: "after" }
  );
  if (!result) {
    res.status(404).json({ error: "Member not found" });
    return;
  }
  await logAudit(req.member, "update", "member", result._id.toString(), result.email);
  res.json({ member: mapMember(result) });
});

app.get("/api/internal/settings", authRequired, loadMember, requireRoles("Admin"), async (_req, res) => {
  const settings = await db.collection("settings").findOne({ key: "system" });
  res.json({
    settings: settings || {
      key: "system",
      departments: ["Engineering", "Design", "AI & ML", "Cloud & DevOps", "Product", "HR", "Sales"],
      locations: ["Hazaribagh, Jharkhand, India", "Remote"],
      jobTypes: ["Full-time", "Part-time", "Contract", "Internship"],
      emailTemplates: {
        applicationReceived: "Thanks for applying to CloudSoft. We have received your application.",
        interviewInvite: "You have been shortlisted for the next round.",
        rejection: "Thank you for your interest in CloudSoft.",
      },
      consentText: "I agree to CloudSoft storing and reviewing my application data for hiring purposes.",
      customFields: ["Portfolio URL"],
      branding: {
        primaryColor: "#4f7cff",
        secondaryColor: "#18b5ff",
        logoText: "CloudSoft Technology",
      },
    },
  });
});

app.patch("/api/internal/settings", authRequired, loadMember, requireRoles("Admin"), async (req, res) => {
  const nextSettings = {
    key: "system",
    departments: Array.isArray(req.body.departments) ? req.body.departments.map((item) => String(item).trim()).filter(Boolean) : [],
    locations: Array.isArray(req.body.locations) ? req.body.locations.map((item) => String(item).trim()).filter(Boolean) : [],
    jobTypes: Array.isArray(req.body.jobTypes) ? req.body.jobTypes.map((item) => String(item).trim()).filter(Boolean) : [],
    emailTemplates: req.body.emailTemplates || {},
    consentText: String(req.body.consentText || "").trim(),
    customFields: Array.isArray(req.body.customFields) ? req.body.customFields.map((item) => String(item).trim()).filter(Boolean) : [],
    branding: req.body.branding || {},
    updatedAt: nowIso(),
  };
  await db.collection("settings").updateOne({ key: "system" }, { $set: nextSettings }, { upsert: true });
  await logAudit(req.member, "update", "settings", "system", "System settings updated");
  res.json({ settings: nextSettings });
});

app.get("/api/internal/audit-logs", authRequired, loadMember, requireRoles("Admin"), async (_req, res) => {
  const logs = await db.collection("auditLogs").find({}).sort({ createdAt: -1 }).limit(200).toArray();
  res.json({ logs: logs.map((item) => ({ ...item, id: item._id.toString() })) });
});

// Fallback for SPA routing in production
if (process.env.NODE_ENV === "production") {
  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) {
      return next();
    }
    res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
  });
}

app.use((error, _req, res, _next) => {
  console.error(error);
  // Don't leak stack traces in production
  res.status(500).json({
    error: IS_PRODUCTION ? "Internal server error" : error.message || "Internal server error",
  });
});

/* ═══════════════════════════════════════════════════
   Server Startup & Graceful Shutdown
   ═══════════════════════════════════════════════════ */
let server;

async function start() {
  mongoClient = new MongoClient(MONGODB_URI, {
    maxPoolSize: 20,
    minPoolSize: 2,
    maxIdleTimeMS: 30000,
    connectTimeoutMS: 10000,
    serverSelectionTimeoutMS: 10000,
    retryWrites: true,
    retryReads: true,
  });
  await mongoClient.connect();
  console.log(`MongoDB connected to ${DB_NAME}`);
  db = mongoClient.db(DB_NAME);
  await ensureDatabaseIndexes();
  await seedDatabase();
  server = app.listen(PORT, () => {
    console.log(`CloudSoft API running at http://localhost:${PORT}/api`);
    console.log(`Environment: ${IS_PRODUCTION ? "production" : "development"}`);
  });
}

async function shutdown(signal) {
  console.log(`\n${signal} received. Shutting down gracefully...`);
  if (server) {
    server.close(() => {
      console.log("HTTP server closed.");
    });
  }
  if (mongoClient) {
    await mongoClient.close();
    console.log("MongoDB connection closed.");
  }
  process.exit(0);
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

start().catch((error) => {
  console.error("Failed to start backend:", error);
  process.exit(1);
});
