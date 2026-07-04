import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ExternalLink, CheckCircle2 } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} — Kartik Lathiyan`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const idx = projects.indexOf(project);
  const prev = idx > 0 ? projects[idx - 1] : null;
  const next = idx < projects.length - 1 ? projects[idx + 1] : null;

  const related = projects
    .filter((p) => p.slug !== project.slug && p.category === project.category)
    .slice(0, 2);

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
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>

          <div className="flex flex-wrap gap-2 mb-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold capitalize"
              style={{ background: "var(--accent-dim)", color: "var(--accent)" }}>
              {project.category}
            </span>
            <span
              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold capitalize"
              style={{
                background: project.status === "live" ? "rgba(16,185,129,0.1)" : "rgba(99,102,241,0.1)",
                color: project.status === "live" ? "#10b981" : "var(--accent)",
              }}
            >
              {project.status}
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 tracking-tight max-w-4xl"
            style={{ color: "var(--text-primary)" }}>
            {project.title}
          </h1>

          <p className="text-lg max-w-2xl mb-8" style={{ color: "var(--text-secondary)" }}>
            {project.description}
          </p>

          <div className="flex flex-wrap gap-3">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm py-2">
                <GithubIcon className="w-4 h-4" /> View Code
              </a>
            )}
            {project.link && project.link !== project.github && (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm py-2">
                <ExternalLink className="w-4 h-4" /> Live Demo
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Image gallery */}
      {project.images.length > 0 && (
        <div className="section-container mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.images.slice(0, 6).map((img, i) => (
              <div key={i} className="relative aspect-video rounded-2xl overflow-hidden"
                style={{ border: "1px solid var(--border)" }}>
                <Image src={img} alt={`${project.title} screenshot ${i + 1}`} fill
                  className="object-cover object-top hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="section-container max-w-4xl">
        {/* Overview */}
        <section className="mb-12">
          <h2 className="font-display text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>Project Overview</h2>
          <div className="space-y-4">
            {project.fullDescription.map((para, i) => (
              <p key={i} className="text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>{para}</p>
            ))}
          </div>
        </section>

        {/* Architecture */}
        {project.architecture && (
          <section className="mb-12">
            <h2 className="font-display text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>Architecture</h2>
            <div className="p-6 rounded-2xl" style={{ background: "var(--surface-raised)", border: "1px solid var(--border)" }}>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{project.architecture}</p>
            </div>
          </section>
        )}

        {/* Challenges */}
        {project.challenges && project.challenges.length > 0 && (
          <section className="mb-12">
            <h2 className="font-display text-2xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>Engineering Challenges</h2>
            <div className="space-y-3">
              {project.challenges.map((c, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl"
                  style={{ background: "rgba(239,68,68,0.04)", border: "1px solid rgba(239,68,68,0.1)" }}>
                  <span className="text-base shrink-0">⚡</span>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{c}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Lessons Learned */}
        {project.lessonsLearned && project.lessonsLearned.length > 0 && (
          <section className="mb-12">
            <h2 className="font-display text-2xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>Lessons Learned</h2>
            <div className="space-y-3">
              {project.lessonsLearned.map((l, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "var(--accent)" }} />
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{l}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tech Stack */}
        <section className="mb-16">
          <h2 className="font-display text-2xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="tech-badge text-sm px-4 py-2">{t}</span>
            ))}
          </div>
        </section>

        {/* Related Projects */}
        {related.length > 0 && (
          <section className="mb-16">
            <h2 className="font-display text-2xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>Related Projects</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {related.map((rel) => (
                <Link key={rel.slug} href={`/projects/${rel.slug}`}
                  className="p-5 rounded-2xl card-glass card-glass-hover block">
                  <h3 className="font-display font-semibold text-sm mb-2" style={{ color: "var(--text-primary)" }}>{rel.title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>{rel.description.slice(0, 80)}...</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Prev/Next */}
        <div className="flex justify-between pt-8" style={{ borderTop: "1px solid var(--border)" }}>
          {prev ? (
            <Link href={`/projects/${prev.slug}`}
              className="flex items-center gap-2 text-sm hover:text-accent transition-colors"
              style={{ color: "var(--text-secondary)" }}>
              <ArrowLeft className="w-4 h-4" /><span>Previous Project</span>
            </Link>
          ) : <div />}
          {next ? (
            <Link href={`/projects/${next.slug}`}
              className="flex items-center gap-2 text-sm hover:text-accent transition-colors"
              style={{ color: "var(--text-secondary)" }}>
              <span>Next Project</span><ArrowRight className="w-4 h-4" />
            </Link>
          ) : <div />}
        </div>
      </div>
    </div>
  );
}
