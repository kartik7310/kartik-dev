import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kartik Lathiyan — Full Stack Developer | Backend Engineer",
  description:
    "Portfolio of Kartik Lathiyan — a passionate Full Stack Developer specializing in Node.js, Express, PostgreSQL, Redis, Docker, AWS, and modern frontend with React and Next.js. Building scalable backend systems and production-ready software.",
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
    title: "Kartik Lathiyan — Full Stack Developer | Backend Engineer",
    description:
      "Building scalable backend systems, modern web applications, and production-ready software.",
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
    title: "Kartik Lathiyan — Full Stack Developer | Backend Engineer",
    description:
      "Building scalable backend systems, modern web applications, and production-ready software.",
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
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider>
          <div className="relative min-h-screen">
            <Navbar />
            <main>{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
