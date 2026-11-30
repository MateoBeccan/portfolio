import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";
import { profile, socialLinks } from "@/data/profile";
import { dictionaries } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";

const icons = { GitHub: FaGithub, LinkedIn: FaLinkedin };

export default function SocialActions({ locale, contact = false }: { locale: Locale; contact?: boolean }) {
  const links = contact ? [...socialLinks].sort((a, b) => Number(b.label === "LinkedIn") - Number(a.label === "LinkedIn")) : socialLinks;
  const socials = (
    <div className="social-row">
      {links.map(({ label, href }) => {
        const Icon = icons[label];
        return <a key={label} href={href} target="_blank" rel="noopener noreferrer" translate="no"><Icon size={17} aria-hidden="true" />{label}</a>;
      })}
    </div>
  );
  if (!contact) return socials;

  return (
    <div className="contact-actions">
      {profile.email && <a className="button primary" href={`mailto:${profile.email}`}><Mail size={17} aria-hidden="true" />{dictionaries[locale].contact.email}</a>}
      {socials}
    </div>
  );
}
