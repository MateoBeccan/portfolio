import { ArrowUpRight } from "lucide-react";
import { dictionaries } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";
import type { Project } from "@/types/project";
import ProjectCarousel from "./ProjectCarousel";
import TechnicalText from "./TechnicalText";

export default function ProjectTechnicalEvidence({ project, locale }: { project: Project; locale: Locale }) {
  const { caseStudy: copy, ui, process } = dictionaries[locale];
  const { evidence, technicalDecisions } = project;

  return (
    <>
      <section className="case-section" aria-labelledby="technical-decisions">
        <h2 id="technical-decisions">{copy.decisions}</h2>
        <div className="case-details case-decisions">
          {technicalDecisions.map(({ title, description }) => (
            <div key={title[locale]}>
              <h3><TechnicalText>{title[locale]}</TechnicalText></h3>
              <p><TechnicalText>{description[locale]}</TechnicalText></p>
            </div>
          ))}
        </div>
      </section>
      {evidence && (
        <section className="case-section case-evidence" aria-labelledby="technical-evidence">
          <h2 id="technical-evidence">{copy.evidence}</h2>
          {evidence.metrics?.length ? (
            <dl className="case-metrics">
              {evidence.metrics.map(({ value, label }) => (
                <div key={label[locale]}>
                  <dt>{label[locale]}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          {evidence.note && <p className="case-evidence-note"><TechnicalText>{evidence.note[locale]}</TechnicalText></p>}
          {evidence.links?.length ? (
            <ul className="case-evidence-links" role="list">
              {evidence.links.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className="text-link" target="_blank" rel="noopener noreferrer">
                    <TechnicalText>{label[locale]}</TechnicalText><ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
          {evidence.image && (
            <ProjectCarousel images={[evidence.image]} locale={locale}
              copy={{ ...ui, gallery: copy.evidence }}
              singleEvidence={{ sizes: "(max-width: 800px) 92vw, 850px", originalLabel: process.originalImage }} />
          )}
        </section>
      )}
    </>
  );
}
