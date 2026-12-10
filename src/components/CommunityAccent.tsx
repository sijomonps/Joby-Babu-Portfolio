"use client";

import { useEffect, useRef } from "react";

export function CommunityAccent() {
  const accent = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const rule = accent.current;
    const section = rule?.parentElement;
    if (!rule || !section || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      rule.classList.toggle("community-accent-reveal", entry.isIntersecting);
    }, { threshold: 0.1 });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return <span className="community-accent" ref={accent} aria-hidden="true" />;
}
