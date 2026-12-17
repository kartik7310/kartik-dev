export const featured = [
  {
    title: "Connexto", badge: "~105ms API latency",
    text: "A real-time social platform with subscriptions, live messaging and Stripe payments.",
    stack: "React, Node.js, Express, MongoDB, Redis, Socket.io, Stripe, Docker, AWS EC2",
    url: "https://connexto.kartikdev.site/", repo: "Connexto",
  },
  {
    title: "VoiceSaathi", badge: "~2s voice latency",
    text: "An AI mock interview platform with live voice conversations and personalized feedback.",
    stack: "Next.js, TypeScript, PostgreSQL, Supabase, Vapi AI, Groq",
    url: "https://voicesaathi.kartikdev.site", repo: "VoiceSaathi",
  },
  {
    title: "ProductHub", badge: "Atomic transactions",
    text: "A modular monolith for e-commerce with Stripe payments and role-based access control.",
    stack: "NestJS, TypeScript, PostgreSQL, Prisma, Stripe, JWT, RBAC",
    repo: "ProductHub",
  },
  {
    title: "Enterprise IT Support Copilot", badge: "SSE Streaming",
    text: "An agentic RAG system that searches IT runbooks and streams answers with citations.",
    stack: "Python, LangGraph, FastAPI, Pinecone, Groq",
    repo: "Agentic-Rag",
  },
];

export const portfolioKnowledge = [
  ...featured.map(({ title, text, stack, url, repo }) => ({
    id: repo, title, text: `${text} ${stack}. Source: https://github.com/kartik7310/${repo}`,
    url: url ?? `https://github.com/kartik7310/${repo}`,
  })),
  { id: "experience", title: "Experience", text: "Full Stack Developer Intern at AreKiv Global Research Platforms Pvt. Ltd. (Jan 2026 – Jul 2026).", url: "/#experience" },
  { id: "education", title: "Education", text: "BCA from Maa Shakumbhari University (2023–2026).", url: "/#about" },
  { id: "awards", title: "Recognition", text: "Oracle Agentic AI Foundations Associate (98%). 5th rank at SRGC Hackathon in April 2026.", url: "/#about" },
  { id: "contact", title: "Kartik Lathiyan", text: "Email lathiyankartik@gmail.com or visit github.com/kartik7310.", url: "/#contact" },
];
