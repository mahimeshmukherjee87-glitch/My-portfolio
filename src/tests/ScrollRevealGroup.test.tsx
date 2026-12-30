import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const { useReducedMotionMock } = vi.hoisted(() => ({
  useReducedMotionMock: vi.fn<() => boolean | null>(),
}));

vi.mock("framer-motion", () => ({
  useReducedMotion: useReducedMotionMock,
}));

import { ScrollRevealGroup } from "../components/layout/ScrollRevealGroup";

class RevealIntersectionObserver implements IntersectionObserver {
  static instances: RevealIntersectionObserver[] = [];
  readonly root: Element | Document | null = null;
  readonly rootMargin: string;
  readonly thresholds: readonly number[];
  readonly observed = new Set<Element>();

  constructor(
    private readonly callback: IntersectionObserverCallback,
    options?: IntersectionObserverInit,
  ) {
    this.rootMargin = options?.rootMargin ?? "0px";
    this.thresholds = [(options?.threshold as number) ?? 0];
    RevealIntersectionObserver.instances.push(this);
  }

  disconnect() {
    this.observed.clear();
  }

  observe(target: Element) {
    this.observed.add(target);
  }

  takeRecords() {
    return [];
  }

  unobserve(target: Element) {
    this.observed.delete(target);
  }

  reveal(target: Element) {
    this.callback([{ isIntersecting: true, target } as IntersectionObserverEntry], this);
  }
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  useReducedMotionMock.mockReset();
  RevealIntersectionObserver.instances = [];
});

describe("homepage section reveals", () => {
  it("reveals a section when it enters the viewport", () => {
    useReducedMotionMock.mockReturnValue(false);
    vi.stubGlobal("IntersectionObserver", RevealIntersectionObserver);

    const { container } = render(
      <ScrollRevealGroup>
        <section className="section" aria-label="About">
          <h2>About</h2>
        </section>
      </ScrollRevealGroup>,
    );
    const section = screen.getByRole("region", { name: "About" });
    const observer = RevealIntersectionObserver.instances[0];

    expect(section.dataset.scrollReveal).toBe("pending");
    expect(observer?.observed.has(section)).toBe(true);
    observer?.reveal(section);
    expect(section.dataset.scrollReveal).toBe("visible");
    expect(container.querySelector(".scroll-reveal-group")).not.toBeNull();
  });

  it("leaves sections visible when reduced motion is requested", () => {
    useReducedMotionMock.mockReturnValue(true);
    vi.stubGlobal("IntersectionObserver", RevealIntersectionObserver);

    render(
      <ScrollRevealGroup>
        <section className="section" aria-label="About">
          <h2>About</h2>
        </section>
      </ScrollRevealGroup>,
    );

    expect(
      screen.getByRole("region", { name: "About" }).hasAttribute("data-scroll-reveal"),
    ).toBe(false);
    expect(RevealIntersectionObserver.instances).toHaveLength(0);
  });
});
