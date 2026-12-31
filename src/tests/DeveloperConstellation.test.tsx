import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { DeveloperConstellation } from "../components/hero/DeveloperConstellation";

const originalMatchMedia = window.matchMedia;

function setMotionPreference(matches: boolean) {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: () => ({ matches }),
  });
}

function mockConstellationBounds(element: HTMLElement) {
  const bounds = {
    left: 0,
    top: 0,
    right: 100,
    bottom: 100,
    width: 100,
    height: 100,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  };
  element.getBoundingClientRect = () => bounds;
}

function movePointer(element: HTMLElement, pointerType: string) {
  const event = new Event("pointermove", { bubbles: true });
  Object.assign(event, { pointerType, clientX: 75, clientY: 25 });
  fireEvent(element, event);
}

afterEach(() => {
  cleanup();
  if (originalMatchMedia) {
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: originalMatchMedia,
    });
  } else {
    Reflect.deleteProperty(window, "matchMedia");
  }
});

describe("developer constellation", () => {
  it("responds subtly to mouse movement", () => {
    setMotionPreference(false);
    render(<DeveloperConstellation />);
    const constellation = screen.getByRole("img", {
      name: /Interactive coding constellation/,
    });
    mockConstellationBounds(constellation);

    movePointer(constellation, "mouse");

    expect(constellation.style.getPropertyValue("--pointer-x")).toBe("7.0px");
    expect(constellation.style.getPropertyValue("--pointer-y")).toBe("-7.0px");
  });

  it("does not move the core or glow in response to touch even when motion is enabled", () => {
    setMotionPreference(false);
    render(<DeveloperConstellation />);
    const constellation = screen.getByRole("img", {
      name: /Interactive coding constellation/,
    });
    mockConstellationBounds(constellation);

    movePointer(constellation, "touch");

    expect(constellation.style.getPropertyValue("--pointer-x")).toBe("");
    expect(constellation.style.getPropertyValue("--pointer-y")).toBe("");
  });

  it("does not move the core or glow when reduced motion is requested", () => {
    setMotionPreference(true);
    render(<DeveloperConstellation />);
    const constellation = screen.getByRole("img", {
      name: /Interactive coding constellation/,
    });
    mockConstellationBounds(constellation);

    movePointer(constellation, "mouse");

    expect(constellation.style.getPropertyValue("--pointer-x")).toBe("");
    expect(constellation.style.getPropertyValue("--pointer-y")).toBe("");
  });
});
