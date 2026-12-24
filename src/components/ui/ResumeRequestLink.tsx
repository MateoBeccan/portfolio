import { FileText } from "lucide-react";
import type { MouseEventHandler } from "react";
import { profile } from "@/data/profile";
import type { Dictionary } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";

export default function ResumeRequestLink({
  locale,
  copy,
  className,
  showLanguage = false,
  onClick,
}: {
  locale: Locale;
  copy: Dictionary["resume"];
  className: string;
  showLanguage?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  const subject = encodeURIComponent(copy.subject);
  const body = encodeURIComponent(copy.body.replaceAll("\n", "\r\n"));
  const href = `mailto:${profile.email}?subject=${subject}&body=${body}`;

  return (
    <a className={className} href={href} lang={locale} onClick={onClick}>
      <FileText size={16} aria-hidden="true" />
      <span>{showLanguage ? copy.requestLanguage : copy.request}</span>
    </a>
  );
}
