import Link from "next/link";
import { experiences } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section id="experience">
      <div className="section-container">
        <h2 className="mb-8 font-display text-4xl sm:text-5xl">Experience</h2>
        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {experiences.map((experience) => (
            <article key={experience.id} className="grid gap-3 py-7 sm:grid-cols-[1fr_2fr] sm:gap-12">
              <div className="text-sm text-[var(--text-secondary)]">
                <p>{experience.duration}</p>
                <p>{experience.location}</p>
              </div>
              <div>
                <h3 className="font-display text-2xl">
                  <Link className="hover:underline" href={`/experience/${experience.slug}`}>{experience.company}</Link>
                </h3>
                <p className="mt-1 font-medium">{experience.role}</p>
                <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-[var(--text-secondary)]">
                  {experience.highlights.slice(0, 3).map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
                <Link className="text-link mt-4 inline-block text-sm" href={`/experience/${experience.slug}`}>Role details <span aria-hidden="true">→</span></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
