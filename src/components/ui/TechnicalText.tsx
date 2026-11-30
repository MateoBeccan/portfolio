const names = [
  ".NET Framework", "Axios", "bcrypt", "CityFix", "ConectaRos", "Docker", "Gemini", "GeneXus",
  "Git", "GitHub", "Hibernate", "Hogwarts Library", "Java", "JavaScript", "JHipster", "JobMatch AI",
  "JUnit", "LinkedIn", "Liquibase", "Maven", "Mira que te lavo", "MySQL", "OpenAPI", "PostgreSQL",
  "Python", "React", "Spring Boot", "Spring Data JPA",
  "Spring Security", "SQL Server", "SQL", "Supabase", "Swagger", "Tailwind CSS", "TypeScript",
  "Vercel", "Vite", "Vue.js", "WorkWithPlus",
];

const alternatives = names.map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
const technicalName = new RegExp(`((?<![\\p{L}\\p{N}_])(?:${alternatives})(?![\\p{L}\\p{N}_]))`, "u");

export default function TechnicalText({ children }: { children: string }) {
  return children.split(technicalName).map((part, index) =>
    index % 2 === 0 ? part : <span key={index} translate="no">{part}</span>,
  );
}
