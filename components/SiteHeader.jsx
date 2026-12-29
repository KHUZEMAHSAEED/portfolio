"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useShell } from "./Shell";
import { IconDownload, IconMenu, IconClose } from "./Icons";

const NAV = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "faq", label: "FAQ" },
];

export default function SiteHeader({ name, title, resume }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { openContact } = useShell();
  const [menuOpen, setMenuOpen] = useState(false);
  const [section, setSection] = useState(null);

  // Mark the section crossing the upper third of the screen as current.
  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setSection(e.target.id);
          else setSection((s) => (s === e.target.id ? null : s));
        }
      },
      { rootMargin: "-30% 0px -69% 0px" }
    );
    for (const { id } of NAV) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    const wide = window.matchMedia("(min-width: 961px)");
    const onWide = () => wide.matches && setMenuOpen(false);
    document.documentElement.classList.add("menu-open");
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.documentElement.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header ${menuOpen ? "is-open" : ""}`}>
      <div className="wrap header-inner">
        <Link className="brand" href="/" aria-label={`${name}, home`} onClick={closeMenu}>
          <span className="brand-name">{name}</span>
          <span className="brand-role">{title}</span>
        </Link>

        <nav id="primary-nav" className="header-nav" aria-label="Primary">
          {NAV.map(({ id, label }) => {
            const current = isHome && section === id;
            return (
              <a
                key={id}
                href={isHome ? `#${id}` : `/#${id}`}
                aria-current={current ? "location" : undefined}
                onClick={closeMenu}
              >
                {label}
              </a>
            );
          })}
          <Link
            href="/projects"
            aria-current={pathname === "/projects" ? "page" : pathname.startsWith("/projects") ? "true" : undefined}
            onClick={closeMenu}
          >
            All projects
          </Link>
          <a className="nav-cv" href={resume} download="Khuzemah_Saeed_Resume.pdf" onClick={closeMenu}>
            Download CV
          </a>
        </nav>

        <div className="header-actions">
          <a className="btn btn-quiet btn-sm header-cv" href={resume} download="Khuzemah_Saeed_Resume.pdf">
            <IconDownload size={16} /> CV
          </a>
          <button type="button" className="btn btn-primary btn-sm header-contact" onClick={openContact}>
            Contact
          </button>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <IconClose size={22} /> : <IconMenu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
