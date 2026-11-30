"use client";

import { ArrowUpRight, ClipboardList, Code2, Database, FileText, ShieldCheck } from "lucide-react";
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import ProjectCarousel from "@/components/ui/ProjectCarousel";
import SectionTitle from "@/components/ui/SectionTitle";
import TechnicalText from "@/components/ui/TechnicalText";
import type { Dictionary } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";
import styles from "./Methodology.module.css";

const stages = [
  { id: "analysis", slug: "mira-que-te-lavo", icon: ClipboardList },
  { id: "design", slug: "concesionaria", icon: Database },
  { id: "implementation", slug: "hogwarts-library", icon: Code2 },
  { id: "validation", slug: "hogwarts-library", icon: ShieldCheck },
  { id: "documentation", slug: "cityfix", icon: FileText },
] as const;

export default function Methodology({
  locale,
  translations,
  galleryCopy,
}: {
  locale: Locale;
  translations: Record<Locale, Dictionary["process"]>;
  galleryCopy: Pick<Dictionary["ui"], "previousImage" | "nextImage" | "openImage" | "close" | "image" | "gallery">;
}) {
  const [active, setActive] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  const focusSelectedTab = useRef(false);
  const copy = translations[locale];

  useLayoutEffect(() => {
    if (!focusSelectedTab.current) return;
    focusSelectedTab.current = false;
    tabs.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]')?.focus();
  }, [active]);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    if (event.key === "Tab") {
      const panelId = event.currentTarget.getAttribute("aria-controls");
      const panel = panelId && document.getElementById(panelId);
      if (panel && !panel.inert) {
        event.preventDefault();
        panel.focus();
      }
      return;
    }

    const last = stages.length - 1;
    let next: number;
    switch (event.key) {
      case "ArrowLeft": next = index === 0 ? last : index - 1; break;
      case "ArrowRight": next = index === last ? 0 : index + 1; break;
      case "Home": next = 0; break;
      case "End": next = last; break;
      default: return;
    }

    event.preventDefault();
    if (next === index) return;
    focusSelectedTab.current = true;
    setActive(next);
  }

  return (
    <section className="section bordered" id="methodology">
      <div className="wrap">
        <SectionTitle title={copy.title} description={copy.description} />
        <div className={styles.tabs} ref={tabs} role="tablist" aria-label={copy.title}>
          {stages.map(({ id, icon: Icon }, index) => (
            <button
              key={id}
              id={`methodology-tab-${id}`}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-controls={`methodology-panel-${id}`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => navigate(event, index)}
            >
              <span className={styles.marker}><Icon size={19} aria-hidden="true" /> 0{index + 1}</span>
              {copy.steps[id].label}
            </button>
          ))}
        </div>
        <div className={styles.panels}>
          {stages.map(({ id, slug }, index) => {
            const step = copy.steps[id];
            const selected = index === active;
            return (
              <div
                key={id}
                className={styles.panel}
                id={`methodology-panel-${id}`}
                role="tabpanel"
                aria-labelledby={`methodology-tab-${id}`}
                aria-hidden={selected ? undefined : true}
                inert={!selected}
                tabIndex={selected ? 0 : -1}
              >
                <div className={styles.story}>
                  <h3>{step.title}</h3>
                  <p className={styles.description}>{step.description}</p>
                  <a className={styles.project} href={`/${locale}/projects/${slug}`}>
                    <span className="sr-only">{copy.caseLink} </span>
                    <span><TechnicalText>{step.project}</TechnicalText></span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
                {selected && (
                  <div className={styles.evidence}>
                    <ProjectCarousel
                      locale={locale}
                      copy={{ ...galleryCopy, openImage: copy.openImage, gallery: step.caption }}
                      images={[{
                        src: `/methodology/${id}.webp`,
                        alt: { es: translations.es.steps[id].alt, en: translations.en.steps[id].alt },
                        caption: { es: translations.es.steps[id].caption, en: translations.en.steps[id].caption },
                      }]}
                      singleEvidence={{
                        sizes: "(max-width: 759px) 92vw, (max-width: 1304px) 54vw, 700px",
                        originalLabel: copy.originalImage,
                      }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <p className={styles.note}>
          <strong>{copy.aiTitle}</strong>{" · "}{copy.aiDescription}
        </p>
      </div>
    </section>
  );
}
