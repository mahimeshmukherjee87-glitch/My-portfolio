import { mkdir, readFile, writeFile } from "node:fs/promises";
import { isIP } from "node:net";
import { dirname, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { loadEnv } from "vite";

const projectRoot = process.cwd();
const outputDirectory = resolve(projectRoot, "dist");
const environment = loadEnv("production", projectRoot, "VITE_");

function normalizeSiteUrl(value) {
  if (!value?.trim()) return undefined;

  let url;
  try {
    url = new URL(value.trim());
  } catch {
    throw new Error("VITE_SITE_URL must be a valid HTTPS origin.");
  }

  const hostname = url.hostname.toLowerCase();
  const normalizedHostname = hostname.replace(/^\[|\]$/g, "");
  const localOrPlaceholder =
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname === "example.com" ||
    hostname.endsWith(".example.com") ||
    hostname === "example.org" ||
    hostname.endsWith(".example.org") ||
    hostname === "example.net" ||
    hostname.endsWith(".example.net") ||
    hostname.endsWith(".example") ||
    hostname.endsWith(".invalid") ||
    hostname.endsWith(".test") ||
    hostname.endsWith(".local") ||
    isIP(normalizedHostname) !== 0;

  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    (url.pathname !== "/" && url.pathname !== "") ||
    localOrPlaceholder
  ) {
    throw new Error(
      "VITE_SITE_URL must be a confirmed production HTTPS origin without a path, query, or fragment.",
    );
  }

  return url.origin;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("'", "&#39;");
}

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function renderSeoHead(metadata) {
  const tags = [
    `<meta name="description" content="${escapeHtml(metadata.description)}">`,
    '<meta name="robots" content="index,follow">',
    `<meta property="og:type" content="${metadata.openGraphType}">`,
    `<meta property="og:title" content="${escapeHtml(metadata.title)}">`,
    `<meta property="og:description" content="${escapeHtml(metadata.description)}">`,
    '<meta property="og:locale" content="en_IN">',
    `<meta name="twitter:card" content="${metadata.imageUrl ? "summary_large_image" : "summary"}">`,
    `<meta name="twitter:title" content="${escapeHtml(metadata.title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(metadata.description)}">`,
  ];

  if (metadata.canonicalUrl) {
    const canonical = escapeHtml(metadata.canonicalUrl);
    tags.push(`<link rel="canonical" href="${canonical}">`);
    tags.push(`<meta property="og:url" content="${canonical}">`);
  }

  if (metadata.imageUrl) {
    const image = escapeHtml(metadata.imageUrl);
    tags.push(`<meta property="og:image" content="${image}">`);
    tags.push(
      `<meta property="og:image:alt" content="Mahimesh Mukherjee, profile photograph">`,
    );
    tags.push(`<meta name="twitter:image" content="${image}">`);
    tags.push(
      `<meta name="twitter:image:alt" content="Mahimesh Mukherjee, profile photograph">`,
    );
  }

  const jsonLd = JSON.stringify(metadata.structuredData).replaceAll("<", "\\u003c");
  tags.push(`<script type="application/ld+json">${jsonLd}</script>`);
  return tags.join("\n    ");
}

function safeRoutePath(route) {
  if (!route.startsWith("/") || route.includes("\\")) {
    throw new Error(`Invalid prerender route: ${route}`);
  }
  const target = resolve(outputDirectory, `.${route}`, "index.html");
  if (
    !target.startsWith(`${outputDirectory}${sep}`) &&
    target !== resolve(outputDirectory, "index.html")
  ) {
    throw new Error(`Prerender route escaped dist: ${route}`);
  }
  return target;
}

const siteUrl = normalizeSiteUrl(process.env.VITE_SITE_URL ?? environment.VITE_SITE_URL);
const serverEntry = await import(
  pathToFileURL(resolve(projectRoot, ".phase6-ssr", "entry-server.js")).href
);
const template = await readFile(resolve(outputDirectory, "index.html"), "utf8");
const prerenderedPaths = [];
const canonicalUrls = [];

for (const route of serverEntry.staticRoutes) {
  const { html, metadata } = await serverEntry.renderPage(route, siteUrl);
  if (!/<h1\b/i.test(html) || /class="page-loading"|<template\s+data-msg=/i.test(html)) {
    throw new Error(`Route did not render complete server markup: ${route}`);
  }
  const target = safeRoutePath(route);
  const routeTemplate = template
    .replace(
      /<meta name="seo-template" content="pending"\s*\/?\s*>/i,
      renderSeoHead(metadata),
    )
    .replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(metadata.title)}</title>`)
    .replace(/<div id="root">\s*<\/div>/i, `<div id="root">${html}</div>`);

  if (
    !routeTemplate.includes(`<div id="root">${html}</div>`) ||
    routeTemplate.includes('name="seo-template"')
  ) {
    throw new Error(`Unable to inject prerendered markup or metadata for ${route}`);
  }

  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, routeTemplate, "utf8");
  prerenderedPaths.push(route);
  if (siteUrl) {
    if (!metadata.canonicalUrl) {
      throw new Error(`Missing canonical URL for prerendered route: ${route}`);
    }
    canonicalUrls.push(metadata.canonicalUrl);
  }
}

const robotsPath = resolve(outputDirectory, "robots.txt");
const robots = siteUrl
  ? `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
  : "User-agent: *\nAllow: /\n";
await writeFile(robotsPath, robots, "utf8");

if (siteUrl) {
  const entries = canonicalUrls
    .map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`)
    .join("\n");
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
  await writeFile(resolve(outputDirectory, "sitemap.xml"), sitemap, "utf8");
}

console.log(
  `Prerendered ${prerenderedPaths.length} route(s); ${siteUrl ? "canonical URLs and sitemap generated" : "canonical URLs and sitemap omitted until VITE_SITE_URL is confirmed"}.`,
);
