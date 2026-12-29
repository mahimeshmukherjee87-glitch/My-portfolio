import { renderToString } from "react-dom/server";
import { createElement, Suspense } from "react";
import { AppShell } from "./components/layout/AppShell";
import { projects } from "./data/projects";
import { getPageMetadata } from "./lib/seo";
import HomePage from "./pages/HomePage";
import ProjectPage from "./pages/ProjectPage";
import { resolvePortfolioRoute } from "./config/routes";

export const staticRoutes = [
  "/",
  ...projects.flatMap((project) => (project.caseStudyUrl ? [project.caseStudyUrl] : [])),
];

export { getPageMetadata };

export async function renderPage(pathname: string, siteUrl?: string) {
  const route = resolvePortfolioRoute(pathname);
  const project =
    route.type === "project"
      ? projects.find((candidate) => candidate.id === route.projectId)
      : undefined;
  const page =
    route.type === "home"
      ? createElement(HomePage)
      : createElement(ProjectPage, { project });
  const metadata = getPageMetadata(pathname, siteUrl);

  return {
    html: renderToString(
      <AppShell
        initialTheme="dark"
        isCaseStudyPage={route.type !== "home"}
        pageTitle={metadata.title}
      >
        <Suspense
          fallback={
            <div aria-live="polite" className="page-loading" role="status">
              Loading page content…
            </div>
          }
        >
          {page}
        </Suspense>
      </AppShell>,
    ),
    metadata,
  };
}
