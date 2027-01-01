"use client";

import { useEffect, useState } from "react";
import { FEATURES } from "@/data/features";
import { useLanguage } from "./LanguageProvider";

export function SiteHeader() {
  const { language, setLanguage, content } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const { header } = content;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header id="header" className="site-header">
      <div className="container-wide header-inner">
        <a
          href="#home"
          className="brand-link"
          aria-label={header.homeLabel}
          onClick={closeMenu}
        >
          <img
            src={header.logo.src}
            alt={header.logo.alt}
            width={header.logo.width}
            height={header.logo.height}
            className="brand-logo"
            decoding="async"
          />
        </a>

        <div className="header-right">
          <nav
            id="nav-links"
            aria-label={header.navLabel}
            className={`site-nav${menuOpen ? " is-open" : ""}`}
          >
            <a href="#about" onClick={closeMenu}>
              {header.nav.about}
            </a>
            <a href="#sisterhood" onClick={closeMenu}>
              {header.nav.sisterhood}
            </a>
            <a href="#you-are-not-alone" onClick={closeMenu}>
              {content.programmes.items[0].title}
            </a>
            <a href="#share-your-story" onClick={closeMenu}>
              {header.nav.story}
            </a>
            <a href="#gallery" onClick={closeMenu}>
              {FEATURES[language].gallery.nav}
            </a>
            <a href="#connect" onClick={closeMenu}>
              {header.nav.connect}
            </a>
          </nav>

          <div
            className="lang-switch"
            role="group"
            aria-label={header.languageLabel}
          >
            <button
              type="button"
              className={`lang-btn${language === "en" ? " is-active" : ""}`}
              aria-pressed={language === "en"}
              onClick={() => setLanguage("en")}
            >
              EN
            </button>
            <span className="lang-sep" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              className={`lang-btn${language === "sw" ? " is-active" : ""}`}
              aria-pressed={language === "sw"}
              onClick={() => setLanguage("sw")}
            >
              SW
            </button>
          </div>

          <button
            type="button"
            className="menu-toggle"
            aria-label={header.toggleMenuLabel}
            aria-expanded={menuOpen}
            aria-controls="nav-links"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="menu-bars" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
