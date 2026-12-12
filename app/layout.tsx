import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const viewport: Viewport = { viewportFit: "cover" };

export const metadata: Metadata = {
  title: "Kartik Lathiyan | Full-stack developer",
  description:
    "Projects and internship experience in web development, with a focus on Node.js APIs and React.",
  keywords: [
    "Kartik Lathiyan",
    "Full Stack Developer",
    "Backend Engineer",
    "Node.js",
    "React",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "Docker",
    "AWS",
    "Software Engineer",
  ],
  authors: [{ name: "Kartik Lathiyan" }],
  creator: "Kartik Lathiyan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kartiklathiyan.dev",
    title: "Kartik Lathiyan | Full-stack developer",
    description:
      "Projects and internship experience in web development, with a focus on Node.js APIs and React.",
    siteName: "Kartik Lathiyan Portfolio",
    images: [
      {
        url: "https://ik.imagekit.io/pnx8qq7nj/image.png",
        width: 1200,
        height: 630,
        alt: "Kartik Lathiyan — Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kartik Lathiyan | Full-stack developer",
    description:
      "Projects and internship experience in web development, with a focus on Node.js APIs and React.",
    images: ["https://ik.imagekit.io/pnx8qq7nj/image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider>
          <div className="site-shell relative min-h-screen">
            <Navbar />
            <main>{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
