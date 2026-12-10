"use client";

import { useRef } from "react";

type NavLink = { label: string; href: string };

export function MobileMenu({ links }: { links: NavLink[] }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLElement>(null);

  return (
    <details
      className="mobile-menu"
      ref={menu}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menu.current?.open) {
          menu.current.open = false;
          toggle.current?.focus();
        }
      }}
    >
      <summary ref={toggle}>
        <span className="menu-open-label">Menu</span>
        <span className="menu-close-label">Close</span>
        <span className="menu-icon" aria-hidden="true" />
      </summary>
      <nav aria-label="Main navigation">
        {links.map(({ label, href }) => (
          <a key={href} href={href} onClick={() => {
            if (menu.current) menu.current.open = false;
            document.getElementById(href.slice(1))?.focus({ preventScroll: true });
          }}>{label}</a>
        ))}
      </nav>
    </details>
  );
}
