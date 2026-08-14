"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink, ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { projects } from "@/data/projects";

export function ProjectsSection() {
  const router = useRouter();
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-28" style={{ background: "var(--bg-secondary)" }}>
      <div className="section-container">
        {/* Header */}
        <ScrollReveal className="mb-16">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase mb-4" style={{ color: "var(--accent)" }}>
            Portfolio
          </p>
          <div className="flex items-end justify-between">
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>
              Selected Projects
            </h2>
            <span className="text-sm hidden sm:block" style={{ color: "var(--text-tertiary)" }}>
              {projects.length} projects built
            </span>
          </div>
        </ScrollReveal>

        {/* Featured projects — Large cards */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-5 mb-6">
          {featured.map((project, i) => (
            <ScrollReveal key={project.id} delay={i * 0.1}>
              <motion.div
                onClick={() => router.push(`/projects/${project.slug}`)}
                whileHover={{ y: -4 }}
                className="group rounded-3xl card-glass cursor-pointer overflow-hidden flex flex-col transition-all duration-300 h-full"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                {/* Image */}
                <div className="relative h-40 overflow-hidden bg-gradient-to-br from-indigo-500/10 to-purple-500/10 shrink-0">
                  {project.images.length > 0 ? (
                    <Image
                      src={project.images[0]}
                      alt={project.title}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="font-display text-4xl font-bold opacity-20" style={{ color: "var(--accent)" }}>
                        {project.title.charAt(0)}
                      </span>
                    </div>
                  )}
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />

                  {/* Status badge */}
                  <div className="absolute top-4 left-4">
                    <span
                      className="px-2.5 py-1 rounded-full text-xs font-semibold capitalize"
                      style={{
                        background: project.status === "live" ? "rgba(16,185,129,0.9)" : "rgba(99,102,241,0.9)",
                        color: "white",
                      }}
                    >
                      {project.status}
                    </span>
                  </div>

                  {/* Arrow */}
                  <div className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300"
                    style={{ background: "rgba(255,255,255,0.2)", backdropFilter: "blur(8px)" }}>
                    <ArrowRight className="w-4 h-4 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-display font-bold text-lg mb-2 group-hover:text-accent transition-colors" style={{ color: "var(--text-primary)" }}>
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-4 flex-1 line-clamp-2" style={{ color: "var(--text-secondary)" }}>
                    {project.description}
                  </p>

                  {/* Tech */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.slice(0, 4).map((t) => (
                      <span key={t} className="tech-badge">{t}</span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="tech-badge">+{project.tech.length - 4}</span>
                    )}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 pt-4" style={{ borderTop: "1px solid var(--border)" }}>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1.5 text-xs font-medium hover:text-accent transition-colors"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        Code
                      </a>
                    )}
                    {project.link && project.link !== project.github && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1.5 text-xs font-medium hover:text-accent transition-colors"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live Demo
                      </a>
                    )}
                    <span className="ml-auto text-xs flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "var(--accent)" }}>
                      View Details <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Rest — Smaller cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rest.map((project, i) => (
            <ScrollReveal key={project.id} delay={i * 0.08}>
              <motion.div
                onClick={() => router.push(`/projects/${project.slug}`)}
                whileHover={{ y: -3 }}
                className="group p-6 rounded-2xl card-glass cursor-pointer transition-all duration-300 h-full flex flex-col"
              >
                {/* Category badge */}
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="text-xs font-semibold capitalize px-2.5 py-1 rounded-full"
                    style={{ background: "var(--accent-dim)", color: "var(--accent)" }}
                  >
                    {project.category}
                  </span>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="hover:text-accent transition-colors"
                      style={{ color: "var(--text-tertiary)" }}
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  )}
                </div>

                <h3 className="font-display font-semibold text-sm mb-2 group-hover:text-accent transition-colors flex-1" style={{ color: "var(--text-primary)" }}>
                  {project.title}
                </h3>
                <p className="text-xs leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
                  {project.description.slice(0, 100)}...
                </p>

                <div className="flex flex-wrap gap-1">
                  {project.tech.slice(0, 4).map((t) => (
                    <span key={t} className="tech-badge">{t}</span>
                  ))}
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
