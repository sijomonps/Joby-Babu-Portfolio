"use client";

import { useEffect, useRef } from "react";

export function CommunityAccent() {
  const accent = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const rule = accent.current;
    if (!rule || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        rule.classList.add("community-accent-reveal");
        observer.disconnect();
      }
    }, { threshold: 0.1 });

    observer.observe(rule);
    return () => observer.disconnect();
  }, []);

  return <span className="community-accent" ref={accent} aria-hidden="true" />;
}
