import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, GraduationCap, Calendar, CheckCircle2 } from "lucide-react";
import { educations } from "@/data/education";

export function generateStaticParams() {
  return educations.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const edu = educations.find((e) => e.slug === slug);
  if (!edu) return {};
  return {
    title: `${edu.degree} — ${edu.institution} | Kartik Lathiyan`,
    description: edu.description,
  };
}

export default async function EducationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const edu = educations.find((e) => e.slug === slug);
  if (!edu) notFound();

  return (
    <div className="min-h-screen pt-24 pb-20" style={{ background: "var(--bg)" }}>
      {/* Hero */}
      <div className="relative overflow-hidden py-20 mb-16"
        style={{ background: "linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg) 100%)" }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 80% at 50% 0%, var(--accent-dim), transparent)" }} />
        <div className="section-container relative z-10">
          <Link href="/" className="inline-flex items-center gap-2 text-sm mb-8 hover:text-accent transition-colors"
            style={{ color: "var(--text-secondary)" }}>
            <ArrowLeft className="w-4 h-4" /> Back to Portfolio
          </Link>
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap className="w-5 h-5" style={{ color: "var(--accent)" }} />
            <span className="text-xs font-semibold tracking-wider uppercase" style={{ color: "var(--accent)" }}>Education</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-3 tracking-tight" style={{ color: "var(--text-primary)" }}>
            {edu.institution}
          </h1>
          <p className="text-xl font-semibold mb-4" style={{ color: "var(--accent)" }}>
            {edu.degree} — {edu.field}
          </p>
          <div className="flex items-center gap-2 text-sm" style={{ color: "var(--text-tertiary)" }}>
            <Calendar className="w-4 h-4" /> {edu.duration}
          </div>
        </div>
      </div>

      <div className="section-container max-w-4xl">
        <section className="mb-12">
          <h2 className="font-display text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>Overview</h2>
          <p className="text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>{edu.description}</p>
        </section>

        {edu.coursework && (
          <section className="mb-12">
            <h2 className="font-display text-2xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>Coursework</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {edu.coursework.map((c) => (
                <div key={c} className="flex items-center gap-3 p-4 rounded-xl"
                  style={{ background: "var(--surface-raised)", border: "1px solid var(--border)" }}>
                  <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: "var(--accent)" }} />
                  <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{c}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {edu.achievements && (
          <section className="mb-12">
            <h2 className="font-display text-2xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>Highlights</h2>
            <div className="space-y-3">
              {edu.achievements.map((a, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl"
                  style={{ background: "var(--accent-dim)", border: "1px solid rgba(99,102,241,0.15)" }}>
                  <span>🏅</span>
                  <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="pt-8" style={{ borderTop: "1px solid var(--border)" }}>
          <Link href="/" className="flex items-center gap-2 text-sm hover:text-accent transition-colors"
            style={{ color: "var(--text-secondary)" }}>
            <ArrowLeft className="w-4 h-4" /> Back to Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
