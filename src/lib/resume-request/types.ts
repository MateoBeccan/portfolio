import type { Locale } from "@/i18n/locales";

export type ResumeLocale = Locale;
export type ResumeRequestReason = "JOB_OPPORTUNITY" | "PROFESSIONAL_COLLABORATION" | "OTHER";

export interface ResumeRequestInput {
  fullName: string;
  email: string;
  company?: string;
  locale: ResumeLocale;
  reason: ResumeRequestReason;
  message?: string;
}

export type RequestDraft = Record<keyof ResumeRequestInput, string>;
export type FormState = "initial" | "editing" | "validating" | "invalid" | "valid" | "preparing" | "error";

export type SubmissionState =
  | { status: "submitting" }
  | { status: "received" }
  | { status: "networkError" | "serverError" }
  | { status: "rateLimited"; retryAfterSeconds?: number };

export type SubmitRequest = (input: ResumeRequestInput, signal: AbortSignal) =>
  Promise<Exclude<SubmissionState, { status: "submitting" }>>;
