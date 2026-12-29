import { lazy, Suspense } from "react";
import { AppShell } from "./components/layout/AppShell";
import { resolvePortfolioRoute, type PortfolioRoute } from "./config/routes";
import { profile } from "./data/profile";
import { projects } from "./data/projects";
import type { Theme } from "./types/theme";

const HomePage = lazy(() => import("./pages/HomePage"));
const ProjectPage = lazy(() => import("./pages/ProjectPage"));

interface AppProps {
  pathname?: string;
  initialTheme?: Theme;
}

export default function App({ pathname, initialTheme }: AppProps = {}) {
  const currentPath =
    pathname ?? (typeof window === "undefined" ? "/" : window.location.pathname);
  const route: PortfolioRoute = resolvePortfolioRoute(currentPath);
  const isCaseStudyPage = route.type !== "home";
  const selectedProject =
    route.type === "project"
      ? projects.find((project) => project.id === route.projectId)
      : undefined;
  const pageTitle = selectedProject
    ? `${selectedProject.name} Case Study | ${profile.name}`
    : isCaseStudyPage
      ? `Project Not Found | ${profile.name}`
      : `${profile.name} | ${profile.title}`;

  return (
    <AppShell
      initialTheme={initialTheme}
      isCaseStudyPage={isCaseStudyPage}
      pageTitle={pageTitle}
    >
      <Suspense
        fallback={
          <div aria-live="polite" className="page-loading" role="status">
            Loading page content…
          </div>
        }
      >
        {route.type === "home" ? <HomePage /> : <ProjectPage project={selectedProject} />}
      </Suspense>
    </AppShell>
  );
}
