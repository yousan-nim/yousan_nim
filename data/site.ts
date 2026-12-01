export const services = [
  { index: "01", title: "Product strategy", copy: "Turn an early idea into a focused scope, technical plan, and delivery roadmap.", tags: ["Discovery", "System design", "Roadmapping"] },
  { index: "02", title: "Web platforms", copy: "Accessible, high-performance products built around real customer and team workflows.", tags: ["Web apps", "CMS", "Internal tools"] },
  { index: "03", title: "AI experiences", copy: "Useful AI interfaces grounded in your data, with practical safeguards and measurable value.", tags: ["RAG systems", "AI assistants", "Computer vision"] },
  { index: "04", title: "Cloud & delivery", copy: "Production infrastructure that is repeatable, observable, and ready to grow.", tags: ["Cloud", "CI/CD", "Performance"] },
] as const;

export const projects = [
  { index: "01", title: "Smart Building IoT", category: "Platform / IoT", copy: "An operational platform connecting building systems, live device data, and business workflows for three B2B clients.", outcome: "~75% faster API response time", stack: ["Next.js", "TypeScript", "PostgreSQL", "Docker"], visual: "building" },
  { index: "02", title: "FHT AI Human", category: "AI / Experience", copy: "A real-time AI guide combining a custom RAG pipeline with an 86-inch holographic display for a live industry event.", outcome: "Deployed live at FHT 2025", stack: ["OpenAI", "RAG", "Next.js", "MongoDB"], visual: "ai" },
  { index: "03", title: "Connected Healthcare", category: "Mobile / Health", copy: "A cross-platform product that unifies healthcare readings from multiple BLE device vendors.", outcome: "Shipped on iOS and Android", stack: ["React Native", "BLE", "TypeScript"], visual: "health" },
  { index: "04", title: "Discovery Influencer", category: "Platform / Data", copy: "A campaign platform for teams managing large-scale KOL and KOC discovery and activation.", outcome: "Led with a 3-engineer team", stack: ["Next.js", "Elysia", "PostgreSQL", "GCP"], visual: "network" },
] as const;

export const process = [
  ["01", "Discover", "Align on the customer, the goal, and the smallest valuable release."],
  ["02", "Shape", "Map the experience and architecture before expensive decisions become code."],
  ["03", "Build", "Ship working slices, review often, and keep progress visible."],
  ["04", "Evolve", "Launch, measure the result, and improve where it matters."],
] as const;

export const technologies = ["TypeScript", "Next.js", "React Native", "Node.js", "Python", "PostgreSQL", "OpenAI", "Docker", "AWS"] as const;
