"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { MapPin, Calendar, ArrowRight, Briefcase } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { experiences } from "@/data/experience";

export function ExperienceSection() {
  const router = useRouter();

  return (
    <section id="experience" className="py-28" style={{ background: "var(--bg)" }}>
      <div className="section-container">
        {/* Header */}
        <ScrollReveal className="mb-16">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase mb-4" style={{ color: "var(--accent)" }}>
            Experience
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>
            Professional Journey
          </h2>
        </ScrollReveal>

        {/* Experience cards */}
        <div className="space-y-6">
          {experiences.map((exp, i) => (
            <ScrollReveal key={exp.id} delay={i * 0.1}>
              <motion.div
                onClick={() => router.push(`/experience/${exp.slug}`)}
                whileHover={{ scale: 1.005, y: -2 }}
                whileTap={{ scale: 0.998 }}
                className="group p-8 rounded-3xl card-glass cursor-pointer relative overflow-hidden transition-all duration-300"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ boxShadow: "inset 0 0 60px rgba(99,102,241,0.05)", border: "1px solid var(--accent-dim)" }}
                />

                {/* Accent stripe */}
                <div
                  className="absolute left-0 top-6 bottom-6 w-1 rounded-r-full"
                  style={{ background: "linear-gradient(to bottom, var(--accent), var(--accent-light))" }}
                />

                <div className="pl-4">
                  {/* Type badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold capitalize"
                      style={{ background: "var(--accent-dim)", color: "var(--accent)" }}
                    >
                      <Briefcase className="w-3 h-3" />
                      {exp.type}
                    </div>
                    <ArrowRight
                      className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300"
                      style={{ color: "var(--accent)" }}
                    />
                  </div>

                  {/* Company + Role */}
                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <h3 className="font-display text-xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>
                        {exp.company}
                      </h3>
                      <p className="font-semibold text-sm" style={{ color: "var(--accent)" }}>
                        {exp.role}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1.5 sm:items-end">
                      <div className="flex items-center gap-1.5 text-xs" style={{ color: "var(--text-tertiary)" }}>
                        <Calendar className="w-3.5 h-3.5" />
                        {exp.duration}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs" style={{ color: "var(--text-tertiary)" }}>
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--text-secondary)" }}>
                    {exp.description}
                  </p>

                  {/* Highlights */}
                  <ul className="grid sm:grid-cols-2 gap-2 mb-5">
                    {exp.highlights.slice(0, 4).map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs" style={{ color: "var(--text-secondary)" }}>
                        <span
                          className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                          style={{ background: "var(--accent)" }}
                        />
                        {h}
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span key={t} className="tech-badge">{t}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
