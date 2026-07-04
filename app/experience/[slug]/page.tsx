import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MapPin, Calendar, Briefcase, CheckCircle2, ArrowRight } from "lucide-react";
import { experiences } from "@/data/experience";

export function generateStaticParams() {
  return experiences.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const exp = experiences.find((e) => e.slug === slug);
  if (!exp) return {};
  return {
    title: `${exp.role} at ${exp.company} — Kartik Lathiyan`,
    description: exp.description,
  };
}

export default async function ExperiencePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const exp = experiences.find((e) => e.slug === slug);
  if (!exp) notFound();

  const idx = experiences.indexOf(exp);
  const prev = idx > 0 ? experiences[idx - 1] : null;
  const next = idx < experiences.length - 1 ? experiences[idx + 1] : null;

  return (
    <div className="min-h-screen pt-24 pb-20" style={{ background: "var(--bg)" }}>
      {/* Hero banner */}
      <div className="relative overflow-hidden py-20 mb-16"
        style={{ background: "linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg) 100%)" }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 80% at 50% 0%, var(--accent-dim), transparent)" }} />
        <div className="section-container relative z-10">
          <Link href="/" className="inline-flex items-center gap-2 text-sm mb-8 hover:text-accent transition-colors"
            style={{ color: "var(--text-secondary)" }}>
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-4 capitalize"
            style={{ background: "var(--accent-dim)", color: "var(--accent)" }}>
            <Briefcase className="w-3 h-3" />
            {exp.type}
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 tracking-tight"
            style={{ color: "var(--text-primary)" }}>
            {exp.company}
          </h1>
          <p className="text-xl font-semibold mb-4" style={{ color: "var(--accent)" }}>{exp.role}</p>
          <div className="flex flex-wrap gap-4 text-sm" style={{ color: "var(--text-tertiary)" }}>
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{exp.duration}</span>
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" />{exp.location}</span>
          </div>
        </div>
      </div>

      <div className="section-container max-w-4xl">
        {/* Company Overview */}
        <section className="mb-12">
          <h2 className="font-display text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>Company Overview</h2>
          <p className="text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>{exp.companyDescription}</p>
        </section>

        {/* Role description */}
        <section className="mb-12">
          <h2 className="font-display text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>My Role</h2>
          <p className="text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>{exp.description}</p>
        </section>

        {/* Key Responsibilities */}
        <section className="mb-12">
          <h2 className="font-display text-2xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>Key Responsibilities</h2>
          <div className="space-y-3">
            {exp.responsibilities.map((r, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "var(--accent)" }} />
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{r}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Architecture */}
        {exp.architecture && (
          <section className="mb-12">
            <h2 className="font-display text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>Architecture</h2>
            <div className="p-6 rounded-2xl" style={{ background: "var(--surface-raised)", border: "1px solid var(--border)" }}>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{exp.architecture}</p>
            </div>
          </section>
        )}

        {/* Achievements */}
        {exp.achievements && (
          <section className="mb-12">
            <h2 className="font-display text-2xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>Key Achievements</h2>
            <div className="grid gap-3">
              {exp.achievements.map((a, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl"
                  style={{ background: "var(--accent-dim)", border: "1px solid rgba(99,102,241,0.15)" }}>
                  <span className="text-lg">🏆</span>
                  <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tech stack */}
        <section className="mb-16">
          <h2 className="font-display text-2xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {exp.tech.map((t) => (
              <span key={t} className="tech-badge text-sm px-4 py-2">{t}</span>
            ))}
          </div>
        </section>

        {/* Prev/Next */}
        <div className="flex justify-between pt-8" style={{ borderTop: "1px solid var(--border)" }}>
          {prev ? (
            <Link href={`/experience/${prev.slug}`}
              className="flex items-center gap-2 text-sm hover:text-accent transition-colors"
              style={{ color: "var(--text-secondary)" }}>
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </Link>
          ) : <div />}
          {next ? (
            <Link href={`/experience/${next.slug}`}
              className="flex items-center gap-2 text-sm hover:text-accent transition-colors"
              style={{ color: "var(--text-secondary)" }}>
              <span>Next</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : <div />}
        </div>
      </div>
    </div>
  );
}
