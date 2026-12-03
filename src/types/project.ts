import type { LocalizedContent } from "@/i18n/locales";

export type Technology = string | LocalizedContent;
export type ProjectStatus = "development" | "prototype" | "academic" | "functional" | "released";
export type ProjectType = "academic" | "personal" | "collaborative" | "hackathon";
export type ProjectCategory = "laundry" | "urban" | "dealership" | "career" | "library";
export type Implementation = "implemented" | "design" | "development";

export type ProjectImage = {
  src: string;
  alt: LocalizedContent;
  title?: LocalizedContent;
  caption?: LocalizedContent;
  size?: { width: number; height: number };
};

type StudyEntry = { title: LocalizedContent; description: LocalizedContent };

export type ProjectEvidence = {
  metrics?: { value: number; label: LocalizedContent }[];
  note?: LocalizedContent;
  links?: { href: string; label: LocalizedContent }[];
  image?: ProjectImage;
};

export type EngineeringStudy = {
  analysis: LocalizedContent;
  modules: StudyEntry[];
  implementation: LocalizedContent<string[]>;
  rules: StudyEntry[];
};

export type Project = {
  slug: string;
  title: Technology;
  subtitle?: LocalizedContent;
  shortTitle?: LocalizedContent;
  summary: LocalizedContent;
  description: LocalizedContent;
  category: ProjectCategory;
  type?: ProjectType;
  status?: ProjectStatus;
  featured?: boolean;
  backendFocus?: boolean;
  technologies: Technology[];
  technicalHighlights: LocalizedContent<string[]>;
  problem: LocalizedContent;
  solution: LocalizedContent;
  role?: LocalizedContent;
  architecture?: { steps: Technology[]; description: LocalizedContent };
  engineeringStudy?: EngineeringStudy;
  flow?: Technology[];
  dataModel?: LocalizedContent<string[]>;
  features?: { stage: Implementation; items: LocalizedContent<string[]> }[];
  businessRules?: LocalizedContent<string[]>;
  technicalDecisions: StudyEntry[];
  evidence?: ProjectEvidence;
  security?: LocalizedContent<string[]>;
  testing?: LocalizedContent<string[]>;
  lessonsLearned?: LocalizedContent<string[]>;
  screenshots?: ProjectImage[];
  coverImage?: ProjectImage;
  repositoryUrl?: string;
  demoUrl?: string;
  event?: LocalizedContent;
};
