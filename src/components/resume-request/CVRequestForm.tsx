import { Mail } from "lucide-react";
import { useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { profile } from "@/data/profile";
import type { Dictionary } from "@/i18n/dictionary";
import { locales } from "@/i18n/locales";
import type { FormState, RequestDraft, ResumeLocale } from "@/lib/resume-request/types";
import { reasons, validateRequest } from "@/lib/resume-request/validation";
import { prepareEmail } from "@/lib/resume-request/mailto";
import styles from "./CVRequestForm.module.css";

const fields = ["fullName", "email", "company", "locale", "reason", "message"] as const;

export default function CVRequestForm({ copy, locale }: {
  copy: Dictionary["resume"];
  locale: ResumeLocale;
}) {
  const t = copy.form;
  const [draft, setDraft] = useState<RequestDraft>({ fullName: "", email: "", company: "", locale, reason: "", message: "" });
  const [state, setState] = useState<FormState>("initial");
  const result = validateRequest(draft);
  const showFallback = state === "preparing" || state === "error";

  const status = useRef<HTMLParagraphElement>(null);
  useLayoutEffect(() => {
    if (showFallback) status.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [showFallback, state]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("validating");
    if (!result.ok) {
      setState("invalid");
      const first = fields.find(field => result.errors[field]);
      requestAnimationFrame(() => document.getElementById("cv-" + first)?.focus());
      return;
    }
    try {
      const link = document.createElement("a");
      link.href = prepareEmail(profile.email, copy, result.input);
      setState("preparing");
      link.click();
    } catch {
      setState("error");
    }
  }

  return (
    <form className={styles.form} onSubmit={submit} noValidate autoComplete="off" spellCheck={false} data-state={state}>
      {fields.map(field => {
        const optional = field === "company" || field === "message";
        const error = state === "invalid" && !result.ok && result.errors[field];
        const control = {
          id: "cv-" + field,
          name: field,
          value: draft[field],
          required: !optional,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? "error-" + field : undefined,
          onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
            const next = { ...draft, [field]: event.target.value };
            setDraft(next);
            setState(validateRequest(next).ok ? "valid" : state === "invalid" ? "invalid" : "editing");
          },
        };
        return (
          <div key={field} className={field === "company" || field === "message" ? styles.wide : undefined}>
            <label htmlFor={control.id}>
              {t.labels[field]}
              {optional && <span>{t.optional}</span>}
            </label>
            {field === "locale" ? (
              <select {...control}>
                {locales.map(value => <option key={value} value={value}>{copy.languages[value]}</option>)}
              </select>
            ) : field === "reason" ? (
              <select {...control}>
                <option value="">{t.choose}</option>
                {reasons.map(value => <option key={value} value={value}>{t.reasons[value]}</option>)}
              </select>
            ) : field === "message" ? (
              <textarea {...control} rows={3} placeholder={t.hints.message} />
            ) : (
              <input {...control} type={field === "email" ? "email" : "text"} placeholder={t.hints[field]} />
            )}
            {error && <p className={styles.error} id={"error-" + field}>{t.errors[error]}</p>}
          </div>
        );
      })}
      <p className={styles.wide}>{t.privacy}</p>
      <div className={styles.wide}>
        <button type="submit" className="button primary"><Mail size={18} aria-hidden="true" />{t.prepare}</button>
        <p ref={status} role="status" className={showFallback ? styles.fallback : "sr-only"}>
          {t.states[state]} {showFallback && profile.email}
        </p>
      </div>
    </form>
  );
}
