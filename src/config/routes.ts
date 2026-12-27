export type PortfolioRoute =
  { type: "home" } | { type: "project"; projectId: string } | { type: "not-found" };

export function resolvePortfolioRoute(pathname: string): PortfolioRoute {
  if (pathname === "/" || pathname === "/index.html") {
    return { type: "home" };
  }

  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  if (!match?.[1]) {
    return { type: "not-found" };
  }

  try {
    return { type: "project", projectId: decodeURIComponent(match[1]) };
  } catch {
    return { type: "project", projectId: match[1] };
  }
}
