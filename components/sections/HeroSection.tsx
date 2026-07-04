"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Mail, FileText, ArrowDown, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { useMousePosition } from "@/hooks/useMousePosition";
import { resumeUrl } from "@/data/socials";

const roles = [
  "Full Stack Developer",
  "Backend Engineer",
  "API Architect",
  "Cloud & DevOps",
];

function TypingText({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let timeout: NodeJS.Timeout;

    if (!deleting && displayed.length < word.length) {
      timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === word.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, index, words]);

  return (
    <span>
      {displayed}
      <span className="animate-blink" style={{ color: "var(--accent)" }}>|</span>
    </span>
  );
}

function FloatingBlob({ x, y, size, color, delay }: { x: string; y: string; size: string; color: string; delay: number }) {
  return (
    <div
      className="absolute rounded-full blur-3xl animate-float opacity-60 pointer-events-none"
      style={{
        left: x,
        top: y,
        width: size,
        height: size,
        background: color,
        animationDelay: `${delay}s`,
      }}
    />
  );
}

function Particle({ delay, left }: { delay: number; left: string }) {
  return (
    <motion.div
      className="absolute w-1 h-1 rounded-full pointer-events-none"
      style={{ left, bottom: 0, background: "var(--accent)", opacity: 0.6 }}
      animate={{
        y: [-80, -160],
        opacity: [0, 0.6, 0],
        scale: [0, 1, 0],
      }}
      transition={{
        duration: 3,
        delay,
        repeat: Infinity,
        ease: "easeOut",
      }}
    />
  );
}

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export function HeroSection() {
  const mouse = useMousePosition();
  const heroRef = useRef<HTMLElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setParallax({
      x: (mouse.x - cx) / rect.width,
      y: (mouse.y - cy) / rect.height,
    });
  }, [mouse]);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Animated background blobs */}
      <FloatingBlob x="5%" y="15%" size="500px" color="rgba(99,102,241,0.08)" delay={0} />
      <FloatingBlob x="60%" y="5%" size="400px" color="rgba(168,85,247,0.06)" delay={2} />
      <FloatingBlob x="75%" y="55%" size="350px" color="rgba(99,102,241,0.05)" delay={4} />
      <FloatingBlob x="20%" y="65%" size="300px" color="rgba(139,92,246,0.06)" delay={1} />

      {/* Particles */}
      {[...Array(8)].map((_, i) => (
        <Particle key={i} delay={i * 0.7} left={`${10 + i * 11}%`} />
      ))}

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(var(--accent) 1px, transparent 1px), linear-gradient(90deg, var(--accent) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Mouse parallax layer */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          x: parallax.x * -20,
          y: parallax.y * -20,
        }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
      >
        <div
          className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full blur-3xl opacity-10"
          style={{ background: "radial-gradient(circle, var(--accent), transparent)" }}
        />
      </motion.div>

      <div className="section-container relative z-10 w-full py-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="text-center"
          >
            {/* Available badge */}
            <motion.div variants={itemVariants} className="flex justify-center mb-8">
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase"
                style={{
                  background: "var(--accent-dim)",
                  border: "1px solid rgba(99,102,241,0.3)",
                  color: "var(--accent)",
                }}
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: "var(--accent)" }} />
                  <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: "var(--accent)" }} />
                </span>
                Available for opportunities
              </div>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="font-display text-5xl sm:text-6xl lg:text-8xl font-bold leading-[0.9] tracking-tight mb-6"
              style={{ color: "var(--text-primary)" }}
            >
              Kartik
              <br />
              <span className="text-gradient">Lathiyan</span>
            </motion.h1>

            {/* Typing role */}
            <motion.div
              variants={itemVariants}
              className="text-xl sm:text-2xl font-medium mb-6 h-8"
              style={{ color: "var(--text-secondary)" }}
            >
              <TypingText words={roles} />
            </motion.div>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-10"
              style={{ color: "var(--text-secondary)" }}
            >
              Building scalable backend systems, modern web applications, and
              production-ready software that solves real engineering challenges.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            >
              <button onClick={scrollToProjects} className="btn-primary text-sm w-full sm:w-auto">
                <Sparkles className="w-4 h-4" />
                View My Projects
              </button>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm w-full sm:w-auto"
              >
                <FileText className="w-4 h-4" />
                Download Resume
              </a>
              <button onClick={scrollToContact} className="btn-secondary text-sm w-full sm:w-auto">
                <Mail className="w-4 h-4" />
                Contact Me
              </button>
            </motion.div>

            {/* Social links */}
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center gap-4 mb-16"
            >
              {[
                { href: "https://github.com/kartik7310", icon: GithubIcon, label: "GitHub" },
                { href: "https://www.linkedin.com/in/kartik-lathiyan-665b712a1/", icon: LinkedinIcon, label: "LinkedIn" },
                { href: "mailto:lathiyankartik@gmail.com", icon: Mail, label: "Email" },
              ].map(({ href, icon: Icon, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 rounded-xl flex items-center justify-center transition-all"
                  style={{
                    background: "var(--surface-raised)",
                    border: "1px solid var(--border-strong)",
                    color: "var(--text-secondary)",
                  }}
                  aria-label={label}
                >
                  <Icon className="w-4.5 h-4.5" style={{ width: "1.1rem", height: "1.1rem" }} />
                </motion.a>
              ))}
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col items-center gap-2"
              style={{ color: "var(--text-tertiary)" }}
            >
              <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDown className="w-4 h-4" />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
