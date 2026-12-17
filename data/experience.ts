import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: 1,
    slug: "arekiv-global",
    company: "AreKiv Global Research Platforms Pvt. Ltd.",
    companyDescription:
      "AreKiv Global builds scalable SaaS platforms and business applications, delivering modern web solutions across real estate, HR management, and e-commerce domains.",

    role: "Full Stack Developer Intern",
    duration: "January 2026 – July 2026",
    location: "Remote",
    type: "internship",

    description:
      "Worked as a Full Stack Developer Intern, contributing to three production-grade applications: a Real Estate SaaS platform, an HRMS platform, and an E-commerce platform. Built scalable backend services, responsive frontend features, secure authentication systems, booking workflows, payment integrations, and performance optimizations while collaborating with cross-functional teams.",

    highlights: [
      "Owned end-to-end development of a Real Estate SaaS platform as the sole engineer",
      "Built production-ready REST APIs using Node.js, Express.js, and MongoDB",
      "Developed scalable booking workflows with concurrency-safe slot management",
      "Integrated Razorpay payments with idempotency protection",
      "Built HRMS modules with 30+ REST APIs and multi-role RBAC",
      "Developed a full-stack E-commerce platform with payment integration",
      "Optimized backend performance using MongoDB indexing and query optimization",
      "Improved frontend performance using Next.js lazy loading and debounced search",
    ],

    tech: [
      "TypeScript",
      "Node.js",
      "Express.js",
      "Next.js",
      "React",
      "MongoDB",
      "Redis",
      "JWT",
      "RBAC",
      "Razorpay",
      "Docker",
      "Tailwind CSS",
      "Cloudinary",
      "ImageKit",
      "Nodemailer",
      "CI/CD",
      "AWS"
    ],

    responsibilities: [
      "Owned full-stack development of a Real Estate SaaS platform supporting Admin, Builder, Seller, Broker, and End User roles.",
      "Designed and implemented property listing approval workflows with transactional email notifications.",
      "Built a complete admin dashboard for user, listing, and platform management.",
      "Implemented featured listing plans (7/15/30 days) with Razorpay payment integration, idempotency protection, and cron-based expiry handling.",
      "Designed a concurrency-safe meeting booking system using MongoDB partial unique indexes to prevent slot conflicts.",
      "Optimized property search using MongoDB compound indexes, debounced search, and Next.js lazy loading for improved performance.",
      "Developed a full-stack E-commerce platform with authentication, product management, order processing, and secure payment workflows.",
      "Optimized E-commerce APIs through indexing and pagination, improving search efficiency and reducing response latency.",
      "Contributed to an HRMS platform by developing 30+ REST APIs and frontend modules for employee lifecycle management.",
      "Implemented invitation-based onboarding, department management, designation management, and secure multi-role RBAC authorization.",
      "Collaborated with frontend and backend developers to deliver production features, resolve bugs, and improve overall application quality.",
    ],

    architecture:
      "Designed scalable REST API architectures using Node.js and Express.js with MongoDB. Implemented JWT authentication, Role-Based Access Control (RBAC), Razorpay payment workflows with idempotency, MongoDB indexing strategies, concurrency-safe booking using partial unique indexes, cron-based background jobs, and Next.js frontend optimizations including lazy loading and debounced search.",

    achievements: [
      "Led development of an entire Real Estate SaaS platform as the sole full-stack engineer.",
      "Built and delivered three production applications during the internship: Real Estate SaaS, HRMS, and E-commerce.",
      "Reduced redundant property search API calls by 25–30% using debounced search.",
      "Improved backend query performance by approximately 40% through MongoDB compound indexing.",
      "Implemented idempotent payment processing to eliminate duplicate Razorpay transactions.",
      "Developed a concurrency-safe booking system preventing double booking of meeting slots.",
      "Delivered 30+ production-ready REST APIs for the HRMS platform.",
    ],
  },
];