import { resolvePortfolioRoute } from "../config/routes";
import { profile } from "../data/profile";
import { projects } from "../data/projects";

export interface PageMetadata {
  title: string;
  description: string;
  canonicalUrl: string | null;
  imageUrl: string | null;
  openGraphType: "website" | "article";
  structuredData: Record<string, unknown>;
}

function absoluteUrl(siteUrl: string | undefined, path: string): string | null {
  if (!siteUrl) return null;
  return new URL(path, `${siteUrl.replace(/\/+$/, "")}/`).toString();
}

function personStructuredData(siteUrl?: string): Record<string, unknown> {
  const url = absoluteUrl(siteUrl, "/");
  const image = profile.photoUrl ? absoluteUrl(siteUrl, profile.photoUrl) : null;

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Howrah",
      addressRegion: "West Bengal",
      addressCountry: "IN",
    },
    sameAs: [profile.linkedInUrl, profile.githubUrl],
    ...(url ? { url } : {}),
    ...(image ? { image } : {}),
  };
}

export function getPageMetadata(pathname: string, siteUrl?: string): PageMetadata {
  const route = resolvePortfolioRoute(pathname);
  const project =
    route.type === "project"
      ? projects.find((candidate) => candidate.id === route.projectId)
      : undefined;
  const isProject = Boolean(project);
  const title = project
    ? `${project.name} Case Study | ${profile.name}`
    : route.type === "not-found"
      ? `Project Not Found | ${profile.name}`
      : `${profile.name} | ${profile.title}`;
  const description = project
    ? project.description
    : route.type === "not-found"
      ? "The requested project case study could not be found. Browse Mahimesh Mukherjee’s software projects."
      : `${profile.name} is a ${profile.title.toLowerCase()} based in ${profile.location}.`;
  // Netlify serves prerendered directory indexes at trailing-slash URLs.
  // Use the preferred route, not the incoming alias, to avoid canonicalizing to a redirect.
  const canonicalPath = route.type === "home" ? "/" : project?.caseStudyUrl;
  const canonicalUrl = canonicalPath ? absoluteUrl(siteUrl, canonicalPath) : null;
  const imageUrl =
    siteUrl && profile.photoUrl ? absoluteUrl(siteUrl, profile.photoUrl) : null;
  const person = personStructuredData(siteUrl);
  const structuredData = project
    ? {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: project.name,
        description: project.description,
        creator: person,
        inLanguage: "en",
        genre: "Software project case study",
        ...(canonicalUrl ? { url: canonicalUrl } : {}),
      }
    : person;

  return {
    title,
    description,
    canonicalUrl,
    imageUrl,
    openGraphType: isProject ? "article" : "website",
    structuredData,
  };
}
