"use client";

import { Sun, Moon } from "lucide-react";
import { useTheme, ThemeProvider as NextThemesProvider } from "next-themes";
import { type ReactNode } from "react";

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}

export function ThemeToggle() {
  const { setTheme } = useTheme();
  return (
    <button
      className="themeSwitch"
      type="button"
      onClick={() =>
        setTheme(
          document.documentElement.classList.contains("dark")
            ? "light"
            : "dark",
        )
      }
    >
      <span className="hidden dark:block">
        <Sun size={18} />
        <span className="sr-only">Switch to light theme</span>
      </span>
      <span className="block dark:hidden">
        <Moon size={18} />
        <span className="sr-only">Switch to dark theme</span>
      </span>
    </button>
  );
}
