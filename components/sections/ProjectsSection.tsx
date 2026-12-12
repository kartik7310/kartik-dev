import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";

export function ProjectsSection() {
  const featured = projects.filter((project) => project.featured);
  const other = projects.filter((project) => !project.featured);

  return (
    <section id="projects">
      <div className="section-container">
        <h2 className="mb-8 font-display text-4xl sm:text-5xl">Selected projects</h2>
        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {featured.map((project) => (
            <article key={project.id} className="grid items-start gap-5 py-7 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-8">
              {project.images[0] && (
                <div className="relative aspect-video overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                  <Image src={project.images[0]} alt={`Screenshot of ${project.title.split(" — ")[0]}`} fill
                    sizes="(min-width: 1152px) 340px, (min-width: 640px) 30vw, 90vw" className="object-contain" />
                </div>
              )}
              <div className={project.images[0] ? undefined : "sm:col-span-2"}>
                <h3 className="font-display text-2xl leading-tight">
                  <Link className="hover:underline" href={`/projects/${project.slug}`}>{project.title}</Link>
                </h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">{project.description}</p>
                <p className="mt-3 text-sm text-[var(--text-tertiary)]">{project.tech.slice(0, 5).join(" · ")}</p>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  <li><Link className="text-link" href={`/projects/${project.slug}`}>Project details</Link></li>
                  {project.github && <li><a className="text-link" href={project.github}>Source code</a></li>}
                  {project.link && <li><a className="text-link" href={project.link}>Visit project</a></li>}
                </ul>
              </div>
            </article>
          ))}
        </div>
        {other.length > 0 && (
          <div className="mt-10">
            <h3 className="mb-3 font-display text-2xl">More projects</h3>
            <ul className="divide-y divide-[var(--border)]">
              {other.map((project) => (
                <li key={project.id} className="py-3">
                  <Link className="text-link" href={`/projects/${project.slug}`}>{project.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
