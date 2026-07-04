import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { projects } from "@/data/projects";

// Flatten all skills from all categories for lookup
const allSkills = skillCategories.flatMap((cat) =>
  cat.skills.map((s) => ({ ...s, category: cat.title, categorySlug: cat.slug, categoryColor: cat.color }))
);

export function generateStaticParams() {
  return allSkills.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const skill = allSkills.find((s) => s.slug === slug);
  if (!skill) return {};
  return {
    title: `${skill.name} — Skills | Kartik Lathiyan`,
    description: skill.description ?? `Kartik Lathiyan's experience with ${skill.name}.`,
  };
}

const levelLabel: Record<string, string> = {
  beginner: "Beginner (0–25%)",
  intermediate: "Intermediate (55%)",
  advanced: "Advanced (78%)",
  expert: "Expert (95%+)",
};

const levelWidth: Record<string, string> = {
  beginner: "25%",
  intermediate: "55%",
  advanced: "78%",
  expert: "95%",
};

export default async function SkillPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const skill = allSkills.find((s) => s.slug === slug);
  if (!skill) notFound();

  const relatedProjects = skill.projects
    ? projects.filter((p) => skill.projects!.includes(p.slug))
    : [];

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
          <span className="text-xs font-semibold tracking-wider uppercase mb-4 block" style={{ color: "var(--accent)" }}>
            {skill.category}
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold mb-4 tracking-tight" style={{ color: "var(--text-primary)" }}>
            {skill.name}
          </h1>
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium capitalize px-3 py-1 rounded-full"
              style={{ background: "var(--accent-dim)", color: "var(--accent)" }}>
              {skill.level}
            </span>
          </div>
        </div>
      </div>

      <div className="section-container max-w-4xl">
        {/* Experience Level */}
        <section className="mb-12">
          <h2 className="font-display text-2xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>Experience Level</h2>
          <div className="p-6 rounded-2xl card-glass">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold capitalize" style={{ color: "var(--text-primary)" }}>{skill.level}</span>
              <span className="text-xs" style={{ color: "var(--text-tertiary)" }}>{levelLabel[skill.level]}</span>
            </div>
            <div className="skill-level-bar">
              <div className="skill-level-fill" style={{ width: levelWidth[skill.level] }} />
            </div>
          </div>
        </section>

        {/* Description */}
        {skill.description && (
          <section className="mb-12">
            <h2 className="font-display text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>Overview</h2>
            <p className="text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>{skill.description}</p>
          </section>
        )}

        {/* Projects where used */}
        {relatedProjects.length > 0 && (
          <section className="mb-12">
            <h2 className="font-display text-2xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>Used In Projects</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {relatedProjects.map((project) => (
                <Link key={project.slug} href={`/projects/${project.slug}`}
                  className="p-5 rounded-2xl card-glass card-glass-hover block">
                  <h3 className="font-display font-semibold text-sm mb-2" style={{ color: "var(--text-primary)" }}>{project.title}</h3>
                  <p className="text-xs" style={{ color: "var(--text-secondary)" }}>{project.description.slice(0, 80)}...</p>
                </Link>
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
