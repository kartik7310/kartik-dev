"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Server, Monitor, Cloud, Sparkles, Wrench,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { skillCategories } from "@/data/skills";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  Server,
  Monitor,
  Cloud,
  Sparkles,
  Wrench,
};

const colorConfig: Record<string, { bg: string; text: string; border: string; glow: string }> = {
  indigo: {
    bg: "rgba(99,102,241,0.08)",
    text: "#818cf8",
    border: "rgba(99,102,241,0.2)",
    glow: "rgba(99,102,241,0.15)",
  },
  sky: {
    bg: "rgba(14,165,233,0.08)",
    text: "#38bdf8",
    border: "rgba(14,165,233,0.2)",
    glow: "rgba(14,165,233,0.15)",
  },
  emerald: {
    bg: "rgba(16,185,129,0.08)",
    text: "#34d399",
    border: "rgba(16,185,129,0.2)",
    glow: "rgba(16,185,129,0.15)",
  },
  violet: {
    bg: "rgba(139,92,246,0.08)",
    text: "#a78bfa",
    border: "rgba(139,92,246,0.2)",
    glow: "rgba(139,92,246,0.15)",
  },
  amber: {
    bg: "rgba(245,158,11,0.08)",
    text: "#fbbf24",
    border: "rgba(245,158,11,0.2)",
    glow: "rgba(245,158,11,0.15)",
  },
};

const levelWidth: Record<string, string> = {
  beginner: "25%",
  intermediate: "55%",
  advanced: "78%",
  expert: "95%",
};

export function SkillsSection() {
  const router = useRouter();
  const backend = skillCategories.find((c) => c.slug === "backend");
  const others = skillCategories.filter((c) => c.slug !== "backend");

  return (
    <section id="skills" className="py-28" style={{ background: "var(--bg-secondary)" }}>
      <div className="section-container">
        <ScrollReveal className="text-center mb-16">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase mb-4" style={{ color: "var(--accent)" }}>
            Expertise
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-4" style={{ color: "var(--text-primary)" }}>
            Tech Stack
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: "var(--text-secondary)" }}>
            A backend-first developer who ships complete products — from database schemas to polished UIs.
          </p>
        </ScrollReveal>

        {/* Bento grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">

          {/* Backend — featured wide card */}
          {backend && (
            <ScrollReveal className="md:col-span-2 xl:col-span-2">
              <SkillCard
                category={backend}
                router={router}
                featured
              />
            </ScrollReveal>
          )}

          {/* Others */}
          {others.map((cat, i) => (
            <ScrollReveal key={cat.slug} delay={i * 0.1}>
              <SkillCard category={cat} router={router} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({
  category,
  router,
  featured = false,
}: {
  category: (typeof skillCategories)[0];
  router: ReturnType<typeof useRouter>;
  featured?: boolean;
}) {
  const colors = colorConfig[category.color] ?? colorConfig.indigo;
  const Icon = iconMap[category.icon] ?? Server;

  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="group relative rounded-3xl card-glass overflow-hidden h-full transition-all duration-300"
      style={{
        minHeight: featured ? "unset" : "220px",
      }}
    >
      {/* Glow effect on hover */}
      <div
        className="absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: `0 0 30px ${colors.glow}`, border: `1px solid ${colors.border}` }}
      />
      {/* Background blob */}
      <div
        className="absolute -top-8 -right-8 w-32 h-32 rounded-full blur-2xl opacity-50 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none"
        style={{ background: colors.glow }}
      />

      <div className="relative z-10 p-6 sm:p-7">
        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: colors.bg, border: `1px solid ${colors.border}` }}
          >
            <Icon className="w-5 h-5" style={{ color: colors.text }} />
          </div>
          <div>
            <h4 className="font-display font-semibold text-sm" style={{ color: "var(--text-primary)" }}>
              {category.title}
            </h4>
            <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>
              {category.description}
            </p>
          </div>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-2">
          {category.skills.map((skill) => (
            <motion.button
              key={skill.slug}
              onClick={() => router.push(`/skills/${skill.slug}`)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer"
              style={{
                background: colors.bg,
                color: "var(--text-primary)",
                border: `1px solid ${colors.border}`,
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.background = colors.text;
                (e.target as HTMLElement).style.color = "white";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.background = colors.bg;
                (e.target as HTMLElement).style.color = "var(--text-primary)";
              }}
            >
              {skill.name}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
