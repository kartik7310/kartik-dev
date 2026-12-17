"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore, useEffect, type ReactNode } from "react";
import { FolderOpen, House, Mail, UserRound } from "lucide-react";

const tabs = [
  { id: "top", label: "Home", icon: House },
  { id: "work", label: "Work", icon: FolderOpen },
  { id: "about", label: "About", icon: UserRound },
  { id: "contact", label: "Contact", icon: Mail },
];

const detailTabs: Record<string, string> = {
  projects: "work",
  experience: "work",
  skills: "about",
  education: "about",
  achievements: "about",
};

function subscribe(notify: () => void) {
  window.addEventListener("hashchange", notify);
  window.addEventListener("popstate", notify);
  return () => {
    window.removeEventListener("hashchange", notify);
    window.removeEventListener("popstate", notify);
  };
}

function useSelectedTab() {
  return useSyncExternalStore(
    subscribe,
    () =>
      window.location.hash === "#experience"
        ? "work"
        : window.location.hash === "#stack"
          ? "about"
          : (tabs.find((tab) => "#" + tab.id === window.location.hash)?.id ??
            "top"),
    () => "top",
  );
}

export function HomePanels({ children }: { children: ReactNode }) {
  const selected = useSelectedTab();
  useEffect(() => {
    if (
      window.matchMedia(
        "(max-width: 800px), (max-height: 500px) and (pointer: coarse)",
      ).matches
    ) {
      if (
        window.location.hash === "#experience" ||
        window.location.hash === "#stack"
      ) {
        document
          .getElementById(window.location.hash.slice(1))
          ?.scrollIntoView({ behavior: "instant" });
      } else window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [selected]);
  return (
    <div className="wrap home" id="top" data-panel={selected}>
      {children}
    </div>
  );
}

export function HomeMark() {
  const home = usePathname() === "/";
  const logo = (
    <>
      KL<span>.</span>
    </>
  );
  return home ? (
    <a className="mark" aria-label="Kartik Lathiyan home" href="#top">
      {logo}
    </a>
  ) : (
    <Link className="mark" aria-label="Kartik Lathiyan home" href="/#top">
      {logo}
    </Link>
  );
}

export function MobileTabs() {
  const pathname = usePathname();
  const section = useSelectedTab();
  const active =
    pathname === "/" ? section : detailTabs[pathname.split("/")[1]];
  const TabLink = pathname === "/" ? "a" : Link;
  return (
    <nav aria-label="Mobile navigation" className="mobile-tabs">
      {tabs.map(({ id, label, icon: Icon }) => (
        <TabLink
          key={id}
          href={`${pathname === "/" ? "" : "/"}#${id}`}
          aria-current={active === id ? "location" : undefined}

          className="mobile-tab"
        >
          <span className="mobile-tab-icon">
            <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
          </span>
          <span>{label}</span>
        </TabLink>
      ))}
    </nav>
  );
}
