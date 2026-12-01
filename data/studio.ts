export const services = [
  {
    number: "01",
    title: "Product strategy",
    description:
      "Turn an early idea into a clear product scope, technical plan, and delivery roadmap.",
    capabilities: ["Discovery", "System design", "Technical direction"],
  },
  {
    number: "02",
    title: "Web platforms",
    description:
      "Fast, accessible products built around the way your team and customers actually work.",
    capabilities: ["Web apps", "CMS", "Internal tools"],
  },
  {
    number: "03",
    title: "AI experiences",
    description:
      "Useful AI interfaces grounded in your data, with practical safeguards and measurable value.",
    capabilities: ["RAG systems", "AI assistants", "Computer vision"],
  },
  {
    number: "04",
    title: "Cloud & delivery",
    description:
      "Production infrastructure that is observable, repeatable, and ready to grow with the product.",
    capabilities: ["Cloud architecture", "CI/CD", "Performance"],
  },
] as const;

export const projects = [
  {
    index: "01",
    title: "Smart Building IoT",
    type: "Platform / IoT",
    summary:
      "An operational platform connecting building systems, live device data, and business workflows for three B2B clients.",
    outcome: "API response time reduced by ~75%",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Docker"],
    visual: "building",
  },
  {
    index: "02",
    title: "FHT AI Human",
    type: "AI / Experience",
    summary:
      "A real-time AI guide combining a custom RAG pipeline with an 86-inch holographic display for a live industry event.",
    outcome: "Deployed live at FHT 2025",
    stack: ["OpenAI", "RAG", "Next.js", "MongoDB"],
    visual: "ai",
  },
  {
    index: "03",
    title: "Connected Healthcare",
    type: "Mobile / Health",
    summary:
      "A cross-platform application that brings healthcare readings from multiple BLE device vendors into one experience.",
    outcome: "Shipped on iOS and Android",
    stack: ["React Native", "BLE", "TypeScript"],
    visual: "health",
  },
  {
    index: "04",
    title: "Discovery Influencer",
    type: "Platform / Data",
    summary:
      "A campaign platform designed for teams managing large-scale KOL and KOC discovery and activation.",
    outcome: "Built and led with a 3-engineer team",
    stack: ["Next.js", "Elysia", "PostgreSQL", "GCP"],
    visual: "network",
  },
] as const;

export const processSteps = [
  ["01", "Discover", "Align on the customer, the business goal, and the smallest valuable release."],
  ["02", "Shape", "Map the experience and architecture before expensive decisions become code."],
  ["03", "Build", "Ship working slices, review often, and keep progress visible throughout delivery."],
  ["04", "Evolve", "Launch with confidence, measure the result, and improve where it matters."],
] as const;
