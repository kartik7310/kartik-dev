import Image from "next/image";
import { resumeUrl, socials } from "@/data/socials";
import portrait from "@/public/IMG-20261004-WA0001.jpg.jpeg";

export function HeroSection() {
  return (
    <section id="hero">
      <div className="section-container grid items-center gap-10 sm:grid-cols-[minmax(0,1fr)_minmax(10rem,30%)] lg:gap-20">
        <div>
          <p className="mb-4 text-sm font-medium text-[var(--accent)]">
            Full-stack developer · India
          </p>
          <h1 className="font-display text-[clamp(2.8rem,7vw,5.75rem)] leading-[1.04] tracking-tight">
            Kartik Lathiyan
          </h1>
          <p className="hero-intro mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            I build web apps with React and Node.js. I’m most interested in the backend:
            how an app handles things like booking a time slot, taking a payment, or keeping a chat in sync.
          </p>
          <div className="hero-actions mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#projects" className="btn-primary">View projects <span aria-hidden="true">→</span></a>
            <a href={resumeUrl} className="text-link">Résumé</a>
          </div>
          <ul className="hero-socials mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {socials.map(({ name, url }) => (
              <li key={name}><a href={url} className="text-link">{name}</a></li>
            ))}
          </ul>
        </div>
        <figure className="w-full max-w-64 border border-[var(--border)] bg-[var(--surface)] p-2 sm:justify-self-end">
          <Image
            src={portrait}
            alt="Portrait of Kartik Lathiyan"
            sizes="(min-width: 768px) 256px, 120px"
            className="aspect-[4/5] w-full object-cover object-top"
            preload
          />
        </figure>
      </div>
    </section>
  );
}
