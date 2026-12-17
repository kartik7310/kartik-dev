import { HomePanels } from "@/components/layout/MobileTabs";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  AudioLines,
  Box,
  Cable,
  Gauge,
  Network,
  Award,
  Mail,
  Zap,
  ChevronDown,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { socials } from "@/data/socials";
import { ContactForm, CopyEmail } from "./ContactForm";

const github = socials[0].url;
const projects = [
  {
    title: "Connexto",
    slug: "connexto",
    icon: Cable,
    href: "https://connexto.kartikdev.site/",
    text: "Real-time social platform with live messaging and Stripe subscriptions, hosted on AWS EC2.",
    result: "Cut API latency from ~420ms to ~105ms.",
    tags: ["React", "Node.js", "MongoDB", "Redis", "Socket.io"],
  },
  {
    title: "VoiceSaathi",
    slug: "voicesaathi",
    icon: AudioLines,
    href: "https://voicesaathi.kartikdev.site",
    text: "AI mock interviews with real-time voice conversations and feedback powered by Groq.",
    result: "Cut voice round-trip latency from 4–5s to ~2s.",
    tags: [
      "Next.js App Router",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "Vapi AI",
    ],
  },
  {
    title: "ProductHub",
    slug: "producthub",
    icon: Box,
    href: github + "/ProductHub",
    text: "Modular e-commerce monolith with atomic transactions to prevent overselling, role-based access control and Swagger/OpenAPI docs.",
    tags: ["NestJS", "TypeScript", "PostgreSQL", "Prisma", "Stripe"],
  },
  {
    title: "TripPilot AI & Enterprise IT Support Copilot",
    slug: "trippilot-ai",
    icon: Network,
    href: github + "/TripPilot-AI",
    text: "Multi-agent systems for trip planning and IT support using MCP tools and retrieval-augmented generation (RAG).",
    tags: ["Python", "FastAPI", "LangGraph", "Pinecone", "Groq"],
  },
];
const builds = [
  [
    "Velocity",
    "Real-time project dashboard for assigning and tracking tasks.",
    "velocity",
  ],
  [
    "Finance Management SaaS",
    "Income, expenses and live balances by category.",
    "finance-saas",
  ],
  [
    "KnowledgeBase",
    "Document search and question answering with RAG.",
    "knowledgebase-rag",
  ],
];
const stack = [
  [
    "Backend",
    "Node.js, NestJS, Express, Python, FastAPI, PostgreSQL, MongoDB, Redis",
  ],
  ["Frontend", "React, Next.js, TypeScript, Tailwind CSS"],
  ["GenAI / Agentic AI", "LangGraph, MCP, RAG, Pinecone, Groq, Vapi AI"],
  ["Cloud / DevOps", "AWS EC2, Docker, GitHub Actions"],
];

function SocialLinks({ labels = false }: { labels?: boolean }) {
  return (
    <div className="networks">
      {[GithubIcon, LinkedinIcon].map((Icon, i) => (
        <a
          key={socials[i].name}
          href={socials[i].url}
          aria-label={socials[i].name}
        >
          <Icon />
          {labels && socials[i].name}
        </a>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <HomePanels>
      <section className="intro">
        <div className="lead">
          <p className="available">
            Open to Backend / Full Stack / AI Engineering roles
          </p>
          <h1>Kartik Lathiyan</h1>
          <p className="pitch">
            Backend-first Full Stack &amp; Agentic AI Engineer building
            low-latency APIs, real-time systems, and production web apps.
          </p>
          <div className="actions">
            <a className="action primary" href="#work">
              View Featured Work <ArrowDown size={17} />
            </a>
            <a className="action" href="#contact">
              <Mail size={16} /> Contact Me
            </a>
            <SocialLinks />
          </div>
        </div>
        <div className="serverArt" aria-hidden="true" />
        <div className="metrics">
          <div>
            <Gauge />
            <strong>
              420ms <span>→</span> 105ms
            </strong>
            API Latency (Connexto)
          </div>
          <div>
            <Cable />
            <strong>30+</strong>Production REST APIs (AreKiv)
          </div>
          <div>
            <Award />
            <strong>98%</strong>Oracle Agentic AI Certified
          </div>
        </div>
      </section>
      <section id="work">
        <h2>Featured Projects</h2>
        <div className="pair">
          {projects.map(
            ({ title, slug, href, icon: Icon, text, result, tags }) => (
              <article className="panel" key={title}>
                <div className="projectTitle">
                  <Icon />
                  <h3>{title}</h3>
                </div>
                <p>{text}</p>
                {result && (
                  <div className="result">
                    <Zap size={15} />
                    {result}
                  </div>
                )}
                <ul>
                  {tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="caseLinks">
                  <Link href={"/projects/" + slug}>
                    {slug === "trippilot-ai"
                      ? "TripPilot details"
                      : "View project details"}{" "}
                    →
                  </Link>
                  {slug === "trippilot-ai" ? (
                    <Link href="/projects/agentic-rag">Copilot details →</Link>
                  ) : (
                    <a href={href}>
                      {href.startsWith(github) ? "GitHub" : "Live demo"}{" "}
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </article>
            ),
          )}
        </div>
        <details>
          <summary>
            More Builds <ChevronDown size={18} />
          </summary>
          {builds.map(([name, desc, path]) => (
            <Link key={name} href={"/projects/" + path}>
              <b>{name}</b>
              {desc}
              <ArrowUpRight size={17} />
            </Link>
          ))}
        </details>
      </section>
      <section id="experience">
        <h2>Experience</h2>
        <article className="panel timeline">
          <time>January 2026 – July 2026 · Remote</time>
          <h3>Full Stack Developer Intern</h3>
          <p>AreKiv Global Research Platforms Pvt. Ltd.</p>
          <ul>
            <li>
              Built a real estate SaaS platform with permissions for 5 user
              roles.
            </li>
            <li>
              Developed 30+ production REST APIs for a human resource management
              system (HRMS).
            </li>
            <li>
              Integrated Razorpay with idempotent booking workflows to prevent
              duplicate bookings on retries.
            </li>
          </ul>
          <div className="caseLinks">
            <Link href="/experience/arekiv-global">
              View internship details →
            </Link>
          </div>
        </article>
        <a className="profile" href={github}>
          <GithubIcon />
          View GitHub activity <ArrowUpRight size={16} />
        </a>
      </section>
      <section id="stack" className="pair">
        <div>
          <h2>Tech Stack</h2>
          {stack.map(([label, items]) => (
            <div className="row" key={label}>
              <h3>{label}</h3>
              <p>{items}</p>
            </div>
          ))}
        </div>
        <div id="about">
          <h2>Education &amp; Credentials</h2>
          <div className="row">
            <h3>
              BCA <time>2023–2026</time>
            </h3>
            <p>Maa Shakumbhari University</p>
          </div>
          <div className="row credentials">
            <a href="/oracal_foundation_agenticAi_certificate.jpg">
              Oracle Agentic AI Foundations Associate{" "}
              <span>1Z0-1157-26 · 98%</span>
            </a>
            <p>AWS Getting Started with Compute</p>
            <a href="/college_hackthon_certifiacate.png">
              5th Rank, SRGC Hackathon <span>April 2026</span>
            </a>
          </div>
        </div>
      </section>
      <footer id="contact" className="pair">
        <div>
          <h2>Let’s build something reliable.</h2>
          <CopyEmail />
          <SocialLinks labels />
        </div>
        <ContactForm />
      </footer>
    </HomePanels>
  );
}
