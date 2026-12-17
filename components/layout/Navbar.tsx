"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { Briefcase, FolderOpen, House, Mail, UserRound } from "lucide-react";

import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { resumeUrl } from "@/data/socials";

const tabs = [
  { id: "hero", label: "Home", icon: House },
  { id: "about", label: "About", icon: UserRound },
  { id: "projects", label: "Projects", icon: FolderOpen },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "contact", label: "Contact", icon: Mail },
];

const aboutSections = ["about", "skills", "education", "certifications", "achievements"];

function subscribeToFragment(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

const getFragment = () => window.location.hash.slice(1);
const getServerFragment = () => "";

export function Navbar() {
  const pathname = usePathname();
  const fragment = useSyncExternalStore(subscribeToFragment, getFragment, getServerFragment);
  const section = pathname === "/" ? fragment : pathname.split("/")[1];
  const activeTab = aboutSections.includes(section)
    ? "about"
    : tabs.find(({ id }) => id === section)?.id ?? (pathname === "/" ? "hero" : undefined);

  return (
    <>
      <header className="site-header sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]">
        <div className="section-container flex items-center justify-between gap-3 py-3">
          <a href={pathname === "/" ? "#hero" : "/"} className="font-display text-xl">Kartik Lathiyan</a>
          <div className="flex items-center gap-2 text-sm md:gap-5">
            <nav aria-label="Main navigation" className="hidden items-center gap-5 text-[var(--text-secondary)] md:flex">
              {tabs.slice(1).map(({ id, label }) => (
                <a key={id} href={`/#${id}`} className="hover:underline">{label}</a>
              ))}
              <a className="hover:underline" href={resumeUrl}>Résumé</a>
            </nav>
       
            <ThemeToggle />
          </div>
        </div>
      </header>

      <nav aria-label="Mobile navigation" className="mobile-tabs md:hidden">
        {tabs.map(({ id, label, icon: Icon }) => (
          <a
            key={id}
            href={`/#${id}`}
            aria-current={activeTab === id ? "location" : undefined}
            className="mobile-tab"
          >
            <span className="mobile-tab-icon">
              <Icon aria-hidden="true" size={21} strokeWidth={1.75} />
            </span>
            <span>{label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
