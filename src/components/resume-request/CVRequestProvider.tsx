"use client";

import { createContext, useState, type ReactNode } from "react";
import type { Dictionary } from "@/i18n/dictionary";
import type { ResumeLocale } from "@/lib/resume-request/types";
import CVRequestDialog from "./CVRequestDialog";

type Request = { locale: ResumeLocale; trigger: HTMLButtonElement };
export const RequestContext = createContext<((request: Request) => void) | null>(null);

export default function CVRequestProvider({ children, copy }: {
  children: ReactNode;
  copy: Dictionary["resume"];
}) {
  const [request, setRequest] = useState<Request | null>(null);
  return (
    <RequestContext.Provider value={setRequest}>
      {children}
      {request && (
        <CVRequestDialog copy={copy} locale={request.locale} onClose={() => {
          setRequest(null);
          request.trigger.focus({ preventScroll: true });
        }} />
      )}
    </RequestContext.Provider>
  );
}
