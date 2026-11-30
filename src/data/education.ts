import { localized as l } from "@/i18n/locales";
import type { LocalizedContent } from "@/i18n/locales";

export type Education = {
  title: LocalizedContent;
  institution: string;
  startYear: number;
  endYear: number;
  description: LocalizedContent;
};

export type Certification = {
  title: string | LocalizedContent;
  institution?: string;
  year: number;
  category: "course" | "professional" | "language";
  verificationUrl?: string;
};

export const education: Education = {
  title: l("Tecnicatura en Desarrollo de Software", "Technical Degree in Software Development"),
  institution: "Instituto Superior Brigadier López",
  startYear: 2024,
  endYear: 2026,
  description: l(
    "Formación integral en ingeniería de software, análisis de requerimientos, diseño de sistemas, arquitectura de aplicaciones y bases de datos relacionales",
    "Comprehensive training in software engineering, requirements analysis, systems design, application architecture, and relational databases",
  ),
};

export const certifications: Certification[] = [
  { title: "Amazon Junior Software Developer", institution: "Amazon / Coursera", year: 2025, category: "professional" },
  { title: "Microsoft Python Development", institution: "Microsoft / Coursera", year: 2025, category: "professional" },
  { title: "GeneXus WorkWithPlus", year: 2026, category: "course" },
  { title: l("Inglés intermedio B1", "Intermediate English (B1)"), institution: "Centro Universitario de Idiomas", year: 2025, category: "language" },
];
