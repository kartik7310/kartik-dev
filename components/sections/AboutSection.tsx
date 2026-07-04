"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Code2, Cpu, Target, Zap } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const highlights = [
  {
    icon: Code2,
    title: "Backend First",
    description: "Specialized in designing scalable REST APIs, real-time systems, and database architectures that serve millions of requests reliably.",
    color: "indigo",
  },
  {
    icon: Zap,
    title: "Performance Obsessed",
    description: "Every system I build is optimized — Redis caching, database indexing, connection pooling, and load testing with autocannon.",
    color: "amber",
  },
  {
    icon: Cpu,
    title: "Cloud Native",
    description: "Comfortable with Docker, AWS (EC2, ECS, S3, CloudFront), CI/CD pipelines, and deploying production services at scale.",
    color: "emerald",
  },
  {
    icon: Target,
    title: "Full Stack Capable",
    description: "From pixel-perfect React UIs with Framer Motion to PostgreSQL schemas and Stripe webhooks — I ship complete products.",
    color: "violet",
  },
];

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  indigo: { bg: "rgba(99,102,241,0.08)", text: "var(--accent)", border: "rgba(99,102,241,0.2)" },
  amber: { bg: "rgba(245,158,11,0.08)", text: "#f59e0b", border: "rgba(245,158,11,0.2)" },
  emerald: { bg: "rgba(16,185,129,0.08)", text: "#10b981", border: "rgba(16,185,129,0.2)" },
  violet: { bg: "rgba(139,92,246,0.08)", text: "#8b5cf6", border: "rgba(139,92,246,0.2)" },
};

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-28 relative"
      style={{ background: "var(--bg-secondary)" }}
    >
      {/* Top fade */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "var(--border)" }} />

      <div className="section-container">
        {/* Header */}
        <ScrollReveal className="text-center mb-20">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase mb-4" style={{ color: "var(--accent)" }}>
            About Me
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6" style={{ color: "var(--text-primary)" }}>
            Building scalable products
            <br />
            <span className="text-gradient">with strong foundations</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--text-secondary)" }}>
            Passionate engineer who loves solving complex problems at the intersection of backend engineering, cloud infrastructure, and developer experience.
          </p>
        </ScrollReveal>

        {/* Main content — Photo + Bio */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left — Photo */}
          <ScrollReveal direction="right">
            <div className="relative flex justify-center lg:justify-start">
              {/* Glow ring */}
              <div
                className="absolute -inset-4 rounded-3xl blur-2xl opacity-20"
                style={{ background: "radial-gradient(circle, var(--accent), transparent)" }}
              />
              {/* Decorative corner */}
              <div
                className="absolute -top-3 -right-3 w-24 h-24 rounded-2xl border-2 opacity-30"
                style={{ borderColor: "var(--accent)" }}
              />
              <div
                className="absolute -bottom-3 -left-3 w-16 h-16 rounded-xl"
                style={{ background: "var(--accent-dim)", border: "1px solid var(--border)" }}
              />

              {/* Photo */}
              <div className="relative w-72 h-80 sm:w-80 sm:h-96 rounded-3xl overflow-hidden card-glass">
                <Image
                  src="https://ik.imagekit.io/pnx8qq7nj/image.png?updatedAt=1767091159631"
                  alt="Kartik Lathiyan"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 288px, 320px"
                  priority
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </div>
          </ScrollReveal>

          {/* Right — Bio */}
          <ScrollReveal direction="left">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                  Hi, I&apos;m Kartik 👋
                </h3>
                <p className="text-base leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
                  I&apos;m a passionate Full Stack Developer with a strong interest in backend engineering, scalable architectures, cloud technologies, and modern frontend development.
                </p>
                <p className="text-base leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
                  I enjoy solving complex engineering problems and building software that is secure, performant, maintainable, and user-friendly. Whether it&apos;s designing a real-time WebSocket system, optimizing database queries with Redis caching, or building a clean React UI with smooth animations — I care deeply about quality.
                </p>
                <p className="text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  I&apos;m currently pursuing my BCA at Maa Shakumbari University (2023–2026) and have experience as a Full Stack Developer Intern at AreKiv Global, where I built production REST APIs, booking systems, and Razorpay integrations.
                </p>
              </div>

              {/* Current focus tags */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--text-tertiary)" }}>
                  Currently focused on
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Node.js", "PostgreSQL", "Redis", "Docker", "AWS", "Next.js 15", "Real-time systems"].map((tag) => (
                    <span key={tag} className="tech-badge">{tag}</span>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-2">
                {[
                  { value: "9+", label: "Projects Built" },
                  { value: "4mo", label: "Internship" },
                  { value: "15+", label: "Technologies" },
                ].map(({ value, label }) => (
                  <div key={label} className="text-center p-4 rounded-2xl card-glass">
                    <div className="font-display text-2xl font-bold text-gradient mb-1">{value}</div>
                    <div className="text-xs" style={{ color: "var(--text-tertiary)" }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Highlight cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item, i) => {
            const colors = colorMap[item.color];
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <div className="p-6 rounded-2xl card-glass card-glass-hover h-full">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: colors.bg, border: `1px solid ${colors.border}` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: colors.text }} />
                  </div>
                  <h4 className="font-display font-semibold text-sm mb-2" style={{ color: "var(--text-primary)" }}>
                    {item.title}
                  </h4>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
