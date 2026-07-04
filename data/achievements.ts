import type { Achievement } from "@/types";

export const achievements: Achievement[] = [

  {
    id: 2,
    slug: "arekiv-internship",
    title: "Full Stack Developer Intern — AreKiv Global",
    description:
      "Completed a professional internship at AreKiv Global (Jan 2026 – Apr 2026), contributing to production-grade applications with REST APIs, Razorpay payment integration, and RBAC authentication systems.",
    category: "award",
    date: "Apr 2026",
    icon: "Briefcase",
  },
  {
    id: 3,
    slug: "voicesaathi-deploy",
    title: "VoiceSaathi — Live Production Deployment",
    description:
      "Successfully built and deployed VoiceSaathi, an AI-powered mock interview platform, to production on Vercel. The platform integrates Vapi AI for real-time voice conversations and Groq for AI feedback.",
    category: "award",
    date: "May 2026",
    link: "https://prep-saathi.vercel.app/",
    icon: "Rocket",
  },
  {
    id: 4,
    slug: "connexto-production",
    title: "Connexto — Production Launch at connexto.site",
    description:
      "Launched Connexto, a real-time communication platform, to production with a custom domain. The platform handles real-time WebSocket connections, Stripe subscriptions, and AWS S3 media storage.",
    category: "award",
    date: "Jan 2026",
    link: "https://connexto.site",
    icon: "Globe",
  },
  {
    id: 5,
    slug: "backend-architecture-mastery",
    title: "Production-Grade Backend Architecture",
    description:
      "Built 9+ production-ready backend systems using Node.js, Express, PostgreSQL, MongoDB, Redis, Docker, and AWS — demonstrating deep expertise in scalable, maintainable backend engineering.",
    category: "award",
    icon: "Server",
  },
  {
    id: 6,
    slug: "ai-integration",
    title: "AI & LLM Integration Expertise",
    description:
      "Successfully integrated multiple AI/LLM technologies including Vapi AI (voice), Groq (inference), LangChain (RAG pipeline), Pinecone (vector search), and Google Gemini into production applications.",
    category: "certification",
    icon: "Sparkles",
  },
  {
    id: 7,
    slug: "microservices-architecture",
    title: "Microservices Architecture — BlogVerse",
    description:
      "Designed and implemented a full microservices architecture with RabbitMQ for inter-service messaging, Redis caching, and Docker containerization for the BlogVerse AI-powered blogging platform.",
    category: "award",
    icon: "Network",
  },
  {
    id: 8,
    slug: "bca-degree",
    title: "BCA — Bachelor of Computer Applications",
    description:
      "Pursuing Bachelor of Computer Applications at Maa Shakumbari University (2023–2026), building strong fundamentals in computer science, software engineering, databases, and system design.",
    category: "certification",
    date: "2026",
    icon: "GraduationCap",
  },
];
