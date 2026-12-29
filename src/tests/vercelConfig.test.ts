import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const vercelConfig = JSON.parse(
  readFileSync(resolve(process.cwd(), "vercel.json"), "utf8"),
) as {
  framework: string;
  installCommand: string;
  buildCommand: string;
  outputDirectory: string;
  rewrites: Array<{ source: string; destination: string }>;
  headers: Array<{ source: string; headers: Array<{ key: string; value: string }> }>;
};
const securityHeaders = JSON.parse(
  readFileSync(resolve(process.cwd(), "config/security-headers.json"), "utf8"),
) as Record<string, string>;
const packageConfig = JSON.parse(
  readFileSync(resolve(process.cwd(), "package.json"), "utf8"),
) as { engines: { node: string } };

describe("Vercel production configuration", () => {
  it("uses the expected Vite build and static output", () => {
    expect(vercelConfig.framework).toBe("vite");
    expect(vercelConfig.installCommand).toBe("npm ci");
    expect(vercelConfig.buildCommand).toBe("npm run build");
    expect(vercelConfig.outputDirectory).toBe("dist");
    expect(packageConfig.engines.node).toBe("24.x");
  });

  it("rewrites only the four prerendered project routes", () => {
    const routes = [
      "worksync-ai",
      "bank-transaction-system",
      "music-streaming-backend",
      "imagify",
    ];
    expect(vercelConfig.rewrites).toEqual(
      routes.map((route) => ({
        source: `/projects/${route}`,
        destination: `/projects/${route}/index.html`,
      })),
    );
    expect(
      vercelConfig.rewrites.some(({ source }) => source === "/*" || source === "/(.*)"),
    ).toBe(false);
  });

  it("applies the reviewed security headers without adding a site URL", () => {
    const headerRule = vercelConfig.headers.find(({ source }) => source === "/(.*)");
    expect(headerRule).toBeDefined();
    if (!headerRule) throw new Error("Vercel security header rule is missing.");
    expect(
      Object.fromEntries(headerRule.headers.map(({ key, value }) => [key, value])),
    ).toEqual(securityHeaders);
    expect(JSON.stringify(vercelConfig)).not.toContain("VITE_SITE_URL");
  });
});
