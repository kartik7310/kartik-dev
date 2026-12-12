"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, CheckCircle2, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { resumeUrl } from "@/data/socials";
import { FileText } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormData>({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus("error");
      setError("Please fill in all required fields.");
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("https://formsubmit.co/ajax/lathiyankartik@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: `Subject: ${form.subject}\n\n${form.message}`,
          _subject: `Portfolio Inquiry — ${form.name}`,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success === "true") {
        setStatus("success");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        throw new Error(data.message || "Something went wrong.");
      }
    } catch (err: unknown) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Failed to send. Please try again.");
    }
  };

  return (
    <section id="contact" className="py-28" style={{ background: "var(--bg-secondary)" }}>
      <div className="section-container">
        <div className="mb-8">
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-4" style={{ color: "var(--text-primary)" }}>
            Contact
          </h2>
          <p className="text-base max-w-xl" style={{ color: "var(--text-secondary)" }}>
            For roles, freelance work, or questions about a project, email me or use the form below.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start max-w-5xl mx-auto">
          {/* Left — Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Availability card */}
            {/* Contact details */}
            {[
              { icon: Mail, label: "Email", value: "lathiyankartik@gmail.com", href: "mailto:lathiyankartik@gmail.com" },
              { icon: GithubIcon, label: "GitHub", value: "github.com/kartik7310", href: "https://github.com/kartik7310" },
              { icon: LinkedinIcon, label: "LinkedIn", value: "kartik-lathiyan", href: "https://www.linkedin.com/in/kartik-lathiyan-665b712a1/" },
              { icon: MapPin, label: "Location", value: "India", href: undefined },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-center gap-4 p-4 rounded-sm card">
                <div className="w-9 h-9 rounded-sm flex items-center justify-center shrink-0" style={{ background: "var(--accent-dim)" }}>
                  <Icon className="w-4 h-4" style={{ color: "var(--accent)" }} />
                </div>
                <div>
                  <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="text-sm font-medium hover:text-accent transition-colors"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Resume */}
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full justify-center"
            >
              <FileText className="w-4 h-4" />
              Download Resume
            </a>
          </div>

          {/* Right — Form */}
          <div className="lg:col-span-3">
            <div className="p-8 rounded-sm card">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-16 text-center gap-4"
                  >
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mb-2"
                      style={{ background: "rgba(16,185,129,0.1)" }}>
                      <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                    </div>
                    <h3 className="font-display font-bold text-xl" style={{ color: "var(--text-primary)" }}>Message Sent!</h3>
                    <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                      Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setStatus("idle")}
                      className="text-sm font-medium hover:underline cursor-pointer mt-2"
                      style={{ color: "var(--accent)" }}
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold mb-2" style={{ color: "var(--text-secondary)" }}>
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          className="w-full px-4 py-3 rounded-sm text-sm transition-all outline-none"
                          style={{
                            background: "var(--surface-raised)",
                            border: "1px solid var(--border)",
                            color: "var(--text-primary)",
                          }}
                          onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                          onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-2" style={{ color: "var(--text-secondary)" }}>
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          className="w-full px-4 py-3 rounded-sm text-sm transition-all outline-none"
                          style={{
                            background: "var(--surface-raised)",
                            border: "1px solid var(--border)",
                            color: "var(--text-primary)",
                          }}
                          onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                          onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-2" style={{ color: "var(--text-secondary)" }}>
                        Subject
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="Job opportunity / Freelance project / Just saying hi"
                        className="w-full px-4 py-3 rounded-sm text-sm transition-all outline-none"
                        style={{
                          background: "var(--surface-raised)",
                          border: "1px solid var(--border)",
                          color: "var(--text-primary)",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                        onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-2" style={{ color: "var(--text-secondary)" }}>
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Tell me about your project or opportunity..."
                        className="w-full px-4 py-3 rounded-sm text-sm transition-all outline-none resize-none"
                        style={{
                          background: "var(--surface-raised)",
                          border: "1px solid var(--border)",
                          color: "var(--text-primary)",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                        onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                      />
                    </div>

                    {status === "error" && (
                      <div className="p-3 rounded-sm text-xs" style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444" }}>
                        {error}
                      </div>
                    )}

                    <motion.button
                      type="submit"
                      disabled={status === "submitting"}
                      className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {status === "submitting" ? (
                        <>
                          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
