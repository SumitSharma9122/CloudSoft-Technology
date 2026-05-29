package com.cloudsoft;

import com.sun.net.httpserver.Headers;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Main {
  private static final List<String> contactSubmissions = new ArrayList<>();
  private static final List<String> applicationSubmissions = new ArrayList<>();
  private static final List<Job> jobsList = new ArrayList<>();
  private static final AtomicInteger jobCounter = new AtomicInteger(100);

  static {
    jobsList.add(new Job("cs-ml-01", "Senior AI Engineer", "AI & ML", "Remote / India", "Full-time", "5+ years", "₹25L – ₹45L", new String[]{"Python","PyTorch","LLMs","RAG","MLOps"}, "Lead applied AI delivery across copilots, retrieval systems, evaluation pipelines, and cloud deployment.", "Join our Applied Intelligence team to architect and ship production-grade AI systems. You will lead technical design for LLM-based copilots, build evaluation frameworks, design RAG pipelines, and own the full ML lifecycle from experimentation to production deployment on cloud infrastructure.", "active", LocalDate.now().toString()));
    jobsList.add(new Job("cs-fe-02", "Frontend Experience Engineer", "Engineering", "Bengaluru", "Full-time", "3+ years", "₹18L – ₹32L", new String[]{"React","TypeScript","CSS","Animations","Figma"}, "Craft high-end web experiences with strong motion systems, accessibility, and component architecture.", "Build world-class web interfaces that set the bar for visual polish and interaction quality. You will work closely with designers to implement pixel-perfect UIs, create reusable component systems, and push the boundaries of what's possible with modern CSS and animation frameworks.", "active", LocalDate.now().toString()));
    jobsList.add(new Job("cs-cld-03", "Cloud Platform Architect", "Cloud & DevOps", "Hybrid / Pune", "Full-time", "7+ years", "₹35L – ₹55L", new String[]{"AWS","Terraform","Kubernetes","CI/CD","Security"}, "Design secure delivery platforms, DevSecOps pipelines, and scalable cloud foundations for enterprise clients.", "Lead cloud architecture for enterprise clients, designing multi-region, highly available systems on AWS and Azure. You will build infrastructure-as-code frameworks, implement zero-trust security models, optimize cloud costs, and mentor platform engineering teams.", "active", LocalDate.now().toString()));
    jobsList.add(new Job("cs-des-04", "Senior Product Designer", "Design", "Remote / India", "Full-time", "4+ years", "₹20L – ₹38L", new String[]{"Figma","Design Systems","UX Research","Prototyping","Motion Design"}, "Own end-to-end product design for enterprise SaaS and consumer applications with premium visual standards.", "Shape product experiences from concept to launch. You will conduct user research, create wireframes and high-fidelity prototypes, build and maintain design systems, and collaborate with engineers to ensure pixel-perfect implementation of your vision.", "active", LocalDate.now().toString()));
    jobsList.add(new Job("cs-be-05", "Backend Engineer (Java/Node)", "Engineering", "Bengaluru / Hybrid", "Full-time", "3+ years", "₹16L – ₹30L", new String[]{"Java","Node.js","PostgreSQL","REST APIs","Microservices"}, "Build scalable backend systems powering enterprise platforms, APIs, and data pipelines.", "Design and implement high-performance backend services for our client projects. You will build RESTful APIs, design database schemas, implement authentication and authorization, and work on microservices architectures that handle millions of requests per day.", "active", LocalDate.now().toString()));
    jobsList.add(new Job("cs-pm-06", "Technical Product Manager", "Product", "Remote / India", "Full-time", "5+ years", "₹22L – ₹40L", new String[]{"Product Strategy","Agile","Data Analysis","Stakeholder Mgmt","Roadmapping"}, "Drive product strategy and delivery for AI and cloud platform products across enterprise engagements.", "Own the product roadmap and delivery for complex enterprise programs. You will translate business requirements into technical specifications, prioritize features using data-driven frameworks, manage cross-functional teams, and present to C-level stakeholders.", "active", LocalDate.now().toString()));
  }

  private static final String COMPANY_JSON =
      """
      {
        "name": "CloudSoft Technology",
        "tagline": "Premium AI, cloud, web, and app delivery",
        "specialties": ["AI and ML", "Cloud engineering", "Website development", "Application development"],
        "hq": "Bengaluru, India",
        "presence": "India, Middle East, Europe, North America"
      }
      """;

  private static final String SERVICES_JSON =
      """
      {
        "services": [
          {
            "title": "AI Product Engineering",
            "description": "Copilots, retrieval systems, MLOps, and automation programs."
          },
          {
            "title": "Cloud and Platform",
            "description": "Secure multi-cloud engineering, modernization, SRE, and cost optimization."
          },
          {
            "title": "Enterprise Web",
            "description": "Premium React experiences, content systems, portals, and analytics-enabled journeys."
          },
          {
            "title": "Mobile and Apps",
            "description": "Cross-platform product development with lifecycle support and performance optimization."
          }
        ]
      }
      """;

  private static final String CASE_STUDIES_JSON =
      """
      {
        "caseStudies": [
          {
            "client": "NovaBank",
            "category": "AI Risk Intelligence",
            "outcome": "Reduced manual underwriting review time by 61%."
          },
          {
            "client": "Velora Commerce",
            "category": "Performance Commerce Platform",
            "outcome": "Lifted conversion by 34% after replatforming."
          },
          {
            "client": "PulseCare",
            "category": "Patient Experience App",
            "outcome": "Reached 4.8 app rating with 52% faster onboarding."
          }
        ]
      }
      """;

  public static void main(String[] args) throws IOException {
    HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);
    server.createContext("/api", new ApiHandler());
    server.setExecutor(Executors.newFixedThreadPool(8));
    server.start();

    System.out.println("CloudSoft API running at http://localhost:8080/api");
  }

  // ── Routing ───────────────────────────────────────────────────────────────

  private static final class ApiHandler implements HttpHandler {
    // Pattern to match /api/jobs/{id} – id is one or more non-slash chars
    private static final Pattern JOBS_ID_PATTERN = Pattern.compile("^/api/jobs/([^/]+)$");

    @Override
    public void handle(HttpExchange exchange) throws IOException {
      addCorsHeaders(exchange.getResponseHeaders());

      // Handle CORS preflight
      if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
        exchange.sendResponseHeaders(204, -1);
        exchange.close();
        return;
      }

      String path = exchange.getRequestURI().getPath();
      String method = exchange.getRequestMethod().toUpperCase();

      try {
        // ── Static info endpoints (GET only) ────────────────────────────
        if (path.equals("/api/health") && "GET".equals(method)) {
          respondJson(exchange, 200, "{\"status\":\"ok\"}");
          return;
        }
        if (path.equals("/api/company") && "GET".equals(method)) {
          respondJson(exchange, 200, COMPANY_JSON);
          return;
        }
        if (path.equals("/api/services") && "GET".equals(method)) {
          respondJson(exchange, 200, SERVICES_JSON);
          return;
        }
        if (path.equals("/api/case-studies") && "GET".equals(method)) {
          respondJson(exchange, 200, CASE_STUDIES_JSON);
          return;
        }
        if (path.equals("/api/dashboard") && "GET".equals(method)) {
          respondJson(exchange, 200, buildDashboardJson());
          return;
        }

        // ── Contact ─────────────────────────────────────────────────────
        if (path.equals("/api/contact") && "POST".equals(method)) {
          handleContact(exchange);
          return;
        }

        // ── Applications ────────────────────────────────────────────────
        if (path.equals("/api/applications") && "POST".equals(method)) {
          handleApplication(exchange);
          return;
        }
        if (path.equals("/api/applications") && "GET".equals(method)) {
          handleGetApplications(exchange);
          return;
        }

        // ── Jobs collection ─────────────────────────────────────────────
        if (path.equals("/api/jobs") && "GET".equals(method)) {
          respondJson(exchange, 200, buildJobsJson());
          return;
        }
        if (path.equals("/api/jobs") && "POST".equals(method)) {
          handleCreateJob(exchange);
          return;
        }

        // ── Single-job operations (PUT / DELETE on /api/jobs/{id}) ──────
        Matcher jobIdMatcher = JOBS_ID_PATTERN.matcher(path);
        if (jobIdMatcher.matches()) {
          String jobId = jobIdMatcher.group(1);
          if ("PUT".equals(method)) {
            handleUpdateJob(exchange, jobId);
            return;
          }
          if ("DELETE".equals(method)) {
            handleDeleteJob(exchange, jobId);
            return;
          }
          if ("GET".equals(method)) {
            handleGetSingleJob(exchange, jobId);
            return;
          }
        }

        // ── Fallback ────────────────────────────────────────────────────
        respondJson(exchange, 404, "{\"error\":\"Route not found\"}");
      } catch (Exception e) {
        e.printStackTrace();
        respondJson(exchange, 500, "{\"error\":\"Internal server error: " + escapeJson(e.getMessage()) + "\"}");
      }
    }
  }

  // ── Jobs CRUD ──────────────────────────────────────────────────────────────

  private static synchronized String buildJobsJson() {
    StringBuilder sb = new StringBuilder();
    sb.append("{\"jobs\":[");
    for (int i = 0; i < jobsList.size(); i++) {
      if (i > 0) sb.append(",");
      sb.append(jobsList.get(i).toJson());
    }
    sb.append("]}");
    return sb.toString();
  }

  private static synchronized void handleGetSingleJob(HttpExchange exchange, String jobId) throws IOException {
    for (Job job : jobsList) {
      if (job.id.equals(jobId)) {
        respondJson(exchange, 200, job.toJson());
        return;
      }
    }
    respondJson(exchange, 404, "{\"error\":\"Job not found\"}");
  }

  private static synchronized void handleCreateJob(HttpExchange exchange) throws IOException {
    String body = readBody(exchange.getRequestBody());
    String id = "cs-" + jobCounter.incrementAndGet();
    String title = extractJsonString(body, "title");
    String department = extractJsonString(body, "department");
    String location = extractJsonString(body, "location");
    String type = extractJsonString(body, "type");
    String experience = extractJsonString(body, "experience");
    String salaryRange = extractJsonString(body, "salaryRange");
    String summary = extractJsonString(body, "summary");
    String description = extractJsonString(body, "description");
    String[] skills = extractJsonStringArray(body, "skills");
    String postedDate = LocalDate.now().toString();

    Job job = new Job(id, title, department, location, type, experience, salaryRange, skills, summary, description, "active", postedDate);
    jobsList.add(job);

    respondJson(exchange, 201, "{\"message\":\"Job created successfully\",\"id\":\"" + escapeJson(id) + "\"}");
  }

  private static synchronized void handleUpdateJob(HttpExchange exchange, String jobId) throws IOException {
    String body = readBody(exchange.getRequestBody());
    for (int i = 0; i < jobsList.size(); i++) {
      if (jobsList.get(i).id.equals(jobId)) {
        Job old = jobsList.get(i);
        String title = extractJsonString(body, "title");
        String status = extractJsonString(body, "status");
        String department = extractJsonString(body, "department");
        String location = extractJsonString(body, "location");
        String type = extractJsonString(body, "type");
        String experience = extractJsonString(body, "experience");
        String salaryRange = extractJsonString(body, "salaryRange");
        String summary = extractJsonString(body, "summary");
        String description = extractJsonString(body, "description");

        // For skills, check if present in body; if so use parsed value, otherwise keep old
        String[] skills = body.contains("\"skills\"") ? extractJsonStringArray(body, "skills") : old.skills;

        Job updated = new Job(
          old.id,
          title.isEmpty() ? old.title : title,
          department.isEmpty() ? old.department : department,
          location.isEmpty() ? old.location : location,
          type.isEmpty() ? old.type : type,
          experience.isEmpty() ? old.experience : experience,
          salaryRange.isEmpty() ? old.salaryRange : salaryRange,
          skills,
          summary.isEmpty() ? old.summary : summary,
          description.isEmpty() ? old.description : description,
          status.isEmpty() ? old.status : status,
          old.postedDate
        );
        jobsList.set(i, updated);
        respondJson(exchange, 200, "{\"message\":\"Job updated\",\"id\":\"" + escapeJson(jobId) + "\"}");
        return;
      }
    }
    respondJson(exchange, 404, "{\"error\":\"Job not found\"}");
  }

  private static synchronized void handleDeleteJob(HttpExchange exchange, String jobId) throws IOException {
    boolean removed = jobsList.removeIf(j -> j.id.equals(jobId));
    if (removed) {
      respondJson(exchange, 200, "{\"message\":\"Job deleted\",\"id\":\"" + escapeJson(jobId) + "\"}");
    } else {
      respondJson(exchange, 404, "{\"error\":\"Job not found\"}");
    }
  }

  // ── Applications ───────────────────────────────────────────────────────────

  private static void handleGetApplications(HttpExchange exchange) throws IOException {
    StringBuilder sb = new StringBuilder();
    sb.append("{\"applications\":[");
    synchronized (applicationSubmissions) {
      for (int i = 0; i < applicationSubmissions.size(); i++) {
        if (i > 0) sb.append(",");
        sb.append(applicationSubmissions.get(i));
      }
      sb.append("],\"count\":");
      sb.append(applicationSubmissions.size());
    }
    sb.append("}");
    respondJson(exchange, 200, sb.toString());
  }

  private static void handleApplication(HttpExchange exchange) throws IOException {
    String body = readBody(exchange.getRequestBody());
    String name = extractJsonString(body, "name");
    String role = extractJsonString(body, "role");
    int count;
    synchronized (applicationSubmissions) {
      applicationSubmissions.add(body);
      count = applicationSubmissions.size();
    }

    String response =
        """
        {
          "message": "%s, your application for %s has been received.",
          "receivedAt": "%s",
          "submissionCount": %d
        }
        """
            .formatted(
                escapeJson(name.isBlank() ? "Candidate" : name),
                escapeJson(role.isBlank() ? "the selected role" : role),
                Instant.now(),
                count);

    respondJson(exchange, 200, response);
  }

  // ── Contact ────────────────────────────────────────────────────────────────

  private static void handleContact(HttpExchange exchange) throws IOException {
    String body = readBody(exchange.getRequestBody());
    String name = extractJsonString(body, "name");
    String company = extractJsonString(body, "company");
    int count;
    synchronized (contactSubmissions) {
      contactSubmissions.add(body);
      count = contactSubmissions.size();
    }

    String response =
        """
        {
          "message": "%s, thanks for reaching out. CloudSoft will review your inquiry for %s.",
          "receivedAt": "%s",
          "submissionCount": %d
        }
        """
            .formatted(
                escapeJson(name.isBlank() ? "Team" : name),
                escapeJson(company.isBlank() ? "your company" : company),
                Instant.now(),
                count);

    respondJson(exchange, 200, response);
  }

  // ── Dashboard ──────────────────────────────────────────────────────────────

  private static String buildDashboardJson() {
    return """
        {
          "metrics": [
            {
              "title": "Revenue Pipeline",
              "value": "$4.8M",
              "delta": "+18% quarter-on-quarter"
            },
            {
              "title": "Active Enterprise Programs",
              "value": "26",
              "delta": "11 AI, 8 cloud, 7 product programs"
            },
            {
              "title": "Delivery Health",
              "value": "96%",
              "delta": "Milestones on track across active accounts"
            },
            {
              "title": "Client Retention",
              "value": "92%",
              "delta": "Expanded engagements over the last 12 months"
            }
          ],
          "deliveryBoard": [
            {
              "account": "NovaBank",
              "stream": "AI operations",
              "owner": "Applied Intelligence Pod",
              "status": "On track"
            },
            {
              "account": "PulseCare",
              "stream": "Mobile patient platform",
              "owner": "Product Studio",
              "status": "Launch prep"
            },
            {
              "account": "Velora Commerce",
              "stream": "Cloud modernization",
              "owner": "Platform Engineering",
              "status": "Scaling"
            },
            {
              "account": "Orion Freight",
              "stream": "Forecasting engine",
              "owner": "Data Systems",
              "status": "Pilot"
            }
          ]
        }
        """;
  }

  // ── HTTP helpers ───────────────────────────────────────────────────────────

  private static void addCorsHeaders(Headers headers) {
    headers.add("Access-Control-Allow-Origin", "*");
    headers.add("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    headers.add("Access-Control-Allow-Headers", "Content-Type, Authorization");
    headers.add("Access-Control-Max-Age", "86400");
    headers.add("Content-Type", "application/json; charset=utf-8");
  }

  private static void respondJson(HttpExchange exchange, int statusCode, String body) throws IOException {
    byte[] bytes = body.getBytes(StandardCharsets.UTF_8);
    exchange.sendResponseHeaders(statusCode, bytes.length);
    try (OutputStream outputStream = exchange.getResponseBody()) {
      outputStream.write(bytes);
    }
  }

  private static String readBody(InputStream inputStream) throws IOException {
    return new String(inputStream.readAllBytes(), StandardCharsets.UTF_8);
  }

  // ── JSON helpers (hand-rolled – no library dependency) ─────────────────────

  /**
   * Extracts a simple string value for a given key from a JSON body.
   * Handles escaped quotes inside values.
   */
  private static String extractJsonString(String body, String key) {
    Pattern pattern = Pattern.compile("\"" + Pattern.quote(key) + "\"\\s*:\\s*\"((?:[^\"\\\\]|\\\\.)*)\"");
    Matcher matcher = pattern.matcher(body);
    return matcher.find() ? matcher.group(1).replace("\\\"", "\"").replace("\\\\", "\\").trim() : "";
  }

  /**
   * Extracts a JSON array of strings for a given key.
   * Supports: "skills": ["Java", "Node.js"]
   * Falls back to comma-separated string: "skills": "Java, Node.js"
   */
  private static String[] extractJsonStringArray(String body, String key) {
    // First try to match a JSON array: "key": ["a", "b", "c"]
    Pattern arrayPattern = Pattern.compile("\"" + Pattern.quote(key) + "\"\\s*:\\s*\\[([^\\]]*)\\]");
    Matcher arrayMatcher = arrayPattern.matcher(body);
    if (arrayMatcher.find()) {
      String inner = arrayMatcher.group(1).trim();
      if (inner.isEmpty()) return new String[0];
      // Extract each quoted string from the array
      List<String> items = new ArrayList<>();
      Pattern itemPattern = Pattern.compile("\"((?:[^\"\\\\]|\\\\.)*)\"");
      Matcher itemMatcher = itemPattern.matcher(inner);
      while (itemMatcher.find()) {
        items.add(itemMatcher.group(1).replace("\\\"", "\"").replace("\\\\", "\\").trim());
      }
      return items.toArray(new String[0]);
    }

    // Fallback: comma-separated string "key": "a, b, c"
    String csv = extractJsonString(body, key);
    if (csv.isEmpty()) return new String[0];
    String[] parts = csv.split(",");
    for (int i = 0; i < parts.length; i++) {
      parts[i] = parts[i].trim();
    }
    return parts;
  }

  private static String escapeJson(String value) {
    if (value == null) return "";
    return value
        .replace("\\", "\\\\")
        .replace("\"", "\\\"")
        .replace("\n", "\\n")
        .replace("\r", "\\r")
        .replace("\t", "\\t");
  }

  // ── Job model ──────────────────────────────────────────────────────────────

  private static class Job {
    final String id, title, department, location, type, experience, salaryRange;
    final String summary, description, status, postedDate;
    final String[] skills;

    Job(String id, String title, String department, String location, String type,
        String experience, String salaryRange, String[] skills, String summary,
        String description, String status, String postedDate) {
      this.id = id;
      this.title = title;
      this.department = department;
      this.location = location;
      this.type = type;
      this.experience = experience;
      this.salaryRange = salaryRange;
      this.skills = skills;
      this.summary = summary;
      this.description = description;
      this.status = status;
      this.postedDate = postedDate;
    }

    String toJson() {
      StringBuilder sb = new StringBuilder();
      sb.append("{");
      sb.append("\"id\":\"").append(escapeJson(id)).append("\",");
      sb.append("\"title\":\"").append(escapeJson(title)).append("\",");
      sb.append("\"department\":\"").append(escapeJson(department)).append("\",");
      sb.append("\"location\":\"").append(escapeJson(location)).append("\",");
      sb.append("\"type\":\"").append(escapeJson(type)).append("\",");
      sb.append("\"experience\":\"").append(escapeJson(experience)).append("\",");
      sb.append("\"salaryRange\":\"").append(escapeJson(salaryRange)).append("\",");
      sb.append("\"skills\":[");
      for (int i = 0; i < skills.length; i++) {
        if (i > 0) sb.append(",");
        sb.append("\"").append(escapeJson(skills[i])).append("\"");
      }
      sb.append("],");
      sb.append("\"summary\":\"").append(escapeJson(summary)).append("\",");
      sb.append("\"description\":\"").append(escapeJson(description)).append("\",");
      sb.append("\"status\":\"").append(escapeJson(status)).append("\",");
      sb.append("\"postedDate\":\"").append(escapeJson(postedDate)).append("\"");
      sb.append("}");
      return sb.toString();
    }
  }
}
