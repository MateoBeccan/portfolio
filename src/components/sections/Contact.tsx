import { FileText, Globe, MapPin } from "lucide-react";
import ResumeRequestLink from "@/components/ui/ResumeRequestLink";
import SocialActions from "@/components/ui/SocialActions";
import { profile } from "@/data/profile";
import { dictionaries } from "@/i18n/dictionary";
import { locales, type Locale } from "@/i18n/locales";
import styles from "./Contact.module.css";

export default function Contact({ locale }: { locale: Locale }) {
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
          <section className={styles.resume} aria-labelledby="resume-title">
            <h3 id="resume-title"><FileText size={21} aria-hidden="true" />{resume.title}</h3>
            <p>{resume.description}</p>
            <ul className={styles.versions} aria-label={resume.availableLanguages} role="list">
              {locales.map((language) => (
                <li key={language} className={styles.version}>
                  <strong>{resume.languages[language]}</strong>
                  <div className={styles.resumeActions}>
                    <ResumeRequestLink
                      locale={language}
                      copy={dictionaries[language].resume}
                      className="button secondary"
                      showLanguage
                    />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}
