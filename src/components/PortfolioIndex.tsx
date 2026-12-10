"use client";

import { useEffect, useRef, useState } from "react";
import { portfolioAreas } from "@/content/portfolio";

const mobileCarousel = "(max-width: 767px)";
const reducedMotion = "(prefers-reduced-motion: reduce)";
const advanceDelay = 4500;

function showCard(list: HTMLUListElement, index: number, behavior: ScrollBehavior) {
  const first = list.firstElementChild as HTMLElement;
  const target = list.children[index] as HTMLElement;
  list.scrollTo({ left: target.offsetLeft - first.offsetLeft, behavior });
}

export function PortfolioIndex() {
  const rail = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const list = rail.current;
    if (!list || !("IntersectionObserver" in window)) return;

    const mobile = window.matchMedia(mobileCarousel);
    const motion = window.matchMedia(reducedMotion);
    let inView = false;
    let timer: number | undefined;

    function schedule() {
      window.clearTimeout(timer);
      if (paused || !inView || !mobile.matches || motion.matches || document.hidden) return;

      timer = window.setTimeout(() => {
        if (!list) return;
        const next = (active + 1) % portfolioAreas.length;
        showCard(list, next, next === 0 ? "auto" : "smooth");
      }, advanceDelay);
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= 0.55;
      schedule();
    }, { threshold: 0.55 });

    observer.observe(list);
    document.addEventListener("visibilitychange", schedule);
    mobile.addEventListener("change", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", schedule);
      mobile.removeEventListener("change", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, [active, paused]);

  function updateActive() {
    const list = rail.current;
    if (!list || !window.matchMedia(mobileCarousel).matches) return;

    const first = (list.firstElementChild as HTMLElement).offsetLeft;
    const cards = Array.from(list.children) as HTMLElement[];
    const closest = cards.reduce((best, card, index) => {
      const distance = Math.abs(card.offsetLeft - first - list.scrollLeft);
      return distance < best.distance ? { index, distance } : best;
    }, { index: 0, distance: Infinity });
    setActive(closest.index);
  }

  function moveBy(step: number) {
    if (!rail.current) return;
    setPaused(true);
    const next = (active + step + portfolioAreas.length) % portfolioAreas.length;
    showCard(rail.current, next, window.matchMedia(reducedMotion).matches ? "auto" : "smooth");
  }

  return (
    <nav className="portfolio-index wrap" aria-labelledby="portfolio-index-title">
      <h2 id="portfolio-index-title">Areas of work</h2>
      <ul
        className="portfolio-areas"
        id="portfolio-area-cards"
        ref={rail}
        onScroll={updateActive}
        onFocusCapture={() => setPaused(true)}
        onPointerDown={() => setPaused(true)}
        onWheel={(event) => {
          if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) setPaused(true);
        }}
      >
        {portfolioAreas.map(({ title, href, image }) => (
          <li key={href}>
            <a className="area-link" href={href}>
              <div className="area-photo">
                <img src={image} alt="" width={1080} height={720} loading="lazy" />
              </div>
              <span className="area-label">
                {title}<span className="area-arrow" aria-hidden="true">↗</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="carousel-controls" role="group" aria-label="Areas of work controls">
        <div className="carousel-position" role="img" aria-label={`Card ${active + 1} of ${portfolioAreas.length}`}>
          {portfolioAreas.map(({ href }, index) => (
            <span key={href} className={index === active ? "is-current" : undefined} aria-hidden="true" />
          ))}
        </div>
        <button className="carousel-pause" type="button" aria-controls="portfolio-area-cards" onClick={() => setPaused(!paused)}>
          {paused ? "Play" : "Pause"}
        </button>
        <button type="button" aria-label="Previous card" aria-controls="portfolio-area-cards" onClick={() => moveBy(-1)}>←</button>
        <button type="button" aria-label="Next card" aria-controls="portfolio-area-cards" onClick={() => moveBy(1)}>→</button>
      </div>
    </nav>
  );
}
