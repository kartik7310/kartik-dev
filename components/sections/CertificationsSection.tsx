import Image from "next/image";
import { certifications } from "@/data/certifications";

export function CertificationsSection() {
  return (
    <section id="certifications">
      <div className="section-container">
        <h2 className="mb-8 font-display text-4xl sm:text-5xl">Certifications</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <article key={cert.id} className="card flex flex-col p-4">
              {cert.image && (
                <div className="relative mb-4 aspect-[1.414/1] border border-[var(--border)] bg-[var(--bg-secondary)]">
                  <Image src={cert.image} alt={`${cert.title} certificate`} fill className="object-contain"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 90vw" />
                </div>
              )}
              <p className="text-sm text-[var(--text-secondary)]">{cert.provider}</p>
              <h3 className="mb-2 mt-1 font-display text-xl leading-tight">{cert.title}</h3>
              {cert.credentialUrl && cert.credentialUrl !== "#" && (
                <a className="text-link mt-auto self-start text-sm" href={cert.credentialUrl}>
                  View credential<span className="sr-only"> for {cert.title}</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
