"use client";

import { useEffect, useRef, useState } from "react";
import { portfolioAreas } from "@/content/portfolio";

const mobileCarousel = "(max-width: 767px)";
const reducedMotion = "(prefers-reduced-motion: reduce)";

function showCard(list: HTMLUListElement, index: number, behavior: ScrollBehavior) {
  const first = list.firstElementChild as HTMLElement;
  const target = list.children[index] as HTMLElement;
  list.scrollTo({ left: target.offsetLeft - first.offsetLeft, behavior });
}

export function PortfolioIndex() {
  const rail = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const previewDone = useRef(false);

  useEffect(() => {
    const list = rail.current;
    if (!list || !("IntersectionObserver" in window)) return;

    const mobile = window.matchMedia(mobileCarousel);
    const motion = window.matchMedia(reducedMotion);
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearTimeout(timer);
      if (!entry.isIntersecting || entry.intersectionRatio < 0.3 || previewDone.current || !mobile.matches || motion.matches || document.hidden) return;
      timer = window.setTimeout(() => {
        if (previewDone.current || !mobile.matches || motion.matches || document.hidden) return;
        previewDone.current = true;
        showCard(list, 1, "smooth");
        observer.disconnect();
      }, 160);
    }, { threshold: 0.3 });

    observer.observe(list);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  function stopPreview() { previewDone.current = true; }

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
    stopPreview();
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
        onFocusCapture={stopPreview}
        onPointerDown={stopPreview}
        onWheel={(event) => {
          if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) stopPreview();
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
        <button type="button" aria-label="Previous card" aria-controls="portfolio-area-cards" onClick={() => moveBy(-1)}>←</button>
        <button type="button" aria-label="Next card" aria-controls="portfolio-area-cards" onClick={() => moveBy(1)}>→</button>
      </div>
    </nav>
  );
}
