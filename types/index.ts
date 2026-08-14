export interface Project {
  id: number;
  slug: string;
  title: string;
  description: string;
  fullDescription: string[];
  tech: string[];
  images: string[];
  link?: string;
  github?: string;
  featured?: boolean;
  category: "fullstack" | "backend" | "ai" | "other";
  challenges?: string[];
  lessonsLearned?: string[];
  architecture?: string;
  status: "live" | "development" | "completed";
}

export interface Experience {
  id: number;
  slug: string;
  company: string;
  companyDescription: string;
  role: string;
  duration: string;
  location: string;
  type: "internship" | "fulltime" | "freelance";
  description: string;
  highlights: string[];
  tech: string[];
  responsibilities: string[];
  architecture?: string;
  achievements?: string[];
}

export interface Education {
  id: number;
  slug: string;
  institution: string;
  degree: string;
  field: string;
  duration: string;
  description: string;
  coursework?: string[];
  achievements?: string[];
}

export interface SkillCategory {
  title: string;
  slug: string;
  icon: string;
  color: string;
  description: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  slug: string;
  level: "beginner" | "intermediate" | "advanced" | "expert";
  projects?: string[];
  description?: string;
}

export interface Achievement {
  id: number;
  slug: string;
  title: string;
  description: string;
  category: "certification" | "hackathon" | "award" | "opensource" | "platform";
  date?: string;
  link?: string;
  icon: string;
}

export interface Social {
  name: string;
  url: string;
  icon: string;
}

export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface Certification {
  id: number;
  title: string;
  provider: string;
  logo: string;
  issued: string;
  credentialId?: string;
  credentialUrl: string;
  image?: string;
  skills: string[];
  featured?: boolean;
}

