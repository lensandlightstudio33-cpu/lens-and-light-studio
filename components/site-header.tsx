"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { navigation } from "@/data/content";

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", isMenuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [isMenuOpen]);

  const menu = isMenuOpen && typeof document !== "undefined" ? createPortal(
    <div className="menu-panel" id="site-menu">
      <nav aria-label="Main navigation">
        {navigation.map((item) => (
          <Link href={item.href} key={item.href} onClick={() => setIsMenuOpen(false)}>
            {item.label}
          </Link>
        ))}
      </nav>
    </div>,
    document.body,
  ) : null;

  return <>
    <header className="site-header">
      <button
        aria-controls="site-menu"
        aria-expanded={isMenuOpen}
        className="menu-button"
        data-open={isMenuOpen}
        onClick={() => setIsMenuOpen((open) => !open)}
        type="button"
      >
        <span className="menu-icon" aria-hidden="true" />
        <span>{isMenuOpen ? "Close" : "Menu"}</span>
      </button>

      <Link className="book-button" href="/booking">
        Book a shoot
      </Link>

    </header>
    {menu}
  </>;
}
