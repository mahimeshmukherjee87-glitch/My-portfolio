import { useEffect, useState, type ReactNode } from "react";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { ScrollProgressBar } from "./ScrollProgressBar";
import type { Theme } from "../../types/theme";

interface AppShellProps {
  children: ReactNode;
  initialTheme?: Theme;
  isCaseStudyPage: boolean;
  pageTitle: string;
}

function getInitialTheme(): Theme {
  try {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      return savedTheme;
    }
  } catch {
    // Fall back to the HTML default when browser storage is unavailable.
  }

  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function AppShell({
  children,
  initialTheme,
  isCaseStudyPage,
  pageTitle,
}: AppShellProps) {
  const [theme, setTheme] = useState<Theme>(initialTheme ?? getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;

    const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.content = theme === "dark" ? "#08151d" : "#f6faf8";
    }

    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Theme still works for the current page when browser storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    document.title = pageTitle;
  }, [pageTitle]);

  return (
    <>
      <ScrollProgressBar />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar isCaseStudyPage={isCaseStudyPage} onThemeChange={setTheme} theme={theme} />
      <main id="main-content">{children}</main>
      <Footer isCaseStudyPage={isCaseStudyPage} />
    </>
  );
}
