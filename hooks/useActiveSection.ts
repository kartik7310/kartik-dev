"use client";

import { useEffect, useState } from "react";

export function useActiveSection(sectionIds: readonly string[], offset: number, enabled: boolean) {
  const [activeSection, setActiveSection] = useState(sectionIds[0]);

  useEffect(() => {
    if (!enabled) return;

    let frame = 0;
    const sections = sectionIds.map((id) => document.getElementById(id)).reverse();

    function update() {
      frame = 0;
      const active = sections.find((section) => section && section.getBoundingClientRect().top <= offset);
      setActiveSection(active?.id ?? sectionIds[0]);
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [sectionIds, offset, enabled]);

  return activeSection;
}
