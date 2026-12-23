import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import App from "../App";

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  document.documentElement.dataset.theme = "dark";
  document.documentElement.style.colorScheme = "dark";
  document.querySelector('meta[name="theme-color"]')?.remove();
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

  it("shows the verified WorkSync AI repository and hides its unavailable live demo", () => {
    render(<App />);

    expect(
      screen
        .getByRole("link", { name: "Source code for WorkSync AI" })
        .getAttribute("href"),
    ).toBe("https://github.com/mahimeshmukherjee87-glitch/WorkSync-AI-");
    expect(screen.queryByRole("link", { name: "Live demo for WorkSync AI" })).toBeNull();
    expect(screen.getByText("Mongoose")).toBeTruthy();
    expect(screen.getByText("Authentication and session security")).toBeTruthy();
    expect(screen.getByText("Workspace membership and authorization")).toBeTruthy();
    expect(
      screen.getByRole("button", { name: "Download Resume" }).hasAttribute("disabled"),
    ).toBe(true);
    expect(
      screen.getByRole("link", { name: "Source code for Bank Transaction System" }),
    ).toBeTruthy();
  });
});
