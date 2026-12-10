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
      settle = window.setTimeout(clearBlur, 140);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    reducedMotion.addEventListener("change", clearBlur);
    return () => {
      clearBlur();
      window.removeEventListener("scroll", handleScroll);
      reducedMotion.removeEventListener("change", clearBlur);
    };
  }, []);

  return <div className="page-scroll-blur" aria-hidden="true" ref={blur} />;
}
