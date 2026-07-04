"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Globe, Rocket, Server, Sparkles, GraduationCap, Briefcase, Network
} from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { achievements } from "@/data/achievements";

const iconMap: Record<string, React.ElementType> = {
  Github: GithubIcon,
  Globe,
  Rocket,
  Server,
  Sparkles,
  GraduationCap,
  Briefcase,
  Network,
};

const categoryColor: Record<string, { bg: string; text: string }> = {
  opensource: { bg: "rgba(16,185,129,0.1)", text: "#10b981" },
  award: { bg: "rgba(99,102,241,0.1)", text: "var(--accent)" },
  certification: { bg: "rgba(245,158,11,0.1)", text: "#f59e0b" },
  hackathon: { bg: "rgba(239,68,68,0.1)", text: "#ef4444" },
  platform: { bg: "rgba(139,92,246,0.1)", text: "#8b5cf6" },
};

export function AchievementsSection() {
  const router = useRouter();

  return (
    <section id="achievements" className="py-28" style={{ background: "var(--bg)" }}>
      <div className="section-container">
        <ScrollReveal className="mb-16">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase mb-4" style={{ color: "var(--accent)" }}>
            Recognition
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>
            Achievements
          </h2>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((achievement, i) => {
            const Icon = iconMap[achievement.icon] ?? Sparkles;
            const colors = categoryColor[achievement.category] ?? categoryColor.award;

            return (
              <ScrollReveal key={achievement.id} delay={i * 0.08}>
                <motion.div
                  onClick={() => router.push(`/achievements/${achievement.slug}`)}
                  whileHover={{ y: -4, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="group p-6 rounded-2xl card-glass cursor-pointer h-full flex flex-col transition-all duration-300"
                >
                  {/* Icon */}
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 shrink-0"
                    style={{ background: colors.bg }}
                  >
                    <Icon className="w-5 h-5" style={{ color: colors.text }} />
                  </div>

                  {/* Category badge */}
                  <div className="mb-3">
                    <span
                      className="text-xs font-semibold capitalize px-2 py-0.5 rounded-full"
                      style={{ background: colors.bg, color: colors.text }}
                    >
                      {achievement.category}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="font-display font-semibold text-sm mb-2 group-hover:text-accent transition-colors flex-1" style={{ color: "var(--text-primary)" }}>
                    {achievement.title}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {achievement.description.slice(0, 80)}...
                  </p>

                  {achievement.date && (
                    <p className="text-xs mt-3" style={{ color: "var(--text-tertiary)" }}>
                      {achievement.date}
                    </p>
                  )}
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
