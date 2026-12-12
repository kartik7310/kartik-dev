"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const dark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      disabled={!mounted}
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="grid size-9 cursor-pointer place-items-center rounded-sm border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]"
      aria-label={mounted && dark ? "Switch to light theme" : "Switch to dark theme"}
    >
      {mounted && (dark ? <Sun size={16} /> : <Moon size={16} />)}
    </button>
  );
}
