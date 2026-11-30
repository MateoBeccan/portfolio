import { ArrowUpRight, Award } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { certifications, education } from "@/data/education";
import { dictionaries } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";
import { credentialUrl } from "@/lib/public-documents";
import styles from "./Education.module.css";

export default function Education({ locale }: { locale: Locale }) {
  const { education: copy, ui } = dictionaries[locale];

  return (
    <section className={`section bordered ${styles.section}`} id="education" data-nav tabIndex={-1}>
      <div className="wrap">
        <SectionTitle title={copy.title} />
        <div className={styles.layout}>
          <article className={styles.degree}>
            <p className={styles.period}>
              <time dateTime={String(education.startYear)}>{education.startYear}</time>
              {"–"}
              <time dateTime={String(education.endYear)}>{education.endYear}</time>
              {" · "}{copy.graduated}
            </p>
            <h3>{education.title[locale]}</h3>
            <p className={styles.institution} translate="no">{education.institution}</p>
            <p className={styles.description}>{education.description[locale]}</p>
          </article>
          <div>
            <h3 id="education-credentials" className={styles.credentialsHeading}>{copy.credentials}</h3>
            <ul className={styles.credentials} role="list" aria-labelledby="education-credentials">
              {certifications.map((item) => {
                const isOfficialName = typeof item.title === "string";
                const title = typeof item.title === "string" ? item.title : item.title[locale];
                const verification = credentialUrl(item.verificationUrl);

                return (
                  <li key={title}>
                    <Award size={18} aria-hidden="true" />
                    <div>
                      <h4 translate={isOfficialName ? "no" : undefined}>{title}</h4>
                      {item.institution && <p translate="no">{item.institution}</p>}
                      <p>{copy.categories[item.category]} · <time dateTime={String(item.year)}>{item.year}</time></p>
                      {verification && (
                        <a href={verification} target="_blank" rel="noopener noreferrer">
                          {ui.verify}
                          <span className="sr-only" translate={isOfficialName ? "no" : undefined}>{" · "}{title}</span>
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
