import { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { educations } from "@/data/education";
import { skillCategories } from "@/data/skills";
import { achievements } from "@/data/achievements";

const BASE_URL = "https://kartiklathiyan.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const allSkills = skillCategories.flatMap((cat) => cat.skills);

  return [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => ({
      url: `${BASE_URL}/projects/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...experiences.map((e) => ({
      url: `${BASE_URL}/experience/${e.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...educations.map((e) => ({
      url: `${BASE_URL}/education/${e.slug}`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...allSkills.map((s) => ({
      url: `${BASE_URL}/skills/${s.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...achievements.map((a) => ({
      url: `${BASE_URL}/achievements/${a.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
