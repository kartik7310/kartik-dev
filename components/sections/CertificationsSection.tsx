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
      case "oracle":
        return {
          bg: "rgba(220,38,38,0.12)",
          text: "#f87171",
          border: "rgba(220,38,38,0.25)",
          icon: Building2,
        };
      case "hackathon":
        return {
          bg: "rgba(236,72,153,0.12)",
          text: "#f472b6",
          border: "rgba(236,72,153,0.25)",
          icon: Award,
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

        {/* Responsive Grid: 1 col mobile, 2 col tablet, 3/4 col desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {certifications.map((cert, i) => (
            <ScrollReveal key={cert.id} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className={cn(
                  "group p-4 rounded-3xl card-glass card-glass-hover flex flex-col justify-between h-full relative overflow-hidden transition-all duration-300",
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

                {/* Certificate Image */}
                {cert.image && (
                  <div className="relative w-full aspect-[1.414/1] mb-4 rounded-xl overflow-hidden group/img border border-[var(--border)] shrink-0 z-10 bg-white/5">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover/img:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                  </div>
                )}

                {/* Top Section: Provider Logo + Optional Featured Badge */}
                <div className="z-10 relative flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-3 mb-4">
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
                    className="font-display font-bold text-base group-hover:text-accent transition-colors leading-snug"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {cert.title}
                  </h3>
                </div>

                {/* Full Card Link */}
                {cert.credentialUrl && cert.credentialUrl !== "#" && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 z-20"
                    aria-label={`View credential for ${cert.title}`}
                  />
                )}
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
