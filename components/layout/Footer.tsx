import { socials } from "@/data/socials";

export function Footer() {
  return (
    <footer className="py-8">
      <div className="section-container flex flex-wrap items-center justify-between gap-4 text-sm">
        <p className="text-[var(--text-secondary)]">© {new Date().getFullYear()} Kartik Lathiyan</p>
        <ul className="flex flex-wrap gap-5">
          {socials.map(({ name, url }) => (
            <li key={name}><a href={url} className="text-link">{name}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
