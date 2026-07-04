import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { achievements } from "@/data/achievements";

export function generateStaticParams() {
  return achievements.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const achievement = achievements.find((a) => a.slug === slug);
  if (!achievement) return {};
  return {
    title: `${achievement.title} — Achievements | Kartik Lathiyan`,
    description: achievement.description,
  };
}

export default async function AchievementPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const achievement = achievements.find((a) => a.slug === slug);
  if (!achievement) notFound();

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
          <span className="text-xs font-semibold tracking-wider uppercase mb-4 block capitalize" style={{ color: "var(--accent)" }}>
            {achievement.category}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-6 tracking-tight max-w-3xl" style={{ color: "var(--text-primary)" }}>
            {achievement.title}
          </h1>
          {achievement.date && (
            <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>{achievement.date}</p>
          )}
        </div>
      </div>

      <div className="section-container max-w-4xl">
        <section className="mb-12">
          <h2 className="font-display text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>Details</h2>
          <p className="text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>{achievement.description}</p>
        </section>

        {achievement.link && (
          <a href={achievement.link} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex mb-12">
            <ExternalLink className="w-4 h-4" /> View →
          </a>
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
