import { describe, expect, it } from "vitest";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { getPageMetadata } from "../lib/seo";

describe("route SEO metadata", () => {
  it("provides unique titles and descriptions for the homepage and all case studies", () => {
    const routes = ["/", ...projects.map((project) => project.caseStudyUrl ?? "/")];
    const metadata = routes.map((route) => getPageMetadata(route));

    expect(new Set(metadata.map((page) => page.title)).size).toBe(routes.length);
    expect(new Set(metadata.map((page) => page.description)).size).toBe(routes.length);
    expect(metadata.every((page) => page.title && page.description)).toBe(true);
  });

  it("omits canonical and social image URLs until a production origin is configured", () => {
    const metadata = getPageMetadata("/");

    expect(metadata.canonicalUrl).toBeNull();
    expect(metadata.imageUrl).toBeNull();
    expect(metadata.structuredData).toMatchObject({
      "@type": "Person",
      name: profile.name,
      jobTitle: profile.title,
    });
  });

  it("creates absolute canonical and Open Graph image URLs from a configured origin", () => {
    const metadata = getPageMetadata("/projects/worksync-ai", "https://site.test");

    expect(metadata.canonicalUrl).toBe("https://site.test/projects/worksync-ai");
    expect(metadata.imageUrl).toBe("https://site.test/images/profile.webp");
    expect(metadata.openGraphType).toBe("article");
    expect(metadata.structuredData).toMatchObject({
      "@type": "CreativeWork",
      name: projects[0]?.name,
      url: "https://site.test/projects/worksync-ai",
    });
  });
});
