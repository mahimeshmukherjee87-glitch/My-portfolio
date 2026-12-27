import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navigationItems } from "../../config/navigation";
import { profile } from "../../data/profile";
import type { Theme } from "../../types/theme";
import { Container } from "../common/Container";

interface NavbarProps {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  isCaseStudyPage?: boolean;
}

export function Navbar({ theme, onThemeChange, isCaseStudyPage = false }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const nextTheme = theme === "dark" ? "light" : "dark";

  useEffect(() => {
    if (isCaseStudyPage) return;

    const sections = navigationItems
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((section): section is HTMLElement => section !== null);

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

        if (visibleSection) setActiveHref(`#${visibleSection.target.id}`);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.25, 0.5, 0.75] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isCaseStudyPage]);

  useEffect(() => {
    if (!menuOpen) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <Container className="nav-shell">
        <a
          aria-label={`${profile.name}, home`}
          className="brand"
          href={isCaseStudyPage ? "/#home" : "#home"}
        >
          <span aria-hidden="true" className="brand-mark">
            M.
          </span>
          <span className="brand-name">Mahimesh Mukherjee</span>
        </a>

        <nav
          aria-label="Main navigation"
          className={`nav-links${menuOpen ? " is-open" : ""}`}
          id="site-navigation"
        >
          {navigationItems.map((item) => (
            <a
              aria-current={
                !isCaseStudyPage && activeHref === item.href ? "location" : undefined
              }
              className={
                !isCaseStudyPage && activeHref === item.href ? "is-active" : undefined
              }
              href={isCaseStudyPage ? `/${item.href}` : item.href}
              key={item.href}
              onClick={() => {
                if (!isCaseStudyPage) setActiveHref(item.href);
                setMenuOpen(false);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            aria-label={`Switch to ${nextTheme} theme`}
            aria-pressed={theme === "light"}
            className="theme-toggle"
            onClick={() => onThemeChange(nextTheme)}
            type="button"
          >
            {theme === "dark" ? (
              <Sun aria-hidden="true" size={17} />
            ) : (
              <Moon aria-hidden="true" size={17} />
            )}
            <span className="theme-toggle-label">
              {theme === "dark" ? "Light" : "Dark"}
            </span>
          </button>
          <button
            aria-controls="site-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            ref={menuButtonRef}
            type="button"
          >
            {menuOpen ? (
              <X aria-hidden="true" size={20} />
            ) : (
              <Menu aria-hidden="true" size={20} />
            )}
          </button>
        </div>
      </Container>
    </header>
  );
}
