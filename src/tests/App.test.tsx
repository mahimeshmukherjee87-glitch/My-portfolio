import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import App from "../App";
import { profile } from "../data/profile";

const approvedPhotoUrl = profile.photoUrl;
const approvedResumeUrl = profile.resumeUrl;

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  document.documentElement.dataset.theme = "dark";
  document.documentElement.style.colorScheme = "dark";
  document.querySelector('meta[name="theme-color"]')?.remove();
  profile.photoUrl = approvedPhotoUrl;
  profile.resumeUrl = approvedResumeUrl;
});

describe("portfolio preview", () => {
  it("provides working in-page navigation for the primary sections", () => {
    render(<App />);

    const expectedLinks = [
      ["Home", "#home"],
      ["About", "#about"],
      ["Skills", "#skills"],
      ["Experience", "#experience"],
      ["Projects", "#projects"],
      ["Contact", "#contact"],
    ] as const;

    for (const [label, href] of expectedLinks) {
      expect(screen.getByRole("link", { name: label }).getAttribute("href")).toBe(href);
      expect(document.querySelector(href)).not.toBeNull();
    }
  });

  it("switches the document theme and persists the preference", () => {
    const themeColor = document.createElement("meta");
    themeColor.name = "theme-color";
    themeColor.content = "#0b1120";
    document.head.append(themeColor);
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Switch to light theme" }));

    expect(document.documentElement.dataset.theme).toBe("light");
    expect(
      document.querySelector('meta[name="theme-color"]')?.getAttribute("content"),
    ).toBe("#f5f7fb");
    expect(window.localStorage.getItem("portfolio-theme")).toBe("light");
    expect(screen.getByRole("button", { name: "Switch to dark theme" })).toBeTruthy();
  });

  it("restores a saved theme and exposes a keyboard reachable mobile menu", () => {
    window.localStorage.setItem("portfolio-theme", "light");
    render(<App />);

    expect(screen.getByRole("button", { name: "Switch to dark theme" })).toBeTruthy();

    const menuButton = screen.getByRole("button", { name: "Open navigation menu" });
    menuButton.focus();
    expect(document.activeElement).toBe(menuButton);
    fireEvent.click(menuButton);
    expect(menuButton.getAttribute("aria-expanded")).toBe("true");

    const navigation = screen.getByRole("navigation", { name: "Main navigation" });
    fireEvent.click(within(navigation).getByRole("link", { name: "Projects" }));
    expect(menuButton.getAttribute("aria-expanded")).toBe("false");
  });

  it("marks the active navigation link and closes the menu with Escape", () => {
    render(<App />);

    expect(screen.getByRole("link", { name: "Home" }).getAttribute("aria-current")).toBe(
      "location",
    );

    const menuButton = screen.getByRole("button", { name: "Open navigation menu" });
    fireEvent.click(menuButton);
    fireEvent.keyDown(document, { key: "Escape" });

    const closedMenuButton = screen.getByRole("button", { name: "Open navigation menu" });
    expect(document.activeElement).toBe(closedMenuButton);
    expect(closedMenuButton.getAttribute("aria-expanded")).toBe("false");
  });

  it("shows the requested introduction, verified social links, and About highlights", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: "Mahimesh Mukherjee" })).toBeTruthy();
    expect(screen.getByText("Junior Full-Stack Developer")).toBeTruthy();
    expect(screen.getByText("JavaScript & MERN Stack")).toBeTruthy();
    expect(
      screen
        .getAllByRole("link")
        .some((link) => link.getAttribute("href") === "https://github.com/Mahi-06-24"),
    ).toBe(true);
    expect(
      screen
        .getAllByRole("link")
        .some(
          (link) =>
            link.getAttribute("href") ===
            "https://www.linkedin.com/in/mahimesh-mukherjee-149428212/",
        ),
    ).toBe(true);
    expect(
      screen.getByRole("img", { name: "Mahimesh Mukherjee, profile photograph" }),
    ).toBeTruthy();
    expect(screen.getByText("MERN Stack development")).toBeTruthy();
    expect(screen.getByText("REST API development")).toBeTruthy();
  });

  it("serves the approved CV through enabled download links", () => {
    render(<App />);

    expect(profile.resumeUrl).toBe("/resume/Mahimesh_Mukherjee_CV.pdf");
    const resumeLinks = screen.getAllByRole("link", { name: "Download Resume" });
    expect(resumeLinks).toHaveLength(2);
    for (const link of resumeLinks) {
      expect(link.getAttribute("href")).toBe(profile.resumeUrl);
      expect(link.hasAttribute("download")).toBe(true);
    }

    const pdf = readFileSync(
      resolve(process.cwd(), "public/resume/Mahimesh_Mukherjee_CV.pdf"),
    );
    expect(pdf.subarray(0, 5).toString("ascii")).toBe("%PDF-");
  });

  it("uses centralized future photo and resume paths without changing the homepage", () => {
    profile.photoUrl = "/images/test-profile.webp";
    profile.resumeUrl = "/resume/Mahimesh_Mukherjee_CV.pdf";
    render(<App />);

    expect(
      screen
        .getByRole("img", { name: "Mahimesh Mukherjee, profile photograph" })
        .getAttribute("src"),
    ).toBe("/images/test-profile.webp");
    expect(screen.queryByRole("img", { name: /Profile photo placeholder/ })).toBeNull();

    const resumeLinks = screen.getAllByRole("link", { name: "Download Resume" });
    expect(resumeLinks).toHaveLength(2);
    for (const link of resumeLinks) {
      expect(link.getAttribute("href")).toBe("/resume/Mahimesh_Mukherjee_CV.pdf");
      expect(link.hasAttribute("download")).toBe(true);
    }
  });

  it("keeps the intentional photo placeholder available when no photo URL is configured", () => {
    profile.photoUrl = null;
    render(<App />);

    expect(screen.getByRole("img", { name: /Profile photo placeholder/ })).toBeTruthy();
  });

  it("keeps WorkSync AI project details without showing unavailable source or demo links", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: "WorkSync AI" })).toBeTruthy();
    expect(screen.queryByRole("link", { name: "Source code for WorkSync AI" })).toBeNull();
    expect(screen.queryByRole("link", { name: "Live demo for WorkSync AI" })).toBeNull();
    expect(screen.getByText("Mongoose")).toBeTruthy();
    expect(screen.getByText("Authentication and session security")).toBeTruthy();
    expect(screen.getByText("Workspace membership and authorization")).toBeTruthy();
    const resumeLinks = screen.getAllByRole("link", { name: "Download Resume" });
    expect(resumeLinks.length).toBeGreaterThan(0);
    expect(
      screen.getByRole("link", { name: "Source code for Bank Transaction System" }),
    ).toBeTruthy();
  });
});
