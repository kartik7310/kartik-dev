"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Award,
  BadgeCheck,
  ExternalLink,
  Calendar,
  Building2,
  Sparkles,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { certifications } from "@/data/certifications";
import { cn } from "@/lib/utils";

function ProviderBadge({ provider, logo }: { provider: string; logo: string }) {
  if (logo.startsWith("/") || logo.startsWith("http")) {
    return (
      <div className="w-10 h-10 rounded-xl overflow-hidden relative shrink-0 bg-surface-raised flex items-center justify-center border border-[var(--border)]">
        <Image src={logo} alt={provider} fill className="object-contain p-1.5" sizes="40px" />
      </div>
    );
  }

  const getProviderStyle = (name: string) => {
    switch (name.toLowerCase()) {
      case "simplilearn":
        return {
          bg: "rgba(99,102,241,0.12)",
          text: "#818cf8",
          border: "rgba(99,102,241,0.25)",
          icon: Sparkles,
        };
      case "aws":
      case "amazon web services (aws)":
        return {
          bg: "rgba(245,158,11,0.12)",
          text: "#f59e0b",
          border: "rgba(245,158,11,0.25)",
          icon: Building2,
        };
      case "udemy":
        return {
          bg: "rgba(168,85,247,0.12)",
          text: "#c084fc",
          border: "rgba(168,85,247,0.25)",
          icon: Award,
        };
      case "namastedev":
        return {
          bg: "rgba(16,185,129,0.12)",
          text: "#34d399",
          border: "rgba(16,185,129,0.25)",
          icon: Building2,
        };
      default:
        return {
          bg: "rgba(99,102,241,0.12)",
          text: "var(--accent)",
          border: "rgba(99,102,241,0.25)",
          icon: Award,
        };
    }
  };

  const style = getProviderStyle(logo);
  const IconComponent = style.icon;

  return (
    <div
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 group-hover:scale-105"
      style={{
        background: style.bg,
        color: style.text,
        border: `1px solid ${style.border}`,
      }}
    >
      <IconComponent className="w-3.5 h-3.5 shrink-0" />
      <span>{logo}</span>
    </div>
  );
}

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="py-28 relative"
      style={{ background: "var(--bg)" }}
    >
      <div className="section-container">
        {/* Header */}
        <ScrollReveal className="mb-16">
          <p
            className="text-xs font-semibold tracking-[0.3em] uppercase mb-4"
            style={{ color: "var(--accent)" }}
          >
            Credentials
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2
                className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-3"
                style={{ color: "var(--text-primary)" }}
              >
                Certifications
              </h2>
              <p
                className="text-sm max-w-2xl leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                Professional certifications and continuous learning in Backend
                Development, Cloud Computing, JavaScript, Full Stack Engineering,
                and Generative AI.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span
                className="text-xs font-semibold px-3 py-1.5 rounded-full"
                style={{
                  background: "var(--accent-dim)",
                  color: "var(--accent)",
                }}
              >
                {certifications.length} Credentials Verified
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* Responsive Grid: 1 col mobile, 2 col tablet, 3 col desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <ScrollReveal key={cert.id} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className={cn(
                  "group p-7 rounded-3xl card-glass card-glass-hover flex flex-col justify-between h-full relative overflow-hidden transition-all duration-300",
                  cert.featured
                    ? "gradient-border glow-accent border-indigo-500/40 dark:border-indigo-400/40"
                    : ""
                )}
                style={{
                  boxShadow: cert.featured
                    ? "var(--shadow-glow)"
                    : "var(--shadow-card)",
                }}
              >
                {/* Subtle top background accent for featured card */}
                {cert.featured && (
                  <div
                    className="absolute -top-24 -right-24 w-48 h-48 rounded-full blur-3xl opacity-20 pointer-events-none"
                    style={{ background: "var(--accent)" }}
                  />
                )}

                {/* Top Section: Provider Logo + Optional Featured Badge */}
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <ProviderBadge provider={cert.provider} logo={cert.logo} />
                    {cert.featured && (
                      <span
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase shadow-sm animate-pulse-glow"
                        style={{
                          background: "var(--accent)",
                          color: "white",
                        }}
                      >
                        ✨ Latest
                      </span>
                    )}
                  </div>

                  {/* Certification Title */}
                  <h3
                    className="font-display font-bold text-lg mb-2 group-hover:text-accent transition-colors leading-snug"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {cert.title}
                  </h3>

                  {/* Issuing Organization & Date */}
                  <div
                    className="flex flex-wrap items-center gap-y-1.5 gap-x-4 text-xs mb-4"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    <div
                      className="flex items-center gap-1.5 font-medium"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <Building2
                        className="w-3.5 h-3.5 shrink-0"
                        style={{ color: "var(--accent)" }}
                      />
                      <span>{cert.provider}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      <span>{cert.issued}</span>
                    </div>
                  </div>

                  {/* Credential ID if available */}
                  {cert.credentialId && (
                    <div
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono mb-5 max-w-full overflow-hidden text-ellipsis whitespace-nowrap"
                      style={{
                        background: "var(--surface-raised)",
                        color: "var(--text-tertiary)",
                      }}
                    >
                      <BadgeCheck className="w-3.5 h-3.5 shrink-0 text-emerald-500" />
                      <span className="truncate">ID: {cert.credentialId}</span>
                    </div>
                  )}

                  {/* Skills Badges */}
                  <div className="flex flex-wrap gap-1.5 my-4">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="tech-badge hover:scale-105 hover:shadow-sm transition-all duration-200 cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Section: View Credential Button */}
                <div
                  className="pt-5 mt-4 flex items-center justify-between"
                  style={{ borderTop: "1px solid var(--border)" }}
                >
                  <a
                    href={cert.credentialUrl || "#"}
                    target={
                      cert.credentialUrl && cert.credentialUrl !== "#"
                        ? "_blank"
                        : "_self"
                    }
                    rel={
                      cert.credentialUrl && cert.credentialUrl !== "#"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    onClick={(e) => {
                      if (!cert.credentialUrl || cert.credentialUrl === "#") {
                        e.preventDefault();
                      }
                    }}
                    className="group/btn inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl transition-all duration-300 w-full justify-center"
                    style={{
                      background: cert.featured
                        ? "var(--accent)"
                        : "var(--surface-raised)",
                      color: cert.featured ? "white" : "var(--text-primary)",
                      border: cert.featured ? "none" : "1px solid var(--border)",
                    }}
                    aria-label={`View credential for ${cert.title}`}
                  >
                    <span>View Credential</span>
                    <ExternalLink className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
                  </a>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
