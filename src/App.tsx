import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { ProjectNotFound, ProjectCaseStudy } from "./components/sections/ProjectCaseStudy";
import { AboutSection } from "./components/sections/AboutSection";
import { ContactSection } from "./components/sections/ContactSection";
import { EducationSection } from "./components/sections/EducationSection";
import { ExperienceSection } from "./components/sections/ExperienceSection";
import { HeroSection } from "./components/sections/HeroSection";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { SkillsSection } from "./components/sections/SkillsSection";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { profile } from "./data/profile";
import { projects } from "./data/projects";
import { resolvePortfolioRoute } from "./config/routes";
import type { Theme } from "./types/theme";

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

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const route = resolvePortfolioRoute(window.location.pathname);
  const isCaseStudyPage = route.type !== "home";
  const selectedProject =
    route.type === "project"
      ? projects.find((project) => project.id === route.projectId)
      : undefined;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;

    const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.content = theme === "dark" ? "#0b1120" : "#f5f7fb";
    }

    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Theme still works for the current page when browser storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    document.title = selectedProject
      ? `${selectedProject.name} Case Study | ${profile.name}`
      : isCaseStudyPage
        ? `Project Not Found | ${profile.name}`
        : `${profile.name} — ${profile.title}`;
  }, [isCaseStudyPage, selectedProject]);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar isCaseStudyPage={isCaseStudyPage} onThemeChange={setTheme} theme={theme} />
      <main id="main-content">
        {route.type === "home" ? (
          <>
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ExperienceSection />
            <ProjectsSection />
            <EducationSection />
            <ContactSection />
          </>
        ) : selectedProject ? (
          <ProjectCaseStudy project={selectedProject} />
        ) : (
          <ProjectNotFound />
        )}
      </main>
      <Footer isCaseStudyPage={isCaseStudyPage} />
    </MotionConfig>
  );
}
