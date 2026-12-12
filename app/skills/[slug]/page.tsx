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

export default async function SkillPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const skill = allSkills.find((s) => s.slug === slug);
  if (!skill) notFound();

  const relatedProjects = skill.projects
    ? projects.filter((p) => skill.projects!.includes(p.slug))
    : [];

  return (
    <div className="min-h-screen pb-16" style={{ background: "var(--bg)" }}>
      {/* Hero */}
      <div className="detail-heading mb-10 py-10 sm:py-14">
        <div className="section-container relative z-10">
          <Link href="/" className="inline-flex items-center gap-2 text-sm mb-8 hover:underline transition-colors"
            style={{ color: "var(--text-secondary)" }}>
            <ArrowLeft className="w-4 h-4" /> Back to portfolio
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
                  className="p-5 rounded-sm card card-hover block">
                  <h3 className="font-display font-semibold text-sm mb-2" style={{ color: "var(--text-primary)" }}>{project.title}</h3>
                  <p className="text-xs" style={{ color: "var(--text-secondary)" }}>{project.description.slice(0, 80)}...</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="pt-8" style={{ borderTop: "1px solid var(--border)" }}>
          <Link href="/" className="flex items-center gap-2 text-sm hover:underline transition-colors"
            style={{ color: "var(--text-secondary)" }}>
            <ArrowLeft className="w-4 h-4" /> Back to portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
