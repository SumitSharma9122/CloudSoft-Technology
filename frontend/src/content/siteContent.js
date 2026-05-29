export const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8081/api";

export const navItems = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Solutions", to: "/solutions" },
  { label: "Case Studies", to: "/case-studies" },
  { label: "Careers", to: "/careers" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Dashboard", to: "/dashboard", public: false },
];

export const heroHighlights = [
  "Next-gen AI & ML platforms that turn raw data into revenue-driving intelligence",
  "Cloud-native architectures built for 99.99% uptime and infinite scalability",
  "Award-winning web & mobile experiences that convert visitors into loyal customers",
];

export const capabilityPillars = [
  {
    icon: "🧠",
    title: "AI & Machine Learning",
    description:
      "From intelligent copilots to predictive analytics — we engineer AI systems that learn, adapt, and deliver measurable ROI from day one.",
  },
  {
    icon: "☁️",
    title: "Cloud Architecture",
    description:
      "Enterprise-grade cloud foundations with zero-trust security, auto-scaling infrastructure, and DevSecOps pipelines that ship with confidence.",
  },
  {
    icon: "🌐",
    title: "Web Experiences",
    description:
      "Stunning, conversion-optimized websites and portals that make your brand feel like a Fortune 500 — even if you're a startup.",
  },
  {
    icon: "📱",
    title: "App Development",
    description:
      "Native & cross-platform apps with buttery-smooth animations, offline-first architecture, and analytics baked into every interaction.",
  },
];

export const serviceCards = [
  {
    title: "AI Product Engineering",
    eyebrow: "From concept to production",
    icon: "🧠",
    description:
      "We transform ambitious AI ideas into production-ready products through rigorous discovery, data pipeline design, model fine-tuning, safety guardrails, and intelligent rollout strategies.",
    bullets: ["LLM Copilots & Assistants", "RAG & Retrieval Systems", "MLOps & Observability"],
    stats: { metric: "61%", label: "faster model deployment" },
  },
  {
    title: "Cloud & Platform Engineering",
    eyebrow: "Secure by design, fast by default",
    icon: "☁️",
    description:
      "From legacy migration to cloud-native greenfield — we architect operating platforms that slash costs by 40%, improve deployment velocity 10x, and harden security posture.",
    bullets: ["AWS & Azure Mastery", "CI/CD & SRE Excellence", "FinOps & Cost Optimization"],
    stats: { metric: "40%", label: "cost reduction" },
  },
  {
    title: "Enterprise Web Platforms",
    eyebrow: "Where brand meets performance",
    icon: "🌐",
    description:
      "Marketing powerhouses, customer portals, and SaaS platforms that marry world-class aesthetics with sub-second load times, accessibility compliance, and conversion science.",
    bullets: ["React & Next.js", "Headless CMS & APIs", "SEO & Growth Analytics"],
    stats: { metric: "34%", label: "conversion lift" },
  },
  {
    title: "Mobile & App Products",
    eyebrow: "Built for retention, designed for delight",
    icon: "📱",
    description:
      "Consumer and enterprise apps with frictionless onboarding, gesture-driven interfaces, real-time sync, and data-informed feature evolution.",
    bullets: ["Cross-Platform Builds", "Full Lifecycle Support", "Payments & Integrations"],
    stats: { metric: "4.8★", label: "average app rating" },
  },
];

export const solutionTracks = [
  {
    title: "Growth Engine Systems",
    icon: "🚀",
    text: "Demand-gen websites, funnel analytics, CRM automation, and content operations that turn your digital presence into a 24/7 revenue machine.",
    outcomes: ["3x lead generation", "42% faster sales cycle", "24/7 automated nurturing"],
  },
  {
    title: "Operational Intelligence",
    icon: "📊",
    text: "Real-time dashboards, workflow orchestration, predictive forecasting, and anomaly detection — giving leadership X-ray vision into every metric.",
    outcomes: ["Real-time decision data", "Predictive forecasting", "80% fewer manual reports"],
  },
  {
    title: "Digital Platform Engineering",
    icon: "⚙️",
    text: "Member portals, B2B marketplaces, partner ecosystems, and productivity suites built for scale, security, and seamless user experience.",
    outcomes: ["10x faster deployments", "99.99% uptime SLA", "Zero-trust security"],
  },
  {
    title: "Customer Product Innovation",
    icon: "💎",
    text: "Mobile and web applications engineered for rapid onboarding, deep engagement, and measurable retention — turning users into advocates.",
    outcomes: ["52% faster onboarding", "3x user engagement", "85% retention rate"],
  },
];

export const industries = [
  "Fintech & Banking",
  "Healthcare & MedTech",
  "SaaS & Cloud",
  "E-Commerce & Retail",
  "Manufacturing & IoT",
  "Logistics & Supply Chain",
  "EdTech & Learning",
  "Media & Entertainment",
];

export const caseStudies = [
  {
    client: "NovaBank",
    category: "AI-Powered Risk Intelligence",
    outcome: "61% reduction in manual underwriting time",
    detail:
      "We engineered a credit intelligence engine with document extraction, real-time risk scoring, audit trail automation, and analyst decision tooling — transforming weeks into hours.",
    metrics: [
      { value: "61%", label: "Time Saved" },
      { value: "3.2x", label: "Throughput" },
      { value: "99.1%", label: "Accuracy" },
    ],
    techUsed: ["Python", "PyTorch", "AWS", "React"],
    timeline: "14 weeks",
    color: "#00CEFF",
  },
  {
    client: "Velora Commerce",
    category: "Performance Commerce Platform",
    outcome: "34% conversion lift after replatforming",
    detail:
      "Complete storefront reimagination with AI-powered search, dynamic personalization, headless CMS, and cloud-native observability — turning browsers into buyers.",
    metrics: [
      { value: "34%", label: "Conversion Lift" },
      { value: "2.1s", label: "Load Time" },
      { value: "$4.2M", label: "Revenue Impact" },
    ],
    techUsed: ["Next.js", "Node.js", "AWS", "Algolia"],
    timeline: "12 weeks",
    color: "#FF6B9D",
  },
  {
    client: "PulseCare",
    category: "Patient Experience Platform",
    outcome: "4.8★ app rating with 52% faster onboarding",
    detail:
      "A patient companion app with end-to-end encryption, smart care reminders, telehealth integration, and intelligent service routing — healthcare, reimagined.",
    metrics: [
      { value: "4.8★", label: "App Rating" },
      { value: "52%", label: "Faster Onboarding" },
      { value: "120K", label: "Active Users" },
    ],
    techUsed: ["React Native", "Node.js", "Firebase", "HIPAA"],
    timeline: "16 weeks",
    color: "#6AF7E1",
  },
  {
    client: "Orion Freight",
    category: "Predictive Logistics Platform",
    outcome: "28% reduction in delivery delays",
    detail:
      "End-to-end supply chain visibility platform with route optimization, demand forecasting, and real-time fleet tracking — logistics intelligence, redefined.",
    metrics: [
      { value: "28%", label: "Fewer Delays" },
      { value: "3.5x", label: "ROI" },
      { value: "15K", label: "Daily Shipments" },
    ],
    techUsed: ["Python", "TensorFlow", "Azure", "React"],
    timeline: "18 weeks",
    color: "#C44CFF",
  },
  {
    client: "TechFlow SaaS",
    category: "Cloud Migration & Modernization",
    outcome: "40% infrastructure cost reduction",
    detail:
      "Legacy monolith to cloud-native microservices with zero downtime migration, auto-scaling, comprehensive observability, and disaster recovery.",
    metrics: [
      { value: "40%", label: "Cost Savings" },
      { value: "99.99%", label: "Uptime" },
      { value: "10x", label: "Deploy Speed" },
    ],
    techUsed: ["Kubernetes", "Terraform", "AWS", "Go"],
    timeline: "20 weeks",
    color: "#FFD93D",
  },
  {
    client: "EduVerse",
    category: "EdTech Learning Platform",
    outcome: "3x student engagement increase",
    detail:
      "Gamified learning platform with AI-powered content recommendations, progress tracking, live collaboration, and adaptive difficulty systems.",
    metrics: [
      { value: "3x", label: "Engagement" },
      { value: "89%", label: "Completion Rate" },
      { value: "50K", label: "Students" },
    ],
    techUsed: ["React", "Python", "PostgreSQL", "WebRTC"],
    timeline: "14 weeks",
    color: "#6C5CE7",
  },
];

export const executiveMetrics = [
  { label: "Enterprise programs delivered", value: "120+" },
  { label: "Cloud workloads orchestrated", value: "420+" },
  { label: "AI workflows in production", value: "85+" },
  { label: "Average client NPS boost", value: "+27" },
];

export const testimonials = [
  {
    quote:
      "CloudSoft didn't just build our platform — they fundamentally elevated how our brand is perceived. The design quality rivals companies 100x our size.",
    author: "Chief Digital Officer — Healthcare Group",
  },
  {
    quote:
      "Their team operates like co-founders, not contractors. The strategic depth, delivery velocity, and dashboard visibility exceeded every expectation.",
    author: "VP Engineering — Series B SaaS",
  },
  {
    quote:
      "We went from legacy chaos to a cloud-native platform in 14 weeks. The speed was impressive but the quality was extraordinary.",
    author: "CTO — Fintech Startup",
  },
];



export const departmentFilters = [
  "All",
  "Engineering",
  "Design",
  "Cloud & DevOps",
  "AI & ML",
  "Product",
];

export const culturePoints = [
  "High-ownership teams with direct client visibility",
  "Learning budgets for AI, cloud, and product craft",
  "Design and engineering collaboration from day one",
  "Flexible delivery with outcomes, not vanity process",
];

export const cultureHighlights = [
  {
    icon: "🚀",
    title: "Ownership Culture",
    description: "Every engineer has direct client visibility and owns outcomes end-to-end. No layers of bureaucracy between you and impact.",
  },
  {
    icon: "🧠",
    title: "Continuous Learning",
    description: "₹1L annual learning budget, weekly tech talks, conference sponsorships, and dedicated innovation sprints every quarter.",
  },
  {
    icon: "🌍",
    title: "Remote-First DNA",
    description: "Work from anywhere in India. Async-first communication, flexible hours, and results-driven culture — not seat-time tracking.",
  },
  {
    icon: "💎",
    title: "Premium Craft",
    description: "We don't ship MVPs — we ship polished, premium experiences. If you care about quality as much as speed, you belong here.",
  },
];

export const careerPerks = [
  { icon: "🏥", title: "Health & Wellness", description: "Comprehensive health insurance for you and your entire family, plus mental wellness support" },
  { icon: "📚", title: "Learning Budget", description: "₹1L annual budget for courses, certifications, books, and conference attendance" },
  { icon: "🏠", title: "Remote Flexibility", description: "Work from anywhere with flexible hours — we measure outcomes, not online time" },
  { icon: "💰", title: "Top-of-Market Pay", description: "Competitive compensation with annual market corrections and performance bonuses" },
  { icon: "🏖️", title: "Generous Time Off", description: "30 days paid leave plus public holidays, birthday off, and sabbatical program" },
  { icon: "📈", title: "Career Growth", description: "Clear progression framework with mentorship from senior leaders and architects" },
  { icon: "🎯", title: "Innovation Time", description: "Quarterly innovation sprints where you can build anything you dream up" },
  { icon: "🤝", title: "Team Events", description: "Annual offsites, hackathons, game nights, and celebration of every milestone" },
];

export const careerTestimonials = [
  {
    quote: "At CloudSoft I get to work across AI systems and full stack delivery, which means ideas move from prototype to production fast. That ownership keeps the work exciting every week.",
    name: "Sumit Sharma",
    role: "AI & ML Engineer / Full Stack Developer",
    department: "AI & ML",
    tenure: "2 years",
  },
  {
    quote: "Leading teams here means staying close to both people and delivery. We move quickly, support each other well, and keep quality high from planning through launch.",
    name: "Amit Kumar Soni",
    role: "Team Lead",
    department: "Engineering",
    tenure: "3 years",
  },
  {
    quote: "I've worked at Big 4 consultancies and top startups. CloudSoft combines the best of both — enterprise impact with startup speed.",
    name: "Rahul Krishnan",
    role: "Cloud Platform Architect",
    department: "Cloud & DevOps",
    tenure: "1.5 years",
  },
];

export const careerStats = [
  { value: "120+", label: "Engineers & Designers" },
  { value: "4.8★", label: "Glassdoor Rating" },
  { value: "92%", label: "Employee Retention" },
  { value: "26", label: "Active Programs" },
];

export const leadershipNotes = [
  {
    title: "Vision",
    icon: "🔭",
    text: "Build technology that feels premium, performs flawlessly, and creates undeniable business leverage — every single time.",
  },
  {
    title: "Operating Model",
    icon: "⚙️",
    text: "Senior-led pods spanning strategy, design, engineering, QA, and cloud ops — with crystal-clear ownership and zero handoff friction.",
  },
  {
    title: "Quality Standard",
    icon: "💎",
    text: "Every launch must nail visual polish, production resilience, measurable performance, and stakeholder confidence — no exceptions.",
  },
];

export const foundersData = [
  {
    name: "Divya Rani",
    role: "Founder",
    email: "divy.rani@cloudsofttechnology.in",
    image: "https://api.dicebear.com/9.x/notionists/svg?seed=Divya", // Avatar placeholder
    bio: "Driving the strategic vision and growth of CloudSoft Technology, ensuring premium engineering standards across all enterprise deliveries."
  },
  {
    name: "Hrishi Singh",
    role: "Co-founder",
    email: "Hrishi.singh@cloudsofttechnology.in",
    image: "https://api.dicebear.com/9.x/notionists/svg?seed=Hrishi", // Avatar placeholder
    bio: "Leading technology innovation, operational excellence, and architectural strategies for scaling enterprise platforms."
  }
];

export const contactDetails = [
  { label: "Email", value: "info@cloudsofttechnology.in", icon: "✉️" },
  { label: "Phone", value: "+91 9999799771", icon: "📞" },
  {
    label: "Office",
    value: "CloudSoft Technology, City Center, 2nd Floor, Near Bansilal Chok, Hazaribagh 825301, Jharkhand, India",
    icon: "🏢",
  },
  { label: "Focus", value: "Startup websites, apps, and digital products", icon: "🚀" },
];

export const dashboardPanels = [
  {
    title: "Revenue Pipeline",
    value: "$4.8M",
    delta: "+18% quarter-on-quarter",
  },
  {
    title: "Active Enterprise Programs",
    value: "26",
    delta: "11 AI, 8 cloud, 7 product programs",
  },
  {
    title: "Delivery Health",
    value: "96%",
    delta: "Milestones on track across active accounts",
  },
  {
    title: "Client Retention",
    value: "92%",
    delta: "Expanded engagements over the last 12 months",
  },
];

export const deliveryBoard = [
  {
    account: "NovaBank",
    stream: "AI operations",
    owner: "Applied Intelligence Pod",
    status: "On track",
  },
  {
    account: "PulseCare",
    stream: "Mobile patient platform",
    owner: "Product Studio",
    status: "Launch prep",
  },
  {
    account: "Velora Commerce",
    stream: "Cloud modernization",
    owner: "Platform Engineering",
    status: "Scaling",
  },
  {
    account: "Orion Freight",
    stream: "Forecasting engine",
    owner: "Data Systems",
    status: "Pilot",
  },
];

/* ═══════════════════════════════════════════════════════════════════
   NEW DATA — Premium Upgrade Additions
   ═══════════════════════════════════════════════════════════════════ */

export const companyTimeline = [
  { year: "2020", title: "Founded in Hazaribagh", description: "Started with 3 engineers in Jharkhand and a mission to make premium digital engineering accessible to ambitious businesses." },
  { year: "2021", title: "First Enterprise Client", description: "Delivered our first AI-powered risk engine for a leading fintech, cutting underwriting time by 61%." },
  { year: "2022", title: "Cloud Practice Launch", description: "Expanded into enterprise cloud architecture, migrating 12 legacy systems to cloud-native in the first year." },
  { year: "2023", title: "100+ Programs Delivered", description: "Crossed 100 enterprise deliveries spanning AI, cloud, web, and mobile across 4 continents." },
  { year: "2024", title: "Gulf Expansion", description: "Began serving enterprise clients in Gulf countries, delivering premium engineering to the Middle East." },
  { year: "2025", title: "Govt. Partnerships", description: "Trusted by the Jharkhand Government for critical digital infrastructure and state-level engineering solutions." },
];

export const companyValues = [
  {
    title: "Premium by Default",
    icon: "💎",
    description: "We don't ship MVPs. Every deliverable should look, feel, and perform at a level that makes the client say 'this is better than I imagined.'",
  },
  {
    title: "Own the Outcome",
    icon: "🎯",
    description: "We care about the business result, not just the code. Every team member is accountable for the impact their work creates.",
  },
  {
    title: "Engineering Excellence",
    icon: "⚡",
    description: "Clean architecture, comprehensive testing, CI/CD from day one, and zero technical debt left behind. We build it right the first time.",
  },
  {
    title: "Radical Transparency",
    icon: "🔍",
    description: "Real-time dashboards, weekly demos, honest status updates. Our clients never have to wonder where their project stands.",
  },
  {
    title: "Continuous Evolution",
    icon: "🧬",
    description: "We invest 20% of revenue in R&D, learning, and innovation. Our tech stack and capabilities evolve faster than the market.",
  },
  {
    title: "People First",
    icon: "❤️",
    description: "We build great products because we invest in great people. Autonomy, growth paths, and competitive comp are non-negotiable.",
  },
];

export const techStack = [
  { category: "AI & ML", items: [
    { name: "Python", icon: "🐍" }, { name: "PyTorch", icon: "🔥" }, { name: "TensorFlow", icon: "🧮" },
    { name: "LangChain", icon: "🔗" }, { name: "OpenAI", icon: "🤖" }, { name: "Hugging Face", icon: "🤗" },
  ]},
  { category: "Cloud", items: [
    { name: "AWS", icon: "☁️" }, { name: "Azure", icon: "🔷" }, { name: "GCP", icon: "🌩️" },
    { name: "Kubernetes", icon: "⎈" }, { name: "Terraform", icon: "🏗️" }, { name: "Docker", icon: "🐳" },
  ]},
  { category: "Frontend", items: [
    { name: "React", icon: "⚛️" }, { name: "Next.js", icon: "▲" }, { name: "TypeScript", icon: "📘" },
    { name: "Vite", icon: "⚡" }, { name: "Figma", icon: "🎨" }, { name: "Framer", icon: "🖼️" },
  ]},
  { category: "Backend", items: [
    { name: "Node.js", icon: "💚" }, { name: "Java", icon: "☕" }, { name: "Go", icon: "🔵" },
    { name: "PostgreSQL", icon: "🐘" }, { name: "Redis", icon: "🔴" }, { name: "GraphQL", icon: "◆" },
  ]},
];

export const processSteps = [
  {
    step: "01",
    title: "Discovery & Strategy",
    icon: "🔍",
    description: "We decode brand ambitions, customer pain points, and operational bottlenecks into a single, actionable transformation roadmap.",
    deliverables: ["Stakeholder interviews", "Competitive analysis", "Technical assessment", "Roadmap document"],
    duration: "1–2 weeks",
  },
  {
    step: "02",
    title: "Design & Architecture",
    icon: "✨",
    description: "Interaction design, design systems, solution architecture, and service blueprints — aligned, validated, and ready for engineering.",
    deliverables: ["Wireframes & prototypes", "Design system", "Architecture diagrams", "API contracts"],
    duration: "2–3 weeks",
  },
  {
    step: "03",
    title: "Build & Engineer",
    icon: "⚡",
    description: "Frontend, backend, automation, integrations, and CI/CD — built together so every release feels polished and production-confident.",
    deliverables: ["Working software", "CI/CD pipeline", "Test suites", "Documentation"],
    duration: "6–12 weeks",
  },
  {
    step: "04",
    title: "Launch & Optimize",
    icon: "🚀",
    description: "Analytics, A/B testing, performance optimization, and executive reporting keep the system evolving long after launch day.",
    deliverables: ["Production deployment", "Monitoring setup", "Performance audit", "Growth playbook"],
    duration: "1–2 weeks",
  },
];

export const comparisonFeatures = [
  { feature: "Design Quality", cloudsoft: "Premium, Fortune-500 grade", others: "Template-based, generic" },
  { feature: "Team Seniority", cloudsoft: "Senior-led pods (5+ yr avg)", others: "Junior-heavy teams" },
  { feature: "Delivery Visibility", cloudsoft: "Real-time dashboards", others: "Weekly email updates" },
  { feature: "Tech Stack", cloudsoft: "Modern, cloud-native", others: "Legacy-first approach" },
  { feature: "Post-Launch Support", cloudsoft: "Continuous optimization", others: "Handoff & forget" },
  { feature: "AI Capabilities", cloudsoft: "Production-grade ML/LLM", others: "Basic integrations" },
  { feature: "Time to Market", cloudsoft: "12–16 week average", others: "6–12 months" },
  { feature: "Quality Assurance", cloudsoft: "Automated + manual QA", others: "Manual only" },
];

export const serviceFaqs = [
  { q: "What industries do you specialize in?", a: "We've delivered across fintech, healthcare, e-commerce, SaaS, logistics, edtech, manufacturing, and media. Our engineering methodology adapts to any vertical while maintaining premium quality." },
  { q: "How do you price your engagements?", a: "We offer fixed-price projects for well-scoped work and time-and-materials for ongoing engagements. Every engagement starts with a discovery phase so pricing is based on real requirements, not guesswork." },
  { q: "What's your typical team structure?", a: "Each delivery pod includes a tech lead, 2-4 engineers, a designer, and a project coordinator. All pods are senior-led with 5+ years average experience." },
  { q: "Do you provide post-launch support?", a: "Yes. We offer managed support tiers from basic monitoring to full continuous optimization. Most clients retain us for ongoing development and scaling after launch." },
  { q: "How do you ensure code quality?", a: "Every project includes automated testing (unit, integration, e2e), code reviews, CI/CD from day one, and production-grade observability. We aim for 80%+ test coverage." },
  { q: "Can you work with our existing tech stack?", a: "Absolutely. While we recommend modern stacks for new projects, we regularly integrate with and extend existing systems. We'll assess your current architecture during discovery." },
];

export const contactFaqs = [
  { q: "How quickly do you respond to inquiries?", a: "We respond to all project inquiries within 24 hours on business days. Urgent requests are typically addressed within 4 hours." },
  { q: "What information should I include in my inquiry?", a: "Share your project goals, timeline, budget range, and any technical requirements. The more context you provide, the faster we can prepare a relevant proposal." },
  { q: "Do you offer free consultations?", a: "Yes! We offer a complimentary 30-minute strategy call to understand your needs and assess if we're the right fit." },
  { q: "What's your minimum project size?", a: "We typically engage on projects starting at $15K. For smaller needs, we can recommend trusted partners from our network." },
  { q: "Can I visit your office?", a: "Of course! Our Hazaribagh, Jharkhand office is open for client meetings. We can also arrange virtual office tours for remote clients." },
];

export const clientLogos = [
  "Govt. of Jharkhand", "Gulf Enterprises", "NovaBank", "PulseCare", 
  "Velora Commerce", "Orion Freight", "TechFlow", "DataVault", 
  "CloudPeak", "NexGen AI", "EduVerse", "MetaFinance",
];

export const aboutStats = [
  { value: "120+", label: "Enterprise Programs", icon: "📊" },
  { value: "420+", label: "Cloud Workloads", icon: "☁️" },
  { value: "85+", label: "AI Models in Production", icon: "🧠" },
  { value: "92%", label: "Client Retention", icon: "🤝" },
  { value: "4.8★", label: "Glassdoor Rating", icon: "⭐" },
  { value: "8+", label: "Industries Served", icon: "🏢" },
];

export const globalPresence = [
  { region: "India", role: "Headquarters", cities: "Hazaribagh, Jharkhand", icon: "🇮🇳" },
];

export const resultMetrics = [
  { value: "61%", label: "Avg. Process Time Saved", icon: "⚡" },
  { value: "34%", label: "Avg. Conversion Lift", icon: "📈" },
  { value: "4.8★", label: "Avg. App Rating", icon: "⭐" },
  { value: "$4.2M+", label: "Revenue Impact", icon: "💰" },
  { value: "6", label: "Industries Transformed", icon: "🏢" },
  { value: "99.9%", label: "Uptime Delivered", icon: "🛡️" },
];

export const responseGuarantees = [
  { value: "24hr", label: "Response Guarantee", icon: "⚡", description: "Every inquiry answered within 24 hours on business days" },
  { value: "30min", label: "Free Strategy Call", icon: "📞", description: "Complimentary consultation to assess your needs" },
  { value: "1 week", label: "Proposal Delivery", icon: "📋", description: "Detailed proposal with scope, timeline, and pricing" },
  { value: "100%", label: "Confidentiality", icon: "🔒", description: "NDA-ready from day one for all discussions" },
];

export const industryDetails = [
  { name: "Fintech", icon: "🏦", benefit: "PCI-compliant platforms, fraud detection, and digital banking solutions" },
  { name: "Healthcare", icon: "🏥", benefit: "HIPAA-ready apps, patient portals, and clinical workflow automation" },
  { name: "E-commerce", icon: "🛒", benefit: "High-conversion storefronts, inventory AI, and payment integrations" },
  { name: "SaaS", icon: "💻", benefit: "Scalable multi-tenant architectures with enterprise-grade security" },
  { name: "Logistics", icon: "🚛", benefit: "Route optimization, real-time tracking, and supply chain visibility" },
  { name: "Edtech", icon: "🎓", benefit: "Adaptive learning platforms, LMS integrations, and engagement analytics" },
  { name: "Manufacturing", icon: "🏭", benefit: "IoT dashboards, predictive maintenance, and quality control systems" },
  { name: "Media", icon: "📺", benefit: "Content platforms, streaming infrastructure, and audience analytics" },
];

export const certifications = [
  { name: "ISO 27001", category: "Security", icon: "🛡️", description: "Information Security Management System certified" },
  { name: "AWS Partner", category: "Cloud", icon: "☁️", description: "AWS Select Technology Partner — certified in cloud solutions" },
  { name: "Google Cloud", category: "Cloud", icon: "🌐", description: "Google Cloud Partner — expertise in GCP infrastructure & AI" },
  { name: "Microsoft Azure", category: "Cloud", icon: "💎", description: "Microsoft Partner — Azure cloud & enterprise solutions" },
  { name: "SOC 2 Type II", category: "Compliance", icon: "✅", description: "Service Organization Control — security, availability, confidentiality" },
  { name: "CMMI Level 3", category: "Process", icon: "📊", description: "Capability Maturity Model Integration — defined process maturity" },
];
