"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import { nav, primaryNav, site } from "@/lib/site";
import { ChevronDown, CloseIcon, MenuIcon, PhoneIcon, SearchIcon } from "./icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // Switch to the solid (translucent black) header once the user has scrolled
    // past half of the hero; fall back to half the viewport if there's no hero.
    const onScroll = () => {
      const hero = document.querySelector<HTMLElement>(".hero");
      const threshold = (hero ? hero.offsetHeight : window.innerHeight) / 2;
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header className={`header${scrolled ? " header--scrolled" : ""}`}>
        <Logo />

        <nav className="header__nav" aria-label="Primary">
          <ul className="header__links">
            {primaryNav.map((item) => (
              <li key={item.label} className="header__item">
                <a href={item.href} className="header__link">
                  {item.label}
                  {item.children && <ChevronDown size={14} />}
                </a>
                {item.children && (
                  <div className="dropdown">
                    {item.children.map((c) => (
                      <a key={c.href + c.label} href={c.href}>
                        {c.label}
                      </a>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <a href="#services" className="btn btn--ghost header__search">
            <SearchIcon size={16} /> Exterior Services
          </a>
          <a href={site.quoteHref} className="btn btn--white">
            Get My Free Quote
          </a>
          <a href={site.phoneHref} className="btn btn--ghost btn--icon" aria-label={`Call ${site.phone}`}>
            <PhoneIcon size={17} />
          </a>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
          >
            Menu <MenuIcon size={18} />
          </button>
        </div>
      </header>

      <div id="site-menu" className={`menu${menuOpen ? " menu--open" : ""}`} aria-hidden={!menuOpen}>
        <div className="menu__top">
          <Logo />
          <button type="button" className="btn btn--ghost" onClick={() => setMenuOpen(false)}>
            Close <CloseIcon size={16} />
          </button>
        </div>
        <div className="menu__grid">
          {nav.map((group) => (
            <div key={group.label} className="menu__group">
              <a href={group.href} className="menu__title">
                {group.label}
              </a>
              {group.children?.map((c) => (
                <a key={c.href + c.label} href={c.href} className="menu__link">
                  {c.label}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="menu__foot">
          <a href={site.phoneHref}>{site.phone}</a>
          <span>{site.address}</span>
          <span>{site.license}</span>
        </div>
      </div>
    </>
  );
}
