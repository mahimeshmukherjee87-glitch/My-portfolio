import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navigationItems } from "../../config/navigation";
import { profile } from "../../data/profile";
import type { Theme } from "../../types/theme";
import { Container } from "../common/Container";

interface NavbarProps {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
}

export function Navbar({ theme, onThemeChange }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <header className="site-header">
      <Container className="nav-shell">
        <a aria-label={`${profile.name}, home`} className="brand" href="#home">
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
            <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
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
