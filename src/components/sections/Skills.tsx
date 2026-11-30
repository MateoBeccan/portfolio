import { Database } from "lucide-react";
import { coreTechnologies, skillGroups } from "@/data/skills";
import SectionTitle from "@/components/ui/SectionTitle";
import SkillBadge from "@/components/ui/SkillBadge";
import { dictionaries } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";

const coreMarkIds = {
  Java: "java",
  "Spring Boot": "spring-boot",
};

function CoreTechnologyMark({ name }: { name: (typeof coreTechnologies)[number]["name"] }) {
  if (name === "SQL") return <Database size={23} aria-hidden="true" />;

  return (
    <svg width={23} height={23} fill="currentColor" aria-hidden="true">
      <use href={`/images/technology-marks.svg#${coreMarkIds[name]}`} />
    </svg>
  );
}

export default function Skills({ locale }: { locale: Locale }) {
  const { stack } = dictionaries[locale];

  return (
    <section className="section bordered" id="skills" data-nav tabIndex={-1}>
      <div className="wrap">
        <SectionTitle title={stack.title} />
        <section className="stack-core" aria-labelledby="core-stack">
          <h3 id="core-stack">{stack.primary}</h3>
          <div className="stack-core-grid">
            {coreTechnologies.map(({ name, description }) => (
              <article key={name}>
                <span className="panel-symbol"><CoreTechnologyMark name={name} /></span>
                <h4 translate="no">{name}</h4>
                <p>{description[locale]}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="stack-applied" aria-labelledby="applied-stack">
          <h3 id="applied-stack">{stack.applied}</h3>
          <div className="stack-grid">
            {skillGroups.map(({ title, technologies }) => (
              <div key={title.en} className="stack-category">
                <h4>{title[locale]}</h4>
                <ul className="tag-row" role="list">
                  {technologies.map((technology) => (
                    <li key={technology}><SkillBadge>{technology}</SkillBadge></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
