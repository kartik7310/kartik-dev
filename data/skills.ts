import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    title: "Backend",
    slug: "backend",
    icon: "Server",
    color: "indigo",
    description: "Core specialization — building scalable APIs, services, and distributed systems",
    skills: [
      { name: "Node.js", slug: "nodejs", level: "expert", projects: ["connexto", "velocity", "finance-saas", "contentcast"], description: "Primary runtime for all backend services. Used extensively for REST APIs, real-time systems, background jobs, and microservices." },
      { name: "Express.js", slug: "expressjs", level: "expert", projects: ["connexto", "velocity", "dinenest", "eduprime"], description: "Go-to framework for building REST APIs with clean middleware architecture." },
      { name: "TypeScript", slug: "typescript", level: "advanced", projects: ["velocity", "contentcast", "blogverse"], description: "Type-safe development for large codebases. Eliminates entire classes of runtime errors." },
      { name: "MongoDB", slug: "mongodb", level: "advanced", projects: ["connexto", "finance-saas", "eduprime"], description: "Document database for flexible schema design and Aggregation Pipeline for complex analytics." },
      { name: "PostgreSQL", slug: "postgresql", level: "advanced", projects: ["velocity", "contentcast", "voicesaathi"], description: "Relational database for structured data with complex queries and referential integrity." },
      { name: "Prisma ORM", slug: "prisma", level: "advanced", projects: ["velocity", "contentcast", "dinenest"], description: "Type-safe ORM for PostgreSQL and MySQL with auto-generated migrations." },
      { name: "Redis", slug: "redis", level: "advanced", projects: ["connexto", "contentcast", "finance-saas", "blogverse"], description: "In-memory data store for caching, pub/sub messaging, rate limiting, and session storage." },
      { name: "BullMQ", slug: "bullmq", level: "intermediate", projects: ["finance-saas"], description: "Redis-backed job queue for background task processing like email delivery and report generation." },
      { name: "Socket.io", slug: "socketio", level: "advanced", projects: ["connexto", "velocity"], description: "WebSocket library for real-time bidirectional communication — chat, presence, live dashboards." },
      { name: "JWT", slug: "jwt", level: "expert", projects: ["connexto", "velocity", "finance-saas", "eduprime"], description: "Stateless authentication using signed tokens with proper refresh token rotation." },
      { name: "Google OAuth", slug: "google-oauth", level: "advanced", projects: ["connexto", "finance-saas", "blogverse"], description: "OAuth 2.0 social login integration for frictionless user onboarding." },
      { name: "Stripe", slug: "stripe", level: "advanced", projects: ["connexto", "finance-saas", "dinenest"], description: "Payment processing with subscription billing, webhooks, and idempotency." },
      { name: "Razorpay", slug: "razorpay", level: "intermediate", projects: ["arekiv-global", "eduprime"], description: "Indian payment gateway integration with webhook-driven payment verification." },
      { name: "REST APIs", slug: "rest-apis", level: "expert", description: "Design and implementation of RESTful APIs following OpenAPI standards and clean architecture." },
    ],
  },
  {
    title: "Frontend",
    slug: "frontend",
    icon: "Monitor",
    color: "sky",
    description: "UI & client-side — building responsive, animated, and accessible interfaces",
    skills: [
      { name: "React", slug: "react", level: "advanced", projects: ["connexto", "velocity", "finance-saas", "knowledgebase-rag"], description: "Component-based UI library for building interactive SPAs with hooks and context." },
      { name: "Next.js", slug: "nextjs", level: "advanced", projects: ["voicesaathi", "blogverse"], description: "React framework with App Router, SSR, SSG, and API routes for full-stack development." },
      { name: "Tailwind CSS", slug: "tailwind", level: "expert", description: "Utility-first CSS framework for rapid, consistent UI development." },
      { name: "Framer Motion", slug: "framer-motion", level: "advanced", projects: ["velocity"], description: "Production-ready animation library for React with physics-based spring animations." },
      { name: "TypeScript", slug: "typescript-fe", level: "advanced", description: "Type safety across the full stack including component props, API responses, and state." },
      { name: "React Router", slug: "react-router", level: "advanced", description: "Client-side routing for SPAs with nested routes and layout components." },
      { name: "React Hook Form", slug: "react-hook-form", level: "intermediate", description: "Performant form library with minimal re-renders and built-in validation." },
      { name: "shadcn/ui", slug: "shadcn-ui", level: "advanced", projects: ["voicesaathi"], description: "Accessible, customizable component library built on Radix UI primitives." },
    ],
  },
  {
    title: "DevOps & Cloud",
    slug: "devops-cloud",
    icon: "Cloud",
    color: "emerald",
    description: "Infra & deployment — containerization, cloud services, and CI/CD",
    skills: [
      { name: "Docker", slug: "docker", level: "advanced", projects: ["connexto", "velocity", "contentcast", "finance-saas"], description: "Container platform for packaging applications with all dependencies for consistent deployment." },
      { name: "Docker Compose", slug: "docker-compose", level: "advanced", projects: ["velocity"], description: "Multi-container orchestration for local development environments." },
      { name: "AWS EC2", slug: "aws-ec2", level: "intermediate", projects: ["connexto"], description: "Virtual machine instances for hosting backend services in production." },
      { name: "AWS S3", slug: "aws-s3", level: "intermediate", projects: ["connexto", "contentcast"], description: "Object storage for user-uploaded files, media assets, and static content." },
      { name: "AWS CloudFront", slug: "aws-cloudfront", level: "intermediate", projects: ["connexto"], description: "CDN for low-latency media delivery globally." },
      { name: "Linux", slug: "linux", level: "intermediate", description: "Server administration, shell scripting, and process management." },
      { name: "Nginx", slug: "nginx", level: "intermediate", description: "Reverse proxy and load balancer configuration for Node.js applications." },
      { name: "Vercel", slug: "vercel", level: "advanced", description: "Serverless deployment platform for Next.js applications with instant CDN." },
      { name: "CI/CD", slug: "cicd", level: "intermediate", description: "Automated build, test, and deployment pipelines for continuous delivery." },
    ],
  },
  {
    title: "GenAI/AgenticAI",
    slug: "genai",
    icon: "Sparkles",
    color: "violet",
    description: "AI & LLM tooling — building AI-powered features and RAG systems",
    skills: [
      {
        name: "LangChain",
        slug: "langchain",
        level: "intermediate",
        projects: ["knowledgebase-rag"],
        description: "Framework for chaining LLM calls, prompt templates, and external tool integrations."
      },
      {
        name: "LangGraph",
        slug: "langgraph",
        level: "intermediate",
        projects: ["knowledgebase-rag", "trippilot-ai"],
        description: "Stateful orchestration framework for building cyclic, multi-actor agentic workflows."
      },
      {
        name: "Agentic Workflows",
        slug: "agentic-workflows",
        level: "intermediate",
        projects: ["knowledgebase-rag", "trippilot-ai"],
        description: "Autonomous AI systems capable of planning, tool calling, memory management, and self-correction."
      },
      {
        name: "RAG",
        slug: "rag",
        level: "intermediate",
        projects: ["knowledgebase-rag"],
        description: "Retrieval-Augmented Generation — combining vector search with LLM generation for grounded responses."
      },
      {
        name: "Vector Databases",
        slug: "vector-databases",
        level: "intermediate",
        projects: ["knowledgebase-rag"],
        description: "Semantic storage for embeddings enabling similarity search (Pinecone)."
      },
      {
        name: "Groq",
        slug: "groq",
        level: "intermediate",
        projects: ["voicesaathi", "knowledgebase-rag", "trippilot-ai"],
        description: "High-speed LLM inference API for low-latency, real-time AI responses."
      },
      {
        name: "Vapi AI",
        slug: "vapi-ai",
        level: "intermediate",
        projects: ["voicesaathi"],
        description: "Voice AI platform for real-time speech-to-text and text-to-speech in web applications."
      },
      {
        name: "Google Gemini",
        slug: "google-gemini",
        level: "intermediate",
        projects: ["blogverse"],
        description: "Google's multimodal LLM used for content generation and grammar correction."
      },
      {
        name: "Hugging Face",
        slug: "hugging-face",
        level: "intermediate",
        projects: ["knowledgebase-rag"],
        description: "Open-source ML platform for embedding models and model inference."
      },
    ],
  },
  {
    title: "Tools",
    slug: "tools",
    icon: "Wrench",
    color: "amber",
    description: "Dev workflow — tooling and practices for productive software development",
    skills: [
      { name: "Git & GitHub", slug: "git", level: "expert", description: "Version control with branching strategies, PR workflows, and code review." },
      { name: "Postman", slug: "postman", level: "expert", description: "API testing and documentation for REST endpoints." },
      { name: "Zod", slug: "zod", level: "advanced", description: "TypeScript-first schema validation for runtime type safety." },
      { name: "Winston", slug: "winston", level: "advanced", description: "Structured logging for Node.js applications with multiple transport targets." },
      { name: "Stripe CLI", slug: "stripe-cli", level: "advanced", description: "Local webhook testing and Stripe event inspection during development." },
      { name: "VS Code", slug: "vscode", level: "expert", description: "Primary development environment with custom extensions and configurations." },
      { name: "Cron Jobs", slug: "cron-jobs", level: "advanced", description: "Scheduled task execution for reports, cleanup jobs, and automated workflows." },
      { name: "PM2", slug: "pm2", level: "intermediate", description: "Node.js process manager for production deployments with zero-downtime restarts." },
    ],
  },
];
