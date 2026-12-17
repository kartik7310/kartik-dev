import { HomeMark, MobileTabs } from "@/components/layout/MobileTabs";
import {
  ThemeProvider,
  ThemeToggle,
} from "@/components/providers/ThemeProvider";
import Link from "next/link";
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import { resumeUrl } from "@/data/socials";
import "./globals.css";
import "./portfolio.css";

const inter = Inter({ subsets: ["latin"] });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--mono" });
export const viewport: Viewport = { viewportFit: "cover" };
export const metadata: Metadata = {
  title: "Kartik Lathiyan | Full Stack & Agentic AI Engineer",
  description:
    "Backend-first engineering projects, real-time systems and low-latency APIs by Kartik Lathiyan.",
  openGraph: { url: "https://kartikdev.site", type: "website" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.className} ${mono.variable}`}
    >
      <body className="folio antialiased">
        <ThemeProvider>
          <header className="mast">
            <div className="wrap">
              <HomeMark />
              <nav>
                {["Work", "Experience", "Stack", "About", "Contact"].map(
                  (label) => (
                    <Link key={label} href={`/#${label.toLowerCase()}`}>
                      {label}
                    </Link>
                  ),
                )}
              </nav>
              <div className="navTools">
                <ThemeToggle />
                <a
                  className="action"
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Resume <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </header>
          <main>{children}</main>
          <MobileTabs />
        </ThemeProvider>
      </body>
    </html>
  );
}
