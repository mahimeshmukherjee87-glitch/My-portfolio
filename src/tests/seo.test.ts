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

  it("canonicalizes both URL variants to the preferred trailing-slash paths", () => {
    const origin = "https://site.test";
    for (const project of projects) {
      const path = project.caseStudyUrl;
      expect(path).toMatch(/\/$/);
      if (!path) throw new Error("Missing project case-study route");

      const expected = `${origin}${path}`;
      for (const alias of [path, path.replace(/\/$/, "")]) {
        const metadata = getPageMetadata(alias, origin);
        expect(metadata.canonicalUrl).toBe(expected);
        expect(metadata.structuredData).toMatchObject({ url: expected });
      }
    }
  });

  it("canonicalizes the home document alias and omits unknown-route canonicals", () => {
    const origin = "https://site.test";
    expect(getPageMetadata("/", origin).canonicalUrl).toBe(`${origin}/`);
    expect(getPageMetadata("/index.html", origin).canonicalUrl).toBe(`${origin}/`);
    expect(getPageMetadata("/projects/unknown", origin).canonicalUrl).toBeNull();
    expect(getPageMetadata("/unknown", origin).canonicalUrl).toBeNull();
  });

  it("creates absolute canonical and Open Graph image URLs from a configured origin", () => {
    const metadata = getPageMetadata("/projects/worksync-ai", "https://site.test");

    expect(metadata.canonicalUrl).toBe("https://site.test/projects/worksync-ai/");
    expect(metadata.imageUrl).toBe("https://site.test/images/profile.webp");
    expect(metadata.openGraphType).toBe("article");
    expect(metadata.structuredData).toMatchObject({
      "@type": "CreativeWork",
      name: projects[0]?.name,
      url: "https://site.test/projects/worksync-ai/",
    });
  });
});
