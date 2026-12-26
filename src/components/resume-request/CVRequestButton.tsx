"use client";

import { FileText } from "lucide-react";
import { useContext, type RefObject } from "react";
import type { ResumeLocale } from "@/lib/resume-request/types";
import { RequestContext } from "./CVRequestProvider";

export default function CVRequestButton({ locale, label, className, onClick, returnFocus }: {
  locale: ResumeLocale;
  label: string;
  className: string;
  onClick?: () => void;
  returnFocus?: RefObject<HTMLButtonElement | null>;
}) {
  const open = useContext(RequestContext);
  return (
    <button type="button" className={className} lang={locale} aria-haspopup="dialog" onClick={event => {
      onClick?.();
      open?.({ locale, trigger: returnFocus?.current ?? event.currentTarget });
    }}>
      <FileText size={16} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
