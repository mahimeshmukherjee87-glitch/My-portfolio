import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const netlifyConfig = readFileSync(resolve(process.cwd(), "netlify.toml"), "utf8");
const redirectFile = readFileSync(resolve(process.cwd(), "public/_redirects"), "utf8");
const headerFile = readFileSync(resolve(process.cwd(), "public/_headers"), "utf8");
const securityHeaders = JSON.parse(
  readFileSync(resolve(process.cwd(), "config/security-headers.json"), "utf8"),
) as Record<string, string>;
const packageConfig = JSON.parse(
  readFileSync(resolve(process.cwd(), "package.json"), "utf8"),
) as { engines: { node: string } };

describe("Netlify production configuration", () => {
  it("uses the documented Vite build, publish directory, and Node.js 24", () => {
    expect(netlifyConfig).toContain("[build]");
    expect(netlifyConfig).toContain('command = "npm run build"');
    expect(netlifyConfig).toContain('publish = "dist"');
    expect(netlifyConfig).toContain("[build.environment]");
    expect(netlifyConfig).toContain('NODE_VERSION = "24"');
    expect(packageConfig.engines.node).toBe("24.x");
  });

  it("rewrites only the four prerendered case-study routes", () => {
    const routes = [
      "worksync-ai",
      "bank-transaction-system",
      "music-streaming-backend",
      "imagify",
    ];
    const redirects = redirectFile
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith("#"))
      .map((line) => line.split(/\s+/));

    expect(redirects).toEqual(
      routes.map((route) => [`/projects/${route}`, `/projects/${route}/index.html`, "200"]),
    );
    expect(redirectFile).not.toContain("/* ");
    expect(redirectFile).not.toContain("! 200");
  });

  it("preserves the reviewed security headers and Formspree permissions", () => {
    const headers = Object.fromEntries(
      headerFile
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line.includes(":"))
        .map((line) => {
          const separator = line.indexOf(":");
          return [line.slice(0, separator), line.slice(separator + 1).trim()];
        }),
    );

    expect(headers).toEqual(securityHeaders);
    expect(headers["Content-Security-Policy"]).toContain(
      "form-action 'self' https://formspree.io",
    );
    expect(headers["Content-Security-Policy"]).toContain(
      "connect-src 'self' https://formspree.io",
    );
    expect(netlifyConfig).not.toContain("VITE_SITE_URL");
  });
});
