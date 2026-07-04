"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, Heart } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { socials } from "@/data/socials";

const iconMap: Record<string, React.ElementType> = {
  Github: GithubIcon,
  Linkedin: LinkedinIcon,
  Mail,
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t py-12"
      style={{ borderColor: "var(--border)", background: "var(--bg)" }}
    >
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Left — Branding */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center font-display font-bold text-xs text-white"
                style={{ background: "var(--accent)" }}
              >
                K
              </div>
              <span className="font-display font-semibold text-sm" style={{ color: "var(--text-primary)" }}>
                Kartik Lathiyan
              </span>
            </div>
            <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>
              Full Stack Developer · Backend Engineer
            </p>
          </div>

          {/* Center — Built with */}
          <div
            className="flex items-center gap-1.5 text-xs"
            style={{ color: "var(--text-tertiary)" }}
          >
            <span>Built with</span>
            <Heart className="w-3 h-3 text-red-400 fill-red-400" />
            <span>using Next.js · TypeScript · Tailwind · Framer Motion</span>
          </div>

          {/* Right — Socials */}
          <div className="flex items-center gap-3">
            {socials.map((social) => {
              const Icon = iconMap[social.icon];
              return (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target={social.url.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                  style={{
                    background: "var(--surface-raised)",
                    border: "1px solid var(--border)",
                    color: "var(--text-secondary)",
                  }}
                  aria-label={social.name}
                >
                  {Icon && <Icon className="w-3.5 h-3.5" />}
                </motion.a>
              );
            })}
          </div>
        </div>

        <div className="mt-8 pt-6 text-center text-xs" style={{ borderTop: "1px solid var(--border)", color: "var(--text-tertiary)" }}>
          © {year} Kartik Lathiyan. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
