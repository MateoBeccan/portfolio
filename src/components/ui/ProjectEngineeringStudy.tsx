import type { ReactNode } from "react";
import { dictionaries } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";
import type { EngineeringStudy, Project } from "@/types/project";
import TechnicalText from "./TechnicalText";
import styles from "./ProjectEngineeringStudy.module.css";

function StudyEntries({ entries, locale }: { entries: EngineeringStudy["modules"]; locale: Locale }) {
  return (
    <dl className={styles.entries}>
      {entries.map(({ title, description }) => (
        <div key={title[locale]}><dt><TechnicalText>{title[locale]}</TechnicalText></dt><dd><TechnicalText>{description[locale]}</TechnicalText></dd></div>
      ))}
    </dl>
  );
}

export default function ProjectEngineeringStudy({ project, study, locale, children }: {
  project: Pick<Project, "problem" | "solution" | "technologies">;
  study: EngineeringStudy;
  locale: Locale;
  children: ReactNode;
}) {
  const { caseStudy, engineeringStudy: copy } = dictionaries[locale];
  const technologies = project.technologies.map((name) => typeof name === "string" ? name : name[locale]);

  return (
    <>
      <div className="case-context case-context-editorial">
        <section>
          <h2>{caseStudy.problem}</h2>
          <p><TechnicalText>{project.problem[locale]}</TechnicalText></p>
        </section>
        <section>
          <h2>{copy.analysis}</h2>
          <p><TechnicalText>{study.analysis[locale]}</TechnicalText></p>
        </section>
      </div>
      <section className="case-section" id="features">
        <h2>{copy.modules}</h2>
        <p><TechnicalText>{project.solution[locale]}</TechnicalText></p>
        <StudyEntries entries={study.modules} locale={locale} />
      </section>
      <section className={`case-section ${styles.prose}`} id="architecture">
        <h2>{copy.implementation}</h2>
        {study.implementation[locale].map((paragraph) => <p key={paragraph}><TechnicalText>{paragraph}</TechnicalText></p>)}
        <div className={styles.stack}>
          <h3>{copy.stack}</h3>
          <p><TechnicalText>{technologies.join(" · ")}</TechnicalText></p>
        </div>
      </section>
      <section className="case-section">
        <h2>{copy.rules}</h2>
        <StudyEntries entries={study.rules} locale={locale} />
      </section>
      {children}
      <section className={`case-section ${styles.prose}`}>
        <h2>{copy.results}</h2>
        {study.results[locale].map((paragraph) => <p key={paragraph}><TechnicalText>{paragraph}</TechnicalText></p>)}
      </section>
    </>
  );
}
