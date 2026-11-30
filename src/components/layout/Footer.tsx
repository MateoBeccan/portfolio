import { profile } from "@/data/profile";
import { dictionaries } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";
import BackToTop from "./BackToTop";
import CurrentYear from "./CurrentYear";

export default function Footer({ locale }: { locale: Locale }) {
  const { ui } = dictionaries[locale];
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <p>© <CurrentYear initialYear={new Date().getFullYear()} /> {profile.name} · <span lang="en">{profile.role}</span></p>
        <BackToTop href={`/${locale}#home`} label={ui.backToTop} />
      </div>
    </footer>
  );
}
