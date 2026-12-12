"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";
import { educations } from "@/data/education";

export function EducationSection() {
  const router = useRouter();

  return (
    <section id="education" className="py-28" style={{ background: "var(--bg)" }}>
      <div className="section-container">
        <div className="mb-8">
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>
            Education
          </h2>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden lg:block absolute left-8 top-8 bottom-8 w-px" style={{ background: "var(--border)" }} />

          <div className="space-y-8">
            {educations.map((edu) => (
              <div key={edu.id}>
                <motion.div
                  onClick={() => router.push(`/education/${edu.slug}`)}
                  className="group lg:pl-20 relative cursor-pointer"
                >
                  {/* Timeline dot */}
                  <div
                    className="hidden lg:flex absolute left-4 top-8 w-9 h-9 -translate-x-1/2 items-center justify-center rounded-full z-10 border-2 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: "var(--bg)",
                      borderColor: "var(--accent)",
                    }}
                  >
                    <GraduationCap className="w-4 h-4" style={{ color: "var(--accent)" }} />
                  </div>

                  <div className="p-8 rounded-sm card card-hover">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                      <div>
                        <h3 className="font-display font-bold text-xl group-hover:text-accent transition-colors" style={{ color: "var(--text-primary)" }}>
                          {edu.institution}
                        </h3>
                        <p className="font-semibold text-sm mt-1" style={{ color: "var(--accent)" }}>
                          {edu.degree} — {edu.field}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-sm shrink-0" style={{ color: "var(--text-tertiary)" }}>
                        <Calendar className="w-4 h-4" />
                        {edu.duration}
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--text-secondary)" }}>
                      {edu.description}
                    </p>

                    {edu.coursework && (
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--text-tertiary)" }}>
                          Key Coursework
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {edu.coursework.slice(0, 6).map((c) => (
                            <span key={c} className="tech-badge">{c}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
