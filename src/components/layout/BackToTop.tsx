"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";

export default function BackToTop({ href, label }: { href: string; label: string }) {
  const [pastTop, setPastTop] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const update = () => setPastTop(window.scrollY >= window.innerHeight * 0.75);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    const footer = document.querySelector(".site-footer");
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting));
    if (footer) observer.observe(footer);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer.disconnect();
    };
  }, []);

  function returnToTop(event: MouseEvent<HTMLAnchorElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    const home = document.getElementById("home");
    if (!home && getComputedStyle(event.currentTarget).position !== "fixed") return;

    event.preventDefault();
    const { hash, pathname, search } = window.location;
    if (hash) window.history.replaceState(window.history.state, "", pathname + search);
    (home ?? document.getElementById("main-content"))?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }

  return (
    <a href={href} className="back-to-top" data-floating={pastTop && !footerVisible} onClick={returnToTop}>
      <span>{label}</span>
      <ArrowUp size={17} aria-hidden="true" />
    </a>
  );
}
