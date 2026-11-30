import { ExternalLink, FileText, Globe, MapPin } from "lucide-react";
import ResumeDownloadLink from "@/components/ui/ResumeDownloadLink";
import SocialActions from "@/components/ui/SocialActions";
import { profile, type ResumeDocument } from "@/data/profile";
import { dictionaries } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";
import styles from "./Contact.module.css";

export default function Contact({ locale, resumes }: { locale: Locale; resumes: ResumeDocument[] }) {
  const { contact, hero, resume } = dictionaries[locale];
  return (
    <section className={`section bordered ${styles.section}`} id="contact" data-nav tabIndex={-1}>
      <div className="wrap">
        <p className={styles.availability}>{hero.available}</p>
        <div className={styles.layout}>
          <div className={styles.copy}>
            <h2>{contact.title}</h2>
            <p>{contact.description}</p>
            <ul className={styles.details} role="list">
              <li className="location"><MapPin size={16} aria-hidden="true" />{profile.location}</li>
              <li className="location"><Globe size={16} aria-hidden="true" />{contact.remote}</li>
            </ul>
            <SocialActions locale={locale} contact />
            {profile.email && <p className={styles.address} translate="no">{profile.email}</p>}
          </div>
          {resumes.length > 0 && (
            <section className={styles.resume} aria-labelledby="resume-title">
              <h3 id="resume-title"><FileText size={21} aria-hidden="true" />{resume.title}</h3>
              <p>{resume.description}</p>
              <ul className={styles.versions} aria-label={resume.availableLanguages} role="list">
                {resumes.map((document) => {
                  const language = resume.languages[document.locale];
                  return (
                    <li key={document.locale} className={styles.version}>
                      <strong>{language}</strong>
                      <div className={styles.resumeActions}>
                        <a className="button secondary" href={document.href} hrefLang={document.locale} type={document.type} target="_blank" rel="noopener noreferrer">
                          <ExternalLink size={16} aria-hidden="true" />
                          <span>{resume.view}<span className="sr-only"> ({language}, {resume.newTab})</span></span>
                        </a>
                        <ResumeDownloadLink className="button secondary" document={document} label={resume.download} language={language} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </div>
      </div>
    </section>
  );
}
