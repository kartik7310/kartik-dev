"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, FileText } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useActiveSection } from "@/hooks/useActiveSection";
import { navItems, resumeUrl } from "@/data/socials";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const sectionIds = navItems.map((item) => item.sectionId);
  const activeSection = useActiveSection(sectionIds, 80);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setIsMobileOpen(false);
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "py-3"
            : "py-5"
        )}
      >
        <div
          className={cn(
            "section-container transition-all duration-300",
          )}
        >
          <div
            className={cn(
              "flex items-center justify-between px-4 md:px-6 rounded-2xl transition-all duration-300",
              isScrolled
                ? "py-3 card-glass"
                : "py-0"
            )}
          >
            {/* Logo */}
            <button
              onClick={() => scrollToSection("hero")}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center font-display font-bold text-sm text-white"
                style={{ background: "var(--accent)" }}>
                K
              </div>
              <span className="font-display font-semibold text-sm hidden sm:block"
                style={{ color: "var(--text-primary)" }}>
                Kartik
              </span>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.sectionId}
                  onClick={() => scrollToSection(item.sectionId)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer",
                    activeSection === item.sectionId
                      ? "text-accent"
                      : "hover:text-accent"
                  )}
                  style={{
                    color: activeSection === item.sectionId ? "var(--accent)" : "var(--text-secondary)",
                    background: activeSection === item.sectionId ? "var(--accent-dim)" : "transparent",
                  }}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex btn-primary text-xs py-2 px-4"
              >
                <FileText className="w-3.5 h-3.5" />
                Resume
              </a>
              {/* Mobile hamburger */}
              <button
                className="lg:hidden p-2 rounded-lg transition-colors cursor-pointer"
                style={{ color: "var(--text-secondary)" }}
                onClick={() => setIsMobileOpen(!isMobileOpen)}
              >
                {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden"
            style={{ background: "var(--bg)" }}
          >
            <div className="flex flex-col h-full pt-24 pb-8 px-6">
              <nav className="flex flex-col gap-2 flex-1">
                {navItems.map((item, i) => (
                  <motion.button
                    key={item.sectionId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => scrollToSection(item.sectionId)}
                    className={cn(
                      "text-left px-4 py-3 rounded-xl text-lg font-medium transition-all cursor-pointer",
                      activeSection === item.sectionId
                        ? "text-accent bg-accent-dim"
                        : ""
                    )}
                    style={{
                      color: activeSection === item.sectionId ? "var(--accent)" : "var(--text-secondary)",
                      background: activeSection === item.sectionId ? "var(--accent-dim)" : "transparent",
                    }}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </nav>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full justify-center"
                onClick={() => setIsMobileOpen(false)}
              >
                <FileText className="w-4 h-4" />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
