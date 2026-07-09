/* ═══════════════════════════════════════════════════════════════════
   ENTERPRISE CONTENT — Partners, Investors, Sustainability,
   Leadership, Platforms, Industries (deep-dive)
   ═══════════════════════════════════════════════════════════════════ */

// ── Mega-Menu structure ─────────────────────────────────────────────
export const megaMenu = [
  {
    label: "Services",
    to: "/services",
    children: [
      { label: "AI & Machine Learning", to: "/services", icon: "🧠" },
      { label: "Cloud Architecture", to: "/services", icon: "☁️" },
      { label: "Web Experiences", to: "/services", icon: "🌐" },
      { label: "App Development", to: "/services", icon: "📱" },
      { label: "See All Services →", to: "/services", accent: true },
    ],
  },
  {
    label: "Solutions",
    to: "/solutions",
    children: [
      { label: "Growth Engine Systems", to: "/solutions", icon: "🚀" },
      { label: "Operational Intelligence", to: "/solutions", icon: "📊" },
      { label: "Platform Engineering", to: "/solutions", icon: "⚙️" },
      { label: "Product Innovation", to: "/solutions", icon: "💎" },
      { label: "See All Solutions →", to: "/solutions", accent: true },
    ],
  },
  {
    label: "Industries",
    to: "/industries",
    children: [
      { label: "Banking & Fintech", to: "/industries", icon: "🏦" },
      { label: "Healthcare & MedTech", to: "/industries", icon: "🏥" },
      { label: "E-Commerce & Retail", to: "/industries", icon: "🛒" },
      { label: "SaaS & Cloud", to: "/industries", icon: "☁️" },
      { label: "See All Industries →", to: "/industries", accent: true },
    ],
  },
  {
    label: "Insights",
    to: "/insights",
    children: [
      { label: "Blog & Articles", to: "/insights", icon: "📝" },
      { label: "White Papers", to: "/insights", icon: "📄" },
      { label: "Research", to: "/insights", icon: "🔬" },
      { label: "Events & Webinars", to: "/insights", icon: "🎤" },
      { label: "See All Insights →", to: "/insights", accent: true },
    ],
  },
  {
    label: "About",
    to: "/about",
    children: [
      { label: "Company Overview", to: "/about", icon: "🏢" },
      { label: "Leadership", to: "/leadership", icon: "👔" },
      { label: "Partners & Alliances", to: "/partners", icon: "🤝" },
      { label: "Sustainability & ESG", to: "/sustainability", icon: "🌱" },
      { label: "Investor Relations", to: "/investor-relations", icon: "📈" },
      { label: "Newsroom", to: "/newsroom", icon: "📰" },
      { label: "Awards & Recognition", to: "/impact", icon: "🏆" },
    ],
  },
  {
    label: "Careers",
    to: "/careers",
    children: [
      { label: "Why CloudSoft", to: "/careers", icon: "🚀" },
      { label: "Open Positions", to: "/careers", icon: "💼" },
      { label: "Life at CloudSoft", to: "/careers", icon: "🎯" },
      { label: "Campus Program", to: "/careers", icon: "🎓" },
      { label: "Candidate Portal", to: "/candidate-portal", icon: "🔑" },
    ],
  },
];

export const socialLinks = [
  { platform: "LinkedIn", url: "https://linkedin.com/company/cloudsoft-technology", icon: "in" },
  { platform: "Twitter / X", url: "https://x.com/cloudsofttech", icon: "𝕏" },
  { platform: "GitHub", url: "https://github.com/cloudsoft-technology", icon: "⌨" },
  { platform: "YouTube", url: "https://youtube.com/@cloudsofttech", icon: "▶" },
];

// ── Partners & Alliances ────────────────────────────────────────────
export const partnerTiers = [
  {
    tier: "Strategic Partners",
    description: "Deep-integration alliances that power our enterprise delivery engine.",
    partners: [
      { name: "Amazon Web Services", badge: "Advanced Partner", icon: "☁️", description: "Cloud infrastructure, AI/ML services, and enterprise migration expertise with certified AWS architects." },
      { name: "Microsoft Azure", badge: "Gold Partner", icon: "🔷", description: "Enterprise cloud, Azure AI, Microsoft 365, and Dynamics 365 implementation across industries." },
      { name: "Google Cloud", badge: "Partner", icon: "🌩️", description: "GCP infrastructure, BigQuery analytics, Vertex AI, and Kubernetes orchestration capabilities." },
    ],
  },
  {
    tier: "Technology Partners",
    description: "Best-in-class tools and platforms integrated into our delivery stack.",
    partners: [
      { name: "MongoDB", badge: "Certified", icon: "🍃", description: "Document database expertise for scalable, flexible data architectures." },
      { name: "Salesforce", badge: "Consulting Partner", icon: "☁️", description: "CRM implementation, Sales Cloud, Service Cloud, and custom Lightning development." },
      { name: "ServiceNow", badge: "Build Partner", icon: "⚙️", description: "IT service management, workflow automation, and enterprise service delivery." },
      { name: "Snowflake", badge: "Select Partner", icon: "❄️", description: "Cloud data warehousing, data lakes, and advanced analytics pipelines." },
      { name: "Databricks", badge: "Partner", icon: "🔥", description: "Unified analytics, lakehouse architecture, and MLOps platform expertise." },
      { name: "OpenAI", badge: "API Partner", icon: "🤖", description: "GPT integration, custom fine-tuning, and enterprise AI copilot development." },
    ],
  },
  {
    tier: "Solution Partners",
    description: "Specialized ecosystem partners extending our reach and capabilities.",
    partners: [
      { name: "Stripe", badge: "Verified", icon: "💳", description: "Payment processing, subscription billing, and financial infrastructure." },
      { name: "Twilio", badge: "Partner", icon: "📱", description: "Communication APIs, SMS, voice, video, and customer engagement." },
      { name: "Vercel", badge: "Agency Partner", icon: "▲", description: "Frontend cloud platform for Next.js deployments and edge computing." },
    ],
  },
];

export const partnerBenefits = [
  { title: "Joint Go-to-Market", icon: "🚀", text: "Co-developed solutions, joint case studies, and aligned sales motions." },
  { title: "Certified Engineers", icon: "🎓", text: "Our teams hold 200+ active certifications across all partner platforms." },
  { title: "Shared Innovation", icon: "💡", text: "Early access to partner betas, co-innovation labs, and R&D collaboration." },
  { title: "Enterprise Support", icon: "🛡️", text: "Priority escalation paths, dedicated partner managers, and SLA-backed support." },
];

// ── Investor Relations ──────────────────────────────────────────────
export const financialHighlights = [
  { metric: "₹42Cr", label: "Annual Revenue (FY26)", delta: "+38% YoY", icon: "💰" },
  { metric: "₹8.4Cr", label: "EBITDA", delta: "+42% YoY", icon: "📊" },
  { metric: "120+", label: "Team Size", delta: "+35% YoY", icon: "👥" },
  { metric: "92%", label: "Client Retention", delta: "Stable", icon: "🤝" },
  { metric: "26", label: "Active Programs", delta: "+8 new", icon: "📋" },
  { metric: "8+", label: "Industries Served", delta: "+2 new", icon: "🏢" },
];

export const quarterlyResults = [
  { quarter: "Q1 FY26", revenue: "₹9.8Cr", growth: "+34%", programs: 22, highlight: "Gulf expansion begins" },
  { quarter: "Q2 FY26", revenue: "₹10.2Cr", growth: "+36%", programs: 24, highlight: "Government partnership signed" },
  { quarter: "Q3 FY26", revenue: "₹10.8Cr", growth: "+39%", programs: 25, highlight: "AI practice doubles in size" },
  { quarter: "Q4 FY26", revenue: "₹11.2Cr", growth: "+42%", programs: 26, highlight: "3 new enterprise accounts" },
];

export const governanceBoard = [
  { name: "Divya Rani", role: "Founder & CEO", area: "Strategic Vision & Growth", image: "https://api.dicebear.com/9.x/notionists/svg?seed=Divya" },
  { name: "Hrishi Singh", role: "Co-founder & CTO", area: "Technology & Innovation", image: "https://api.dicebear.com/9.x/notionists/svg?seed=Hrishi" },
  { name: "Rajesh Mehta", role: "Independent Director", area: "Corporate Governance", image: "https://api.dicebear.com/9.x/notionists/svg?seed=Rajesh" },
  { name: "Dr. Ananya Iyer", role: "Advisory Board", area: "AI & Research Strategy", image: "https://api.dicebear.com/9.x/notionists/svg?seed=Ananya" },
];

export const annualReports = [
  { year: "FY 2025-26", title: "Annual Report — Building India's Premium Engineering Brand", status: "Latest" },
  { year: "FY 2024-25", title: "Annual Report — Expanding Horizons", status: "" },
  { year: "FY 2023-24", title: "Annual Report — Foundation Year", status: "" },
];

// ── Sustainability / ESG ────────────────────────────────────────────
export const esgMetrics = [
  { value: "40%", label: "Carbon Reduction vs Baseline", icon: "🌍", category: "Environmental" },
  { value: "100%", label: "Green Cloud Hosting", icon: "☁️", category: "Environmental" },
  { value: "38%", label: "Women in Technology Roles", icon: "👩‍💻", category: "Social" },
  { value: "500+", label: "Students Mentored Annually", icon: "🎓", category: "Social" },
  { value: "100%", label: "Board Independence Compliance", icon: "⚖️", category: "Governance" },
  { value: "Zero", label: "Data Breach Incidents", icon: "🔒", category: "Governance" },
];

export const sustainabilityPillars = [
  {
    title: "Environmental Stewardship",
    icon: "🌱",
    description: "Our commitment to net-zero operations by 2030.",
    initiatives: [
      "100% renewable-powered cloud infrastructure across AWS and Azure regions",
      "Carbon-neutral office operations since 2024",
      "Green software engineering practices reducing compute waste by 35%",
      "Paperless operations across all delivery and HR processes",
    ],
  },
  {
    title: "Social Impact",
    icon: "❤️",
    description: "Building capabilities and opportunity in Jharkhand and beyond.",
    initiatives: [
      "CloudSoft Academy — free coding bootcamps for 500+ students annually in Hazaribagh",
      "Diversity hiring program — 38% women in technology roles, target 45% by 2028",
      "₹25L annual scholarship fund for underrepresented engineering students",
      "Mental health and wellness program with 24/7 counseling access",
    ],
  },
  {
    title: "Governance Excellence",
    icon: "⚖️",
    description: "Enterprise-grade compliance and ethical business practices.",
    initiatives: [
      "ISO 27001 certified information security management",
      "SOC 2 Type II compliant data handling processes",
      "Zero-tolerance anti-corruption and anti-bribery policy",
      "Quarterly board reviews with independent director oversight",
    ],
  },
];

export const sdgAlignment = [
  { sdg: "SDG 4", title: "Quality Education", contribution: "CloudSoft Academy trains 500+ students annually in Jharkhand" },
  { sdg: "SDG 5", title: "Gender Equality", contribution: "38% women in tech roles with active mentorship programs" },
  { sdg: "SDG 8", title: "Decent Work", contribution: "Top-of-market compensation, learning budgets, and flexible work" },
  { sdg: "SDG 9", title: "Industry & Innovation", contribution: "20% revenue invested in R&D and emerging tech capabilities" },
  { sdg: "SDG 13", title: "Climate Action", contribution: "Net-zero target by 2030, 100% green cloud operations" },
];

// ── Executive Leadership ────────────────────────────────────────────
export const executiveTeam = [
  {
    name: "Divya Rani",
    title: "Founder & Chief Executive Officer",
    image: "https://api.dicebear.com/9.x/notionists/svg?seed=Divya",
    bio: "Divya founded CloudSoft Technology with a vision to make premium digital engineering accessible to ambitious businesses. Under her leadership, CloudSoft has grown from 3 engineers to 120+ professionals serving clients across India and the Gulf region.",
    expertise: ["Strategic Vision", "Business Growth", "Enterprise Partnerships"],
    linkedin: "#",
  },
  {
    name: "Hrishi Singh",
    title: "Co-founder & Chief Technology Officer",
    image: "https://api.dicebear.com/9.x/notionists/svg?seed=Hrishi",
    bio: "Hrishi leads CloudSoft's technology innovation, establishing the engineering excellence standards that differentiate our delivery. He architects the technical strategy across AI, Cloud, and Platform Engineering practices.",
    expertise: ["Cloud Architecture", "AI/ML Strategy", "Engineering Excellence"],
    linkedin: "#",
  },
  {
    name: "Sumit Sharma",
    title: "Head of AI & Machine Learning",
    image: "https://api.dicebear.com/9.x/notionists/svg?seed=Sumit",
    bio: "Sumit leads the AI & ML practice, building applied AI systems that move from prototype to production quickly. He drives generative AI adoption, automation systems, and full-stack product delivery for enterprise clients.",
    expertise: ["Generative AI", "MLOps", "Full-Stack Product Delivery"],
    linkedin: "#",
  },
  {
    name: "Amit Kumar Soni",
    title: "VP of Engineering & Delivery",
    image: "https://api.dicebear.com/9.x/notionists/svg?seed=Amit",
    bio: "Amit leads delivery across engineering squads, aligning project priorities and keeping execution quality high from kickoff through release. His team maintains a 96% on-time delivery rate across all active programs.",
    expertise: ["Delivery Excellence", "Team Leadership", "Client Success"],
    linkedin: "#",
  },
  {
    name: "Priya Verma",
    title: "VP of Design & Experience",
    image: "https://api.dicebear.com/9.x/notionists/svg?seed=Priya",
    bio: "Priya shapes the visual and interaction standards that make CloudSoft products feel polished, efficient, and credible. She brings 10+ years of design leadership across Fortune 500 and high-growth startup engagements.",
    expertise: ["Design Systems", "UX Strategy", "Brand Experience"],
    linkedin: "#",
  },
  {
    name: "Vikram Nair",
    title: "VP of Cloud & Platform Engineering",
    image: "https://api.dicebear.com/9.x/notionists/svg?seed=Vikram",
    bio: "Vikram leads cloud migration, infrastructure automation, and platform reliability engineering. He has orchestrated 420+ cloud workloads and maintains 99.99% uptime across managed client platforms.",
    expertise: ["Cloud Migration", "DevSecOps", "Platform Reliability"],
    linkedin: "#",
  },
];

export const advisoryBoard = [
  { name: "Dr. Ananya Iyer", title: "AI Research Advisor", affiliation: "Former Research Lead, IIT Delhi", image: "https://api.dicebear.com/9.x/notionists/svg?seed=Ananya" },
  { name: "Rajesh Mehta", title: "Business Strategy Advisor", affiliation: "Former Partner, McKinsey & Co.", image: "https://api.dicebear.com/9.x/notionists/svg?seed=Rajesh" },
  { name: "Kavita Bhatt", title: "Cloud Infrastructure Advisor", affiliation: "Former VP Engineering, AWS India", image: "https://api.dicebear.com/9.x/notionists/svg?seed=Kavita" },
];

// ── Proprietary Platforms ───────────────────────────────────────────
export const platforms = [
  {
    name: "CloudSoft AI Studio",
    tagline: "Enterprise AI, Production-Ready",
    icon: "🧠",
    color: "#C44CFF",
    description: "An end-to-end AI development and deployment platform that accelerates enterprise AI adoption from proof-of-concept to production in weeks, not months.",
    features: [
      { title: "Model Playground", text: "Experiment with 20+ foundation models including GPT-4, Claude, Gemini, and open-source alternatives in a unified interface." },
      { title: "RAG Builder", text: "Drag-and-drop retrieval-augmented generation pipeline builder with automatic chunking, embedding, and vector store management." },
      { title: "Safety Guardrails", text: "Built-in content filtering, PII detection, hallucination monitoring, and compliance audit trails." },
      { title: "One-Click Deploy", text: "Deploy AI models to production with auto-scaling, A/B testing, and real-time performance monitoring." },
    ],
    stats: [
      { value: "85+", label: "AI Models Deployed" },
      { value: "10x", label: "Faster Time-to-Production" },
      { value: "99.9%", label: "Model Uptime" },
    ],
  },
  {
    name: "CloudSoft DeliveryOS",
    tagline: "Project Intelligence, Automated",
    icon: "📊",
    color: "#00CEFF",
    description: "A real-time delivery management platform that gives program leaders, executives, and clients complete visibility into every active engagement.",
    features: [
      { title: "Live Dashboards", text: "Real-time health scores, milestone tracking, and risk indicators across all active programs." },
      { title: "Resource Intelligence", text: "AI-powered team allocation, skill matching, and capacity forecasting across delivery pods." },
      { title: "Client Portal", text: "Branded, white-label portals for clients with live demos, sprint reviews, and artifact access." },
      { title: "Automated Reporting", text: "Auto-generated weekly status reports, executive summaries, and SLA compliance dashboards." },
    ],
    stats: [
      { value: "96%", label: "Delivery Health Score" },
      { value: "80%", label: "Fewer Manual Reports" },
      { value: "26", label: "Programs Managed" },
    ],
  },
  {
    name: "CloudSoft Analytics Hub",
    tagline: "Business Intelligence, Simplified",
    icon: "📈",
    color: "#6AF7E1",
    description: "A modular analytics platform that transforms raw business data into executive-ready insights with pre-built connectors, AI-driven anomaly detection, and beautiful visualization.",
    features: [
      { title: "50+ Data Connectors", text: "Pre-built integrations with CRM, ERP, marketing, finance, and operational data sources." },
      { title: "AI Anomaly Detection", text: "Machine learning models that automatically surface unusual patterns, trends, and business risks." },
      { title: "Executive Dashboards", text: "Gorgeous, customizable dashboards designed for C-suite consumption with drill-down capabilities." },
      { title: "Embedded Analytics", text: "White-label analytics widgets embeddable in any client application or portal." },
    ],
    stats: [
      { value: "50+", label: "Data Connectors" },
      { value: "3x", label: "Faster Decision-Making" },
      { value: "24/7", label: "Real-Time Monitoring" },
    ],
  },
];

// ── Industry Deep-Dives ─────────────────────────────────────────────
export const industryDeepDives = [
  {
    id: "banking",
    name: "Banking & Fintech",
    icon: "🏦",
    color: "#00CEFF",
    heroText: "Intelligent risk, compliance automation, and customer trust platforms for the financial sector.",
    challenges: [
      "Regulatory compliance complexity (RBI, PCI-DSS, SOX)",
      "Legacy core banking modernization pressure",
      "Rising customer expectations for digital-first experiences",
      "Fraud detection and real-time risk assessment needs",
    ],
    approach: "We combine deep fintech domain expertise with AI-powered risk engines, cloud-native architecture, and compliance-by-design principles to modernize banking platforms without disrupting operations.",
    capabilities: ["Credit Intelligence Engines", "Digital Banking Platforms", "Fraud Detection Systems", "Regulatory Compliance Automation", "Payment Gateway Integration"],
    caseStudy: { client: "NovaBank", result: "61% reduction in manual underwriting time" },
    techStack: ["Python", "PyTorch", "AWS", "React", "PostgreSQL"],
  },
  {
    id: "healthcare",
    name: "Healthcare & MedTech",
    icon: "🏥",
    color: "#6AF7E1",
    heroText: "Patient-first platforms, clinical workflow automation, and HIPAA-ready digital health solutions.",
    challenges: [
      "HIPAA and regulatory compliance requirements",
      "Fragmented patient data across multiple systems",
      "Provider burnout from administrative overhead",
      "Telehealth scalability and security demands",
    ],
    approach: "We build end-to-end patient experience platforms with military-grade encryption, smart care workflows, and AI-driven clinical decision support — all HIPAA-compliant from day one.",
    capabilities: ["Patient Companion Apps", "Telehealth Platforms", "Clinical Workflow Automation", "Medical Device Integration", "Health Data Analytics"],
    caseStudy: { client: "PulseCare", result: "4.8★ app rating with 52% faster onboarding" },
    techStack: ["React Native", "Node.js", "Firebase", "HIPAA", "HL7"],
  },
  {
    id: "ecommerce",
    name: "E-Commerce & Retail",
    icon: "🛒",
    color: "#FF6B9D",
    heroText: "High-conversion storefronts, AI-powered personalization, and omnichannel commerce platforms.",
    challenges: [
      "Conversion rate optimization at scale",
      "Omnichannel inventory and order management",
      "Personalization without performance compromise",
      "Cart abandonment and customer retention",
    ],
    approach: "We engineer commerce platforms that marry world-class aesthetics with sub-second load times, AI-powered search, dynamic personalization, and real-time analytics.",
    capabilities: ["Headless Commerce Platforms", "AI-Powered Search & Recommendations", "Inventory Management Systems", "Loyalty & Retention Engines", "Payment & Checkout Optimization"],
    caseStudy: { client: "Velora Commerce", result: "34% conversion lift after replatforming" },
    techStack: ["Next.js", "Node.js", "AWS", "Algolia", "Stripe"],
  },
  {
    id: "saas",
    name: "SaaS & Cloud",
    icon: "💻",
    color: "#6C5CE7",
    heroText: "Scale-ready multi-tenant architectures, growth systems, and cloud-native SaaS platforms.",
    challenges: [
      "Multi-tenant architecture at global scale",
      "Usage-based billing and subscription complexity",
      "Feature velocity vs. platform stability balance",
      "Enterprise security and compliance requirements",
    ],
    approach: "We architect SaaS platforms from the ground up with multi-tenancy, auto-scaling, usage metering, and enterprise SSO baked in — not bolted on.",
    capabilities: ["Multi-Tenant Architecture", "Usage-Based Billing", "Enterprise SSO Integration", "API Platform Development", "SaaS Growth Analytics"],
    caseStudy: { client: "TechFlow SaaS", result: "40% infrastructure cost reduction" },
    techStack: ["Kubernetes", "Terraform", "AWS", "Go", "PostgreSQL"],
  },
  {
    id: "manufacturing",
    name: "Manufacturing & IoT",
    icon: "🏭",
    color: "#FFD93D",
    heroText: "Smart factory dashboards, predictive maintenance, and industrial IoT solutions.",
    challenges: [
      "Legacy OT/IT system integration",
      "Real-time production monitoring at scale",
      "Predictive maintenance to reduce downtime",
      "Supply chain visibility and optimization",
    ],
    approach: "We connect factory floor to C-suite with real-time IoT data pipelines, predictive analytics, and intuitive dashboards that transform operational data into actionable intelligence.",
    capabilities: ["IoT Data Pipelines", "Predictive Maintenance Systems", "Digital Twin Platforms", "Quality Control Automation", "Supply Chain Analytics"],
    caseStudy: { client: "MetalWorks", result: "28% reduction in unplanned downtime" },
    techStack: ["Python", "Azure IoT", "TensorFlow", "React", "TimescaleDB"],
  },
  {
    id: "logistics",
    name: "Logistics & Supply Chain",
    icon: "🚛",
    color: "#C44CFF",
    heroText: "Real-time fleet visibility, route optimization, and predictive supply chain intelligence.",
    challenges: [
      "Last-mile delivery cost optimization",
      "Real-time fleet tracking and management",
      "Demand forecasting accuracy",
      "Cross-border logistics compliance",
    ],
    approach: "We build end-to-end supply chain visibility platforms with AI-driven route optimization, demand forecasting, and real-time fleet tracking.",
    capabilities: ["Route Optimization Engines", "Fleet Management Platforms", "Demand Forecasting", "Warehouse Management Systems", "Cross-Border Compliance"],
    caseStudy: { client: "Orion Freight", result: "28% reduction in delivery delays" },
    techStack: ["Python", "TensorFlow", "Azure", "React", "MongoDB"],
  },
  {
    id: "edtech",
    name: "EdTech & Learning",
    icon: "🎓",
    color: "#6C5CE7",
    heroText: "Gamified learning platforms, adaptive AI tutors, and scalable education technology.",
    challenges: [
      "Student engagement and completion rates",
      "Adaptive learning at scale",
      "Content management and delivery",
      "Assessment and certification systems",
    ],
    approach: "We build learning platforms with gamification, AI-powered content recommendations, progress tracking, and adaptive difficulty systems that keep students engaged.",
    capabilities: ["Adaptive Learning Platforms", "AI Tutoring Systems", "LMS Development", "Gamification Engines", "Assessment & Certification"],
    caseStudy: { client: "EduVerse", result: "3x student engagement increase" },
    techStack: ["React", "Python", "PostgreSQL", "WebRTC", "Redis"],
  },
  {
    id: "media",
    name: "Media & Entertainment",
    icon: "🎬",
    color: "#FF6B9D",
    heroText: "Content platforms, streaming infrastructure, and AI-powered audience intelligence.",
    challenges: [
      "Content discovery and recommendation at scale",
      "Streaming infrastructure reliability",
      "Audience analytics and monetization",
      "Multi-platform content distribution",
    ],
    approach: "We engineer content platforms with intelligent curation, low-latency streaming, audience analytics, and multi-platform distribution.",
    capabilities: ["Content Management Platforms", "Streaming Infrastructure", "Recommendation Engines", "Audience Analytics", "Ad Tech Integration"],
    caseStudy: { client: "StreamVault", result: "2.5x increase in content engagement" },
    techStack: ["Next.js", "Node.js", "AWS CloudFront", "Redis", "Elasticsearch"],
  },
];
