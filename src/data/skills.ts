import { localized as l } from "@/i18n/locales";

export const coreTechnologies = [
  {
    name: "Java",
    description: l("Lógica de negocio y programación orientada a objetos.", "Business logic and object-oriented programming."),
  },
  {
    name: "Spring Boot",
    description: l("Desarrollo de APIs REST y aplicaciones backend.", "REST API and backend application development."),
  },
  {
    name: "SQL",
    description: l("Modelado relacional e integridad de datos.", "Relational modeling and data integrity."),
  },
] as const;

export const skillGroups = [
  {
    title: l("Backend y seguridad", "Backend and security"),
    technologies: ["Spring Security", "Spring Data JPA", "Hibernate"],
  },
  {
    title: l("Bases de datos", "Databases"),
    technologies: ["PostgreSQL", "MySQL", "SQL Server"],
  },
  {
    title: l("Desarrollo web", "Web development"),
    technologies: ["React", "Vue.js", "TypeScript", "GeneXus"],
  },
  {
    title: l("Calidad y desarrollo", "Quality and development"),
    technologies: ["Git", "JUnit", "Maven", "Swagger / OpenAPI"],
  },
] as const;
