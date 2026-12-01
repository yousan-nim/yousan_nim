export const site = {
  name: "Yousan",
  companyName: "Yousan Software Studio",
  url: "https://yousan-nim.com",
  email: "pongchanok.nt@gmail.com",
  description:
    "A founder-led software development company in Thailand building web applications, mobile products, AI systems, and cloud platforms.",
  location: "Samut Prakan, Thailand",
  serviceArea: "Thailand and worldwide",
  founder: "Pongchanok Nuamteam",
  linkedin: "https://www.linkedin.com/in/yousan-nim/",
  github: "https://github.com/yousan-nim",
} as const;

export const navigation = [
  ["Services", "/services"],
  ["Work", "/work"],
  ["Process", "/process"],
  ["About", "/about"],
] as const;

export const services = [
  {
    index: "01",
    slug: "product-discovery",
    title: "Product discovery",
    seoTitle: "Product Discovery & MVP Planning",
    copy: "Turn an early idea or operational problem into a focused scope, technical plan, and delivery roadmap.",
    intro: "A short, decision-focused engagement for teams that need clarity before committing to a full software build.",
    tags: ["Discovery", "MVP scope", "System design"],
    fit: ["A new digital product needs a realistic first release.", "An existing workflow needs to be mapped before automation.", "Technical choices, delivery risks, or ownership are unclear."],
    deliverables: ["Problem framing and user workflow map", "Prioritized MVP scope and acceptance criteria", "Solution architecture and integration plan", "Delivery roadmap, risks, and cost proposal"],
    outcomes: ["A buildable scope", "Fewer expensive assumptions", "A shared delivery plan"],
    relatedProjectSlugs: ["discovery-influencer-platform"],
  },
  {
    index: "02",
    slug: "web-application-development",
    title: "Web application development",
    seoTitle: "Web Application Development",
    copy: "Accessible, high-performance web platforms built around real customer, data, and team workflows.",
    intro: "End-to-end design and engineering for customer products, operational platforms, dashboards, CMSs, and internal tools.",
    tags: ["Web apps", "APIs", "Internal tools"],
    fit: ["A manual business process needs a reliable web platform.", "A legacy application needs a maintainable rebuild.", "A product needs secure APIs, permissions, and data workflows."],
    deliverables: ["Responsive product interface and reusable design system", "Backend APIs, database design, and access control", "Automated checks, deployment pipeline, and environments", "Source code, technical documentation, and handover"],
    outcomes: ["Maintainable product foundation", "Faster operations", "Production-ready delivery"],
    relatedProjectSlugs: ["smart-building-iot-platform", "discovery-influencer-platform"],
  },
  {
    index: "03",
    slug: "mobile-iot-development",
    title: "Mobile & connected products",
    seoTitle: "Mobile App & IoT Development",
    copy: "Cross-platform mobile applications and connected experiences that work with devices, sensors, and live data.",
    intro: "Mobile product engineering for teams that need dependable device integration, field workflows, or app-store delivery.",
    tags: ["React Native", "BLE / IoT", "App stores"],
    fit: ["A mobile product must connect to Bluetooth or IoT devices.", "An existing app needs modernization and store release support.", "Web, mobile, and backend data need to operate as one system."],
    deliverables: ["Cross-platform mobile application", "BLE, device, or third-party service integration", "Backend synchronization and secure user access", "Release preparation for Google Play and the App Store"],
    outcomes: ["One maintainable codebase", "Reliable device workflows", "Release-ready applications"],
    relatedProjectSlugs: ["connected-healthcare-app", "smart-building-iot-platform"],
  },
  {
    index: "04",
    slug: "ai-development",
    title: "AI & data systems",
    seoTitle: "AI, LLM & RAG Development",
    copy: "Useful AI assistants, RAG systems, and computer-vision workflows grounded in your data and operating context.",
    intro: "Applied AI engineering for organizations that need more than a demo: trusted data flows, citations, guardrails, and a production interface.",
    tags: ["LLM & RAG", "Computer vision", "Data pipelines"],
    fit: ["Teams need an assistant that answers from approved documents.", "A workflow can benefit from language, vision, or speech models.", "An AI prototype needs to become a dependable product experience."],
    deliverables: ["AI use-case and data-readiness assessment", "Retrieval, ingestion, prompting, and evaluation pipeline", "Application interface, APIs, and model integrations", "Observability, safeguards, and deployment documentation"],
    outcomes: ["AI tied to a real workflow", "Traceable source data", "A measurable production path"],
    relatedProjectSlugs: ["fht-ai-human"],
  },
  {
    index: "05",
    slug: "cloud-devops-support",
    title: "Cloud delivery & support",
    seoTitle: "Cloud, DevOps & Software Support",
    copy: "Production infrastructure, delivery automation, monitoring, and ongoing engineering support built to reduce operational risk.",
    intro: "A practical delivery layer for teams that need repeatable releases, healthier production systems, or continued product improvement.",
    tags: ["Cloud", "CI/CD", "Maintenance"],
    fit: ["Releases are manual, fragile, or difficult to reproduce.", "A production system needs performance or reliability work.", "A product needs an accountable engineering partner after launch."],
    deliverables: ["Cloud and environment review", "Containerization and CI/CD automation", "Logging, monitoring, backup, and recovery plan", "Documented maintenance and improvement backlog"],
    outcomes: ["Repeatable releases", "Visible production health", "Lower handover risk"],
    relatedProjectSlugs: ["smart-building-iot-platform", "fht-ai-human"],
  },
] as const;

export const projects = [
  {
    index: "01", slug: "smart-building-iot-platform", title: "Smart Building IoT Platform", category: "Web platform / IoT",
    copy: "A production monitoring platform connecting building systems, live device data, and operational workflows for three B2B clients.",
    outcome: "Worst-case API latency reduced from ~8s to ~2s",
    context: "Legacy platform modernization for commercial building operations",
    role: "Senior full-stack engineering across frontend, backend, data, security, and real-time delivery",
    challenge: "The legacy platform had slow endpoints, duplicated requests, and a growing set of live data sources including meters, sensors, CCTV, license-plate recognition, and face recognition.",
    approach: ["Rebuilt core frontend and backend workflows around maintainable TypeScript services.", "Introduced request deduplication and caching to reduce avoidable API traffic.", "Streamed live operational updates through Server-Sent Events and strengthened access control."],
    result: "The rebuilt platform served three B2B clients, cut worst-case API latency by roughly 75%, and reduced API calls by approximately 33%.",
    metrics: [["3", "B2B clients"], ["~75%", "lower worst-case latency"], ["~33%", "fewer API calls"]],
    stack: ["React", "TypeScript", "Node.js / Koa", "PostgreSQL", "SSE", "JWT"], visual: "building",
  },
  {
    index: "02", slug: "connected-healthcare-app", title: "Connected Healthcare App", category: "Mobile / Healthcare",
    copy: "A cross-platform healthcare application that unifies readings from multiple Bluetooth health-device vendors.",
    outcome: "Released on Google Play and the App Store", context: "Modernization and device integration for a production healthcare product",
    role: "Senior full-stack and mobile engineering with direct device validation",
    challenge: "The product needed a modern mobile foundation and dependable integrations across blood-pressure, glucose, body-fat, and other BLE health devices from multiple vendors.",
    approach: ["Modernized the React Native application and its connected product workflows.", "Integrated and validated multi-vendor BLE device communication.", "Prepared the application for production distribution across both major mobile stores."],
    result: "The application shipped to Google Play and the App Store with connected health-device workflows ready for real users.",
    metrics: [["2", "mobile platforms"], ["Multi-vendor", "BLE integration"], ["Production", "store release"]],
    stack: ["React Native", "TypeScript", "BLE", "Node.js", "PostgreSQL"], visual: "health",
  },
  {
    index: "03", slug: "fht-ai-human", title: "FHT AI Human", category: "AI / Live experience",
    copy: "A full-stack AI assistant combining OpenAI language models with a custom RAG pipeline for a live industry event.",
    outcome: "Presented live on an 86-inch holographic display", context: "Interactive AI guide for Food & Hospitality Thailand 2025",
    role: "Full-stack AI engineering from retrieval pipeline through deployed experience",
    challenge: "The event experience needed to answer domain questions from curated information while feeling immediate and engaging on a large-format holographic display.",
    approach: ["Built a custom document retrieval and response pipeline around OpenAI language models.", "Connected the AI layer to a production web experience designed for live interaction.", "Prepared and deployed the system for the constraints of an in-person event environment."],
    result: "The assistant was delivered as a live experience on an 86-inch Holovue holographic display at FHT 2025.",
    metrics: [["86-inch", "holographic display"], ["RAG", "grounded retrieval"], ["Live", "event deployment"]],
    stack: ["Next.js", "OpenAI", "RAG", "MongoDB", "AWS"], visual: "ai",
  },
  {
    index: "04", slug: "discovery-influencer-platform", title: "Discovery Influencer Platform", category: "Platform / Data",
    copy: "A campaign platform for teams managing KOL and KOC discovery, matching, reporting, and administrative review.",
    outcome: "Led a three-engineer team from discovery to deployment", context: "New product delivery for influencer discovery and campaign operations",
    role: "Technical lead and senior full-stack engineer",
    challenge: "Campaign teams needed one system for creator discovery, matching, reporting, and role-based administration rather than fragmented operational tools.",
    approach: ["Led product and technical discovery with a three-person engineering team.", "Designed backend services for discovery, campaign matching, reporting, and admin queues.", "Carried the product through implementation, deployment, and team handover."],
    result: "A unified platform was delivered end to end with clear ownership across product discovery, architecture, engineering, and deployment.",
    metrics: [["3", "engineers led"], ["End-to-end", "delivery ownership"], ["Role-based", "admin workflow"]],
    stack: ["Next.js", "Elysia / Bun", "PostgreSQL", "Prisma", "Docker", "GCP"], visual: "network",
  },
] as const;

export const process = [
  ["01", "Discover", "Align on the customer, business goal, constraints, and smallest valuable release."],
  ["02", "Shape", "Map the experience, architecture, scope, risks, and acceptance criteria before building."],
  ["03", "Build", "Deliver working slices, review progress often, and keep technical quality visible."],
  ["04", "Launch", "Test, deploy, document, and transfer access with a clear production checklist."],
  ["05", "Evolve", "Measure the result, support the system, and improve the product where it matters."],
] as const;

export const engagements = [
  { title: "Discovery sprint", duration: "Typically 1–2 weeks", copy: "For early ideas, unclear requirements, legacy-system planning, or teams that need an executable roadmap before a build." },
  { title: "Defined product build", duration: "Milestone-based delivery", copy: "For a focused MVP, platform, integration, or modernization project with agreed scope and acceptance criteria." },
  { title: "Product engineering partner", duration: "Ongoing monthly engagement", copy: "For teams that need senior engineering capacity, continuous delivery, maintenance, and product improvement after launch." },
] as const;

export const engineeringStandards = [
  ["Product clarity", "Written scope, acceptance criteria, risks, and decision ownership before implementation."],
  ["Quality", "Type safety, code review, automated checks, and focused testing proportional to product risk."],
  ["Security", "Input validation, least-privilege access, secret management, and dependency review."],
  ["Delivery", "Version control, separate environments, repeatable CI/CD, and observable production releases."],
  ["Ownership", "Source code, access, deployment notes, and handover documentation stay visible to the client."],
  ["Change control", "Scope changes are explained, estimated, and approved before they affect timeline or cost."],
] as const;

export const faqs = [
  ["Is Yousan a freelancer or a company?", "Yousan is a founder-led software development company. Pongchanok leads product and engineering directly, with trusted specialists added when a project needs additional design or engineering capacity."],
  ["What kinds of projects are a good fit?", "Web platforms, mobile and IoT products, AI assistants, operational tools, system modernization, and technically complex MVPs are the strongest fit."],
  ["Can you work with an existing team?", "Yes. Yousan can own a defined product stream, lead a technical workstream, or integrate with an existing product, design, and engineering team."],
  ["How are projects priced?", "Pricing is proposed after the goals, scope, risks, and delivery model are understood. Work can be milestone-based or structured as an ongoing monthly engagement."],
  ["Who owns the source code?", "Project-specific ownership, licenses, payment milestones, and handover terms are written into the proposal and contract before work begins."],
  ["Do you provide support after launch?", "Yes. Launch support, maintenance, monitoring, and continued product development can be included as a defined follow-on engagement."],
] as const;

export const founderExperience = [
  ["2026", "Enterprise & connected systems", "Built contract workflow APIs for an enterprise energy organization and led modernization work across smart-building and healthcare products."],
  ["2025–2026", "Product delivery leadership", "Led a three-engineer team from discovery through deployment for an influencer discovery and campaign platform."],
  ["2024–2025", "Applied AI products", "Delivered LLM, RAG, cloud, CMS, marketplace, and AI avatar experiences for production and live-event environments."],
  ["2021–2024", "AI research", "Worked on computer vision with Panasonic Singapore and Wav2Vec2 speech recognition research with NSTDA at KMUTT."],
] as const;

export const technologies = ["TypeScript", "Next.js", "React", "React Native", "Node.js", "Python", "PostgreSQL", "OpenAI", "Docker", "Kubernetes", "AWS", "GCP"] as const;

export const publicRoutes = ["", "/services", ...services.map((service) => `/services/${service.slug}`), "/work", ...projects.map((project) => `/work/${project.slug}`), "/process", "/about", "/contact", "/privacy", "/terms"] as const;

export function getService(slug: string) { return services.find((service) => service.slug === slug); }
export function getProject(slug: string) { return projects.find((project) => project.slug === slug); }
