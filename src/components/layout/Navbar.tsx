import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Menu, Sun, X } from "lucide-react";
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
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navigationRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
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

    // A scrollable landscape menu should start at Home whenever it reopens.
    if (navigationRef.current) navigationRef.current.scrollTop = 0;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    function handleOutsidePointer(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleEscape);
    document.addEventListener("pointerdown", handleOutsidePointer);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("pointerdown", handleOutsidePointer);
    };
  }, [menuOpen]);

  function focusNavigationTarget(href: string) {
    const section = document.querySelector<HTMLElement>(href);
    const heading = section?.querySelector<HTMLElement>("h1, h2");
    if (!heading) return;

    const hadTabIndex = heading.hasAttribute("tabindex");
    if (!hadTabIndex) heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    if (!hadTabIndex) {
      heading.addEventListener("blur", () => heading.removeAttribute("tabindex"), {
        once: true,
      });
    }
  }

  return (
    <header
      className={`site-header${menuOpen ? " has-open-menu" : ""}`}
      onBlur={(event) => {
        if (
          menuOpen &&
          event.relatedTarget instanceof Node &&
          !headerRef.current?.contains(event.relatedTarget)
        ) {
          setMenuOpen(false);
        }
      }}
      ref={headerRef}
    >
      <Container className="nav-shell">
        <a
          aria-label={`M. ${profile.name}`}
          className="brand"
          href={isCaseStudyPage ? "/#home" : "#home"}
        >
          <span aria-hidden="true" className="brand-mark">
            M.
          </span>
          <span className="brand-name">Mahimesh Mukherjee</span>
        </a>

        <div className="nav-actions">
          <button
            aria-label="Toggle color theme"
            className="theme-toggle"
            onClick={() => onThemeChange(nextTheme)}
            type="button"
          >
            <Sun aria-hidden="true" size={17} />
            <span className="theme-toggle-label">Theme</span>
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
            <motion.span
              animate={{ rotate: menuOpen ? 90 : 0 }}
              className="nav-menu-icon"
              initial={false}
              transition={
                reduceMotion ? { duration: 0 } : { duration: 0.18, ease: "easeOut" }
              }
            >
              {menuOpen ? (
                <X aria-hidden="true" size={20} />
              ) : (
                <Menu aria-hidden="true" size={20} />
              )}
            </motion.span>
          </button>
        </div>

        <nav
          aria-label="Main navigation"
          className={`nav-links${menuOpen ? " is-open" : ""}`}
          id="site-navigation"
          ref={navigationRef}
        >
          {navigationItems.map((item) => (
            <a
              key={item.href}
              aria-current={
                !isCaseStudyPage && activeHref === item.href ? "location" : undefined
              }
              className={
                !isCaseStudyPage && activeHref === item.href ? "is-active" : undefined
              }
              href={isCaseStudyPage ? `/${item.href}` : item.href}
              onClick={() => {
                if (!isCaseStudyPage) {
                  setActiveHref(item.href);
                  if (menuOpen) focusNavigationTarget(item.href);
                }
                setMenuOpen(false);
              }}
            >
              {item.label}
              {!isCaseStudyPage && activeHref === item.href && (
                <motion.span
                  aria-hidden="true"
                  className="nav-active-indicator"
                  initial={false}
                  layoutId={reduceMotion ? undefined : "active-nav-indicator"}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 520, damping: 38, mass: 0.65 }
                  }
                />
              )}
            </a>
          ))}
        </nav>
      </Container>
    </header>
  );
}
