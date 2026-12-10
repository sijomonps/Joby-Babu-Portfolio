"use client";

import { useEffect, useRef } from "react";

const heroIntroKey = "jobi-portfolio-hero-intro";

export function PageMotion() {
  const blur = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = blur.current;
    if (!layer) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hero = document.querySelector(".hero-layout");

    if (hero && window.scrollY < 16 && !reducedMotion.matches) {
      let firstVisit = true;
      try {
        firstVisit = window.sessionStorage.getItem(heroIntroKey) !== "seen";
        window.sessionStorage.setItem(heroIntroKey, "seen");
      } catch {
        // The intro still works when the browser blocks session storage.
      }
      if (firstVisit) hero.setAttribute("data-enter", "");
    }

    let lastY = window.scrollY;
    let settle: number | undefined;

    function clearBlur() {
      window.clearTimeout(settle);
      layer?.classList.remove("is-scrolling");
    }

    function handleScroll() {
      const y = window.scrollY;
      const moved = y !== lastY;
      lastY = y;
      if (!moved || reducedMotion.matches) return;

      window.clearTimeout(settle);
      layer?.classList.add("is-scrolling");
      settle = window.setTimeout(clearBlur, 165);
    }

    const targets: HTMLElement[] = [];
    const reveal = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.target.classList.contains("scroll-revealed")) continue;
        entry.target.classList.remove("scroll-pending");
        entry.target.classList.add("scroll-revealed");
      }
    }) : null;

    // Leave room for the entrance's 32px translation before rearming it.
    const reset = reveal ? new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) continue;
        entry.target.classList.remove("scroll-revealed");
        entry.target.classList.add("scroll-pending");
      }
    }, { rootMargin: "40px 0px" }) : null;

    if (reveal && reset) {
      document.querySelectorAll(".portfolio-index, .page-section").forEach((section) => {
        section.querySelectorAll<HTMLElement>("h2, .area-link, .book-feature, .publication-row, .project-note, .teaching-intro p, .teaching-list li, .community-row, .background-list").forEach((element, index) => {
          element.style.setProperty("--reveal-delay", `${Math.min(index, 4) * 80}ms`);
          targets.push(element);
          reveal.observe(element);
          reset.observe(element);
        });
      });
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    reducedMotion.addEventListener("change", clearBlur);
    return () => {
      clearBlur();
      reveal?.disconnect();
      reset?.disconnect();
      for (const target of targets) {
        target.classList.remove("scroll-pending", "scroll-revealed");
        target.style.removeProperty("--reveal-delay");
      }
      window.removeEventListener("scroll", handleScroll);
      reducedMotion.removeEventListener("change", clearBlur);
    };
  }, []);

  return <div className="page-scroll-blur" aria-hidden="true" ref={blur} />;
}
