import type { Locale, LocalizedContent } from "@/i18n/locales";

export type SocialLink = { label: "GitHub" | "LinkedIn"; href: string };

type ResumeFile = { href: string; downloadName: string; type: "application/pdf" };
export type ResumeDocument = ResumeFile & { locale: Locale };

export const profile: {
  name: string;
  role: string;
  specialization: string;
  location: string;
  email?: string;
  cv: LocalizedContent<ResumeFile>;
} = {
  name: "Mateo Beccan",
  role: "Software Developer",
  specialization: "Backend Development · Java · Spring Boot · SQL",
  location: "Rosario, Santa Fe, Argentina",
  email: "mateobeccan@gmail.com",
  cv: {
    es: { href: "/cv/withdrawn-ES", downloadName: "withdrawn-ES", type: "application/pdf" },
    en: { href: "/cv/withdrawn-EN", downloadName: "withdrawn-EN", type: "application/pdf" },
  },
};

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/MateoBeccan" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mateobeccan/" },
];
