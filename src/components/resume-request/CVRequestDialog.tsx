import { X } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import type { Dictionary } from "@/i18n/dictionary";
import type { ResumeLocale } from "@/lib/resume-request/types";
import CVRequestForm from "./CVRequestForm";
import styles from "./CVRequestForm.module.css";

export default function CVRequestDialog({ copy, locale, onClose }: {
  copy: Dictionary["resume"];
  locale: ResumeLocale;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    dialog.querySelector("input")?.focus({ preventScroll: true });
    const viewport = window.visualViewport;
    function fit() {
      if (!viewport || viewport.scale !== 1) return;
      dialog.style.setProperty("--viewport", viewport.height + "px");
      dialog.style.top = viewport.offsetTop + "px";
    }
    fit();
    viewport?.addEventListener("resize", fit);
    viewport?.addEventListener("scroll", fit);
    return () => {
      viewport?.removeEventListener("resize", fit);
      viewport?.removeEventListener("scroll", fit);
      dialog.close();
    };
  }, []);

  return (
    <dialog ref={ref} className={styles.dialog} aria-labelledby="cv-title" aria-describedby="cv-intro"
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={event => {
        if (event.key !== "Tab") return;
        const controls = event.currentTarget.querySelectorAll<HTMLElement>("button, input, select, textarea");
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (document.activeElement === (event.shiftKey ? first : last)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        }
      }}>
      <div className={styles.header}>
        <h2 id="cv-title">{copy.request}</h2>
        <button type="button" className="icon-button" aria-label={copy.form.close} onClick={onClose}>
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <p id="cv-intro">{copy.form.intro}</p>
      <CVRequestForm copy={copy} locale={locale} />
    </dialog>
  );
}
