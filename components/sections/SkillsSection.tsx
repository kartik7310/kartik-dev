import Link from "next/link";
import { skillCategories } from "@/data/skills";

export function SkillsSection() {
  return (
    <section id="skills">
      <div className="section-container">
        <h2 className="mb-8 font-display text-4xl sm:text-5xl">Tools I use</h2>
        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {skillCategories.map((category) => (
            <div key={category.slug} className="grid gap-2 py-4 sm:grid-cols-[1fr_2fr] sm:gap-12">
              <h3 className="font-display text-xl">{category.title}</h3>
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                {category.skills.map((skill) => (
                  <li key={skill.slug}><Link className="text-link" href={`/skills/${skill.slug}`}>{skill.name}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
