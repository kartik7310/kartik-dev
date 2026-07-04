import type { Education } from "@/types";

export const educations: Education[] = [
  {
    id: 1,
    slug: "bca-maa-shakumbari",
    institution: "Maa Shakumbari University",
    degree: "Bachelor of Computer Applications",
    field: "Computer Applications",
    duration: "2023 — 2026",
    description:
      "Focused on backend systems, scalable applications, databases, APIs, and software engineering principles. Developed strong foundations in data structures, algorithms, operating systems, and computer networks.",
    coursework: [
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Computer Networks",
      "Operating Systems",
      "Software Engineering",
      "Web Technologies",
      "Object-Oriented Programming",
      "Computer Architecture",
    ],
    achievements: [
      "Developed multiple full-stack projects during coursework",
      "Completed internship at AreKiv Global as Full Stack Developer",
      "Built production-ready applications with real-world technologies",
    ],
  },
  {
    id: 2,
    slug: "intermediate-dav",
    institution: "DAV Inter College",
    degree: "Intermediate (12th Grade)",
    field: "Physics, Chemistry, Mathematics (PCM)",
    duration: "2022 — 2023",
    description:
      "Built strong analytical and problem-solving foundations through Physics, Chemistry, and Mathematics. Developed logical thinking and quantitative reasoning skills that form the basis of software engineering.",
    coursework: [
      "Physics",
      "Chemistry",
      "Mathematics",
      "English",
    ],
    achievements: [
      "Completed PCM with strong performance in Mathematics",
      "Developed analytical problem-solving skills",
    ],
  },
];
