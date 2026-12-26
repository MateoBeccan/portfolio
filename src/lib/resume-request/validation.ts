import type { RequestDraft, ResumeRequestInput, ResumeRequestReason } from "./types";

type Errors = Partial<Record<keyof RequestDraft, "required" | "fullName" | "email" | "company" | "message" | "choice">>;
type Result = { ok: true; input: ResumeRequestInput } | { ok: false; errors: Errors };

export const reasons = ["JOB_OPPORTUNITY", "PROFESSIONAL_COLLABORATION", "OTHER"] as const satisfies readonly ResumeRequestReason[];

const address = /^[a-z0-9!#$%&'*+/=?^_\x60{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_\x60{|}~-]+)*@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;

export function validateRequest(draft: RequestDraft): Result {
  const errors: Errors = {};
  const fullName = draft.fullName.trim();
  const email = draft.email.trim();
  const company = draft.company.trim();
  const message = draft.message.trim();
  const { locale } = draft;
  const reason = reasons.find(value => value === draft.reason);

  if (!fullName) errors.fullName = "required";
  else if ([...fullName].length < 2 || [...fullName].length > 100 || /[\r\n]/.test(draft.fullName)) errors.fullName = "fullName";
  if (!email) errors.email = "required";
  else if (email.length > 254 || /[\r\n]/.test(draft.email) || !address.test(email)) errors.email = "email";
  if ([...company].length > 120 || /[\r\n]/.test(draft.company)) errors.company = "company";
  if ([...message].length > 500) errors.message = "message";
  if (locale !== "es" && locale !== "en") errors.locale = "choice";
  if (!reason) errors.reason = draft.reason ? "choice" : "required";

  if (Object.keys(errors).length || !reason || (locale !== "es" && locale !== "en")) {
    return { ok: false, errors };
  }
  return { ok: true, input: { fullName, email, company: company || undefined, locale, reason, message: message || undefined } };
}
