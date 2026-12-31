import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import App from "../App";
import { certifications } from "../data/certifications";
import { education } from "../data/education";
import { experience } from "../data/experience";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { skillGroups } from "../data/skills";

const approvedPhotoUrl = profile.photoUrl;
const approvedResumeUrl = profile.resumeUrl;

class TestIntersectionObserver implements IntersectionObserver {
  static instances: TestIntersectionObserver[] = [];

  readonly root: Element | Document | null;
  readonly rootMargin: string;
  readonly thresholds: readonly number[];
  readonly targets = new Set<Element>();

  constructor(
    private readonly callback: IntersectionObserverCallback,
    options?: IntersectionObserverInit,
  ) {
    this.root = options?.root ?? null;
    this.rootMargin = options?.rootMargin ?? "0px";
    this.thresholds = Array.isArray(options?.threshold)
      ? options.threshold
      : [options?.threshold ?? 0];
    TestIntersectionObserver.instances.push(this);
  }

  observe(target: Element) {
    this.targets.add(target);
  }

  trigger(target: Element, isIntersecting = true, intersectionRatio = 0.5) {
    this.callback(
      [{ isIntersecting, intersectionRatio, target } as IntersectionObserverEntry],
      this,
    );
  }

  disconnect() {}

  takeRecords() {
    return [];
  }

  unobserve() {}
}

async function renderApp() {
  const rendered = render(<App />);
  const requestedPath = window.location.pathname.replace(/\/$/, "");
  const project = projects.find(
    (entry) => entry.caseStudyUrl?.replace(/\/$/, "") === requestedPath,
  );
  if (window.location.pathname.startsWith("/projects/") && !project) {
    await screen.findByRole(
      "heading",
      { name: "That case study could not be found." },
      { timeout: 5000 },
    );
  } else if (project) {
    await screen.findByRole("heading", { level: 1, name: project.name }, { timeout: 5000 });
  } else {
    await screen.findByRole("heading", { level: 1, name: profile.name }, { timeout: 5000 });
  }
  return rendered;
}

beforeAll(() => {
  vi.stubGlobal("IntersectionObserver", TestIntersectionObserver);
});

afterAll(() => {
  vi.unstubAllGlobals();
});

afterEach(() => {
  cleanup();
  TestIntersectionObserver.instances = [];
  vi.unstubAllEnvs();
  window.history.replaceState(null, "", "/");
  window.localStorage.clear();
  document.documentElement.dataset.theme = "dark";
  document.documentElement.style.colorScheme = "dark";
  document.querySelector('meta[name="theme-color"]')?.remove();
  profile.photoUrl = approvedPhotoUrl;
  profile.resumeUrl = approvedResumeUrl;
});

describe("portfolio preview", async () => {
  it("provides working in-page navigation for the primary sections", async () => {
    await renderApp();
    const navigation = screen.getByRole("navigation", { name: "Main navigation" });

    const expectedLinks = [
      ["Home", "#home"],
      ["About", "#about"],
      ["Skills", "#skills"],
      ["Experience", "#experience"],
      ["Projects", "#projects"],
      ["Education", "#education"],
      ["Contact", "#contact"],
    ] as const;

    for (const [label, href] of expectedLinks) {
      expect(
        within(navigation).getByRole("link", { name: label }).getAttribute("href"),
      ).toBe(href);
      expect(document.querySelector(href)).not.toBeNull();
    }
  });

  it("marks Education active when its section enters the navigation observer region", async () => {
    await renderApp();

    const navigation = screen.getByRole("navigation", { name: "Main navigation" });
    const educationSection = document.querySelector<HTMLElement>("#education");
    const educationLink = within(navigation).getByRole("link", { name: "Education" });
    const navigationObserver = TestIntersectionObserver.instances.find((observer) =>
      observer.targets.has(educationSection as HTMLElement),
    );

    expect(educationSection).not.toBeNull();
    expect(navigationObserver).toBeTruthy();
    act(() => navigationObserver?.trigger(educationSection as HTMLElement));

    expect(educationLink.getAttribute("aria-current")).toBe("location");
    expect(educationLink.querySelector(".nav-active-indicator")).not.toBeNull();
  });

  it("switches the document theme and persists the preference", async () => {
    const themeColor = document.createElement("meta");
    themeColor.name = "theme-color";
    themeColor.content = "#08151d";
    document.head.append(themeColor);
    await renderApp();

    const themeButton = screen.getByRole("button", { name: "Toggle color theme" });
    fireEvent.click(themeButton);

    expect(document.documentElement.dataset.theme).toBe("light");
    expect(
      document.querySelector('meta[name="theme-color"]')?.getAttribute("content"),
    ).toBe("#f6faf8");
    expect(window.localStorage.getItem("portfolio-theme")).toBe("light");
    expect(screen.getByRole("button", { name: "Toggle color theme" })).toBe(themeButton);
  });

  it("restores a saved theme and exposes a keyboard reachable mobile menu", async () => {
    window.localStorage.setItem("portfolio-theme", "light");
    await renderApp();

    expect(document.documentElement.dataset.theme).toBe("light");
    expect(screen.getByRole("button", { name: "Toggle color theme" })).toBeTruthy();

    const menuButton = screen.getByRole("button", { name: "Open navigation menu" });
    menuButton.focus();
    expect(document.activeElement).toBe(menuButton);
    fireEvent.click(menuButton);
    expect(menuButton.getAttribute("aria-expanded")).toBe("true");

    const navigation = screen.getByRole("navigation", { name: "Main navigation" });
    fireEvent.click(within(navigation).getByRole("link", { name: "Projects" }));
    expect(menuButton.getAttribute("aria-expanded")).toBe("false");
  });

  it("resets the scrollable mobile menu to its start when reopened", async () => {
    await renderApp();

    const menuButton = screen.getByRole("button", { name: "Open navigation menu" });
    const navigation = screen.getByRole("navigation", { name: "Main navigation" });
    fireEvent.click(menuButton);
    navigation.scrollTop = 100;
    fireEvent.click(menuButton);
    fireEvent.click(menuButton);

    expect(menuButton.getAttribute("aria-expanded")).toBe("true");
    expect(navigation.scrollTop).toBe(0);
  });

  it("marks the active navigation link and closes the menu with Escape", async () => {
    await renderApp();

    const navigation = screen.getByRole("navigation", { name: "Main navigation" });
    expect(
      within(navigation).getByRole("link", { name: "Home" }).getAttribute("aria-current"),
    ).toBe("location");
    expect(document.querySelector(".nav-active-indicator")).not.toBeNull();
    expect(document.querySelector(".scroll-progress-track")).not.toBeNull();

    const menuButton = screen.getByRole("button", { name: "Open navigation menu" });
    menuButton.focus();
    fireEvent.click(menuButton);
    expect(document.activeElement).toBe(menuButton);
    const firstNavigationLink = within(navigation).getByRole("link", { name: "Home" });
    expect(
      menuButton.compareDocumentPosition(firstNavigationLink) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    fireEvent.keyDown(document, { key: "Escape" });

    const closedMenuButton = screen.getByRole("button", { name: "Open navigation menu" });
    expect(document.activeElement).toBe(closedMenuButton);
    expect(closedMenuButton.getAttribute("aria-expanded")).toBe("false");
  });

  it("shows the requested introduction, verified social links, and About highlights", async () => {
    await renderApp();

    expect(screen.getByRole("heading", { name: "Mahimesh Mukherjee" })).toBeTruthy();
    expect(screen.getByText("Junior Full-Stack Developer")).toBeTruthy();
    expect(screen.getByText("Thoughtful interfaces. Reliable APIs.")).toBeTruthy();
    expect(screen.getByText("Secure backend systems.")).toBeTruthy();
    expect(
      screen.getByText(
        /B\.Tech Computer Science and Engineering graduate with internship experience in backend support, functional testing, and data validation\./,
      ),
    ).toBeTruthy();
    expect(screen.getByText("Open to Opportunities")).toBeTruthy();
    const coreTechnologies = screen.getByRole("list", { name: "Core technologies" });
    for (const technology of ["JavaScript", "React", "Node.js", "MongoDB"]) {
      expect(within(coreTechnologies).getByText(technology)).toBeTruthy();
    }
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
      screen.getByRole("img", { name: /Interactive coding constellation/ }),
    ).toBeTruthy();
    expect(screen.getByRole("link", { name: "Download CV" }).getAttribute("href")).toBe(
      profile.resumeUrl,
    );
    expect(screen.getByRole("link", { name: "Download CV" }).hasAttribute("download")).toBe(
      true,
    );
    expect(screen.queryByText(/public distribution/i)).toBeNull();
    expect(
      screen
        .getAllByRole("link", { name: "Contact" })
        .some((link) => link.getAttribute("href") === `mailto:${profile.email}`),
    ).toBe(true);
    expect(screen.getByText("MERN Stack development")).toBeTruthy();
    expect(screen.getByText("REST API development")).toBeTruthy();
  });

  it("renders the requested skill groups without listing TypeScript as a personal skill", async () => {
    await renderApp();

    const skills = screen.getByRole("region", { name: "Skills across the stack." });
    const expectedGroups = [
      "Programming Languages",
      "Frontend Development",
      "Backend & APIs",
      "Databases",
      "Testing & Quality Assurance",
      "DevOps & Development Tools",
      "Third-Party Integrations",
      "Additional Exposure",
    ];

    expect(skillGroups).toHaveLength(expectedGroups.length);
    for (const label of expectedGroups) {
      expect(within(skills).getByRole("heading", { name: label })).toBeTruthy();
    }
    expect(within(skills).getByText("React.js")).toBeTruthy();
    expect(within(skills).getByText("Role-Based Access Control")).toBeTruthy();
    expect(within(skills).getByText("Docker")).toBeTruthy();
    expect(within(skills).getByText("Jest")).toBeTruthy();
    expect(within(skills).queryByText("TypeScript")).toBeNull();
    expect(skills.querySelectorAll(".skill-tag-icon").length).toBeGreaterThan(0);

    const additionalExposure = skills.querySelector<HTMLElement>(".skill-card--additional");
    if (!additionalExposure) throw new Error("Expected Additional Exposure skill card");
    expect(within(additionalExposure).getByText("Docker")).toBeTruthy();
    expect(within(additionalExposure).getByText("Jest")).toBeTruthy();
    expect(additionalExposure.getAttribute("tabindex")).toBe("0");
  });

  it("presents verified profile, education, internship, and focus in the About bento grid", async () => {
    await renderApp();

    const about = screen.getByRole("region", {
      name: "Good software starts with clear thinking.",
    });
    const degree = education[0];
    const internship = experience[0];
    if (!degree || !internship)
      throw new Error("Expected verified education and internship data");

    expect(about.querySelectorAll(".about-bento-card")).toHaveLength(4);
    expect(within(about).getByRole("heading", { name: degree.program })).toBeTruthy();
    expect(within(about).getByText(degree.institution)).toBeTruthy();
    expect(within(about).getByText(`CGPA ${degree.cgpa}`)).toBeTruthy();
    expect(within(about).getByRole("heading", { name: internship.role })).toBeTruthy();
    expect(within(about).getByText(internship.company)).toBeTruthy();
    expect(within(about).getByText(internship.project)).toBeTruthy();
    expect(
      within(about).getByText("Security, maintainability, and clear interfaces."),
    ).toBeTruthy();
  });

  it("renders the internship timeline from the supplied experience details", async () => {
    await renderApp();

    const section = screen.getByRole("region", { name: "Learning by contributing." });
    const entry = experience[0];
    if (!entry) throw new Error("Expected one experience entry");

    expect(experience).toHaveLength(1);
    expect(within(section).getByRole("heading", { name: entry.role })).toBeTruthy();
    expect(within(section).getByText(entry.company)).toBeTruthy();
    expect(within(section).getByText("Internship")).toBeTruthy();
    expect(within(section).getByText(entry.period)).toBeTruthy();
    expect(within(section).getByText(entry.project)).toBeTruthy();
    expect(within(section).getByText(entry.location)).toBeTruthy();
    expect(section.querySelector(".experience-rail .timeline-dot")).toBeTruthy();
    expect(section.querySelector(".experience-rail .timeline-line")).toBeTruthy();
    expect(within(section).getByText("PROJECT CONTEXT")).toBeTruthy();
    expect(
      within(section).getByRole("list", {
        name: `${entry.company} internship responsibilities`,
      }),
    ).toBeTruthy();
    for (const responsibility of entry.highlights) {
      expect(within(section).getByText(responsibility)).toBeTruthy();
    }
  });

  it("shows education in reverse chronological order with the supplied CGPAs and locations", async () => {
    await renderApp();

    const section = screen.getByRole("region", { name: "A foundation for the work." });
    const educationCards = [...section.querySelectorAll(".education-card h4")];

    expect(education).toHaveLength(2);
    expect(educationCards.map((heading) => heading.textContent)).toEqual(
      education.map((entry) => entry.program),
    );
    expect(section.querySelector(".education-card--featured")).toBeTruthy();
    expect(section.textContent).toContain("CGPA 6.69");
    expect(section.textContent).toContain("CGPA 7.6");
    for (const entry of education) {
      expect(within(section).getByText(entry.institution)).toBeTruthy();
      expect(within(section).getByText(entry.location)).toBeTruthy();
      expect(within(section).getByText(entry.period)).toBeTruthy();
    }
  });

  it("links to the verified public Core Java certificate", async () => {
    await renderApp();

    expect(certifications).toHaveLength(1);
    const certification = certifications[0];
    if (!certification) throw new Error("Expected one certification entry");

    const certificateLink = screen.getByRole("link", {
      name: "View Core Java certificate",
    });
    expect(certificateLink.closest(".certification-card")).toBeTruthy();
    expect(certificateLink.getAttribute("href")).toBe(certification.certificateUrl);
    expect(certificateLink.getAttribute("target")).toBe("_blank");
    expect(certificateLink.getAttribute("rel")).toContain("noreferrer");
  });

  it("serves the approved CV through enabled download links", async () => {
    await renderApp();

    expect(profile.resumeUrl).toBe("/resume/Mahimesh_Mukherjee_CV.pdf");
    const resumeLinks = [
      screen.getByRole("link", { name: "Download CV" }),
      screen.getByRole("link", { name: "Download Resume" }),
    ];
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

  it("shows the contact channels and accessible message form", async () => {
    vi.stubEnv("VITE_CONTACT_FORM_ENDPOINT", "");
    await renderApp();

    const contact = screen.getByRole("region", { name: "Let’s build something useful." });
    expect(
      within(contact)
        .getByRole("link", { name: `Email ${profile.email}` })
        .getAttribute("href"),
    ).toBe(`mailto:${profile.email}`);
    expect(within(contact).getByText(profile.location)).toBeTruthy();
    expect(
      within(contact)
        .getByRole("link", { name: /LinkedIn\s*Professional profile/ })
        .getAttribute("href"),
    ).toBe(profile.linkedInUrl);
    expect(
      within(contact)
        .getByRole("link", { name: /GitHub\s*Code and repositories/ })
        .getAttribute("href"),
    ).toBe(profile.githubUrl);
    for (const label of ["Full name", "Email address", "Subject", "Message"]) {
      expect(within(contact).getByLabelText(label)).toBeTruthy();
    }
    expect(
      within(contact).getByRole("link", { name: "Download Resume" }).getAttribute("href"),
    ).toBe(profile.resumeUrl);
    expect(within(contact).getByText(/delivery is not configured yet/i)).toBeTruthy();
  });

  it("renders footer navigation, social links, and a back-to-top action", async () => {
    await renderApp();

    const footer = screen.getByRole("contentinfo");
    const footerNavigation = within(footer).getByRole("navigation", {
      name: "Footer navigation",
    });
    for (const [label, href] of [
      ["Home", "#home"],
      ["About", "#about"],
      ["Skills", "#skills"],
      ["Experience", "#experience"],
      ["Projects", "#projects"],
      ["Education", "#education"],
      ["Contact", "#contact"],
    ]) {
      expect(
        within(footerNavigation).getByRole("link", { name: label }).getAttribute("href"),
      ).toBe(href);
    }

    const socialLinks = within(footer).getByRole("group", { name: "Social links" });
    expect(
      within(socialLinks)
        .getByRole("link", { name: "GitHub profile" })
        .getAttribute("href"),
    ).toBe(profile.githubUrl);
    expect(
      within(socialLinks)
        .getByRole("link", { name: "LinkedIn profile" })
        .getAttribute("href"),
    ).toBe(profile.linkedInUrl);
    expect(
      within(socialLinks)
        .getByRole("link", { name: `Email ${profile.email}` })
        .getAttribute("href"),
    ).toBe(`mailto:${profile.email}`);
    expect(
      within(footer).getByRole("link", { name: "Back to top" }).getAttribute("href"),
    ).toBe("#home");
  });

  it("keeps the profile photo asset available while the hero uses the constellation", async () => {
    profile.resumeUrl = "/resume/Mahimesh_Mukherjee_CV.pdf";
    await renderApp();

    expect(profile.photoUrl).toBe("/images/profile.webp");
    expect(
      screen.queryByRole("img", { name: "Mahimesh Mukherjee, profile photograph" }),
    ).toBeNull();
    expect(
      screen.getByRole("img", { name: /Interactive coding constellation/ }),
    ).toBeTruthy();

    const resumeLinks = [
      screen.getByRole("link", { name: "Download CV" }),
      screen.getByRole("link", { name: "Download Resume" }),
    ];
    expect(resumeLinks).toHaveLength(2);
    for (const link of resumeLinks) {
      expect(link.getAttribute("href")).toBe("/resume/Mahimesh_Mukherjee_CV.pdf");
      expect(link.hasAttribute("download")).toBe(true);
    }
  });

  it("keeps WorkSync AI project details without showing unavailable source or demo links", async () => {
    await renderApp();

    const workSyncHeading = screen.getByRole("heading", {
      name: "WorkSync AI — Team Collaboration Platform",
    });
    const workSyncCard = workSyncHeading.closest("article");
    if (!workSyncCard) throw new Error("Expected a WorkSync AI project card");

    expect(
      within(workSyncCard).queryByRole("link", {
        name: "Source code for WorkSync AI — Team Collaboration Platform",
      }),
    ).toBeNull();
    expect(
      within(workSyncCard).queryByRole("link", {
        name: "Live demo for WorkSync AI — Team Collaboration Platform",
      }),
    ).toBeNull();
    expect(within(workSyncCard).getByText("Mongoose")).toBeTruthy();
    expect(within(workSyncCard).getByText("MongoDB transactions")).toBeTruthy();
    expect(within(workSyncCard).getByText("Responsive dashboard shell")).toBeTruthy();
    expect(workSyncCard.querySelectorAll(".project-tech-icon").length).toBeGreaterThan(0);
    expect(
      within(workSyncCard).getByRole("list", {
        name: "WorkSync AI — Team Collaboration Platform architecture layers",
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "Source code for Bank Transaction System" }),
    ).toBeTruthy();
  });

  it("renders the featured project before its architecture overview and links to each case study", async () => {
    await renderApp();

    const section = screen.getByRole("region", {
      name: "Projects, with the engineering behind them.",
    });
    expect(projects).toHaveLength(4);
    expect(section.querySelector(".featured-project")).toBeTruthy();
    expect(section.querySelectorAll(".project-card")).toHaveLength(3);
    expect(
      section
        .querySelector(".featured-project")
        ?.firstElementChild?.classList.contains("featured-project-content"),
    ).toBe(true);
    const featuredContent = section.querySelector<HTMLElement>(".featured-project-content");
    if (!featuredContent) throw new Error("Expected featured project details");
    expect(
      within(featuredContent).getByRole("list", {
        name: "WorkSync AI — Team Collaboration Platform technologies",
      }),
    ).toBeTruthy();
    expect(
      within(featuredContent).getByRole("link", {
        name: "View case study for WorkSync AI — Team Collaboration Platform",
      }),
    ).toBeTruthy();
    expect(
      within(section).getByRole("heading", {
        name: "WorkSync AI — Team Collaboration Platform",
      }),
    ).toBeTruthy();

    for (const project of projects) {
      expect(
        within(section)
          .getByRole("link", {
            name: `View case study for ${project.name}`,
          })
          .getAttribute("href"),
      ).toBe(project.caseStudyUrl);
    }
    expect(within(section).queryByRole("img")).toBeNull();
    expect(within(section).getAllByText("ARCHITECTURE OVERVIEW")).toHaveLength(1);
    expect(
      within(section).getByText(
        "A concise view of the verified technologies and system layers.",
      ),
    ).toBeTruthy();
    expect(within(section).queryByText(/owner-approved project screenshots/i)).toBeNull();
    for (const project of projects.filter((entry) => entry.status === "Not specified")) {
      const card = section.querySelector(`[aria-labelledby="${project.id}-title"]`);
      expect(card?.querySelector(".project-status")).toBeNull();
    }
  });

  it("shows repository actions only for publicly available repositories and hides all unverified demos", async () => {
    await renderApp();

    const section = screen.getByRole("region", {
      name: "Projects, with the engineering behind them.",
    });
    expect(
      within(section).queryByRole("link", {
        name: "Source code for WorkSync AI — Team Collaboration Platform",
      }),
    ).toBeNull();

    for (const project of projects.filter((entry) => entry.githubUrl)) {
      const sourceLink = within(section).getByRole("link", {
        name: `Source code for ${project.name}`,
      });
      expect(sourceLink.getAttribute("href")).toBe(project.githubUrl);
      expect(sourceLink.getAttribute("target")).toBe("_blank");
    }
    expect(within(section).queryByRole("link", { name: /Live demo for/ })).toBeNull();
  });

  it("renders a directly shareable case-study route and preserves homepage navigation anchors", async () => {
    window.history.replaceState(null, "", "/projects/worksync-ai");
    await renderApp();

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "WorkSync AI — Team Collaboration Platform",
      }),
    ).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Technical Architecture" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Implemented Features" })).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "Security and Authorization" }),
    ).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Testing and Verification" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Future Enhancements" })).toBeTruthy();
    expect(document.title).toContain(
      "WorkSync AI — Team Collaboration Platform Case Study",
    );

    const navigation = screen.getByRole("navigation", { name: "Main navigation" });
    for (const label of [
      "Home",
      "About",
      "Skills",
      "Experience",
      "Projects",
      "Education",
      "Contact",
    ]) {
      expect(
        within(navigation).getByRole("link", { name: label }).getAttribute("href"),
      ).toBe(`/#${label.toLowerCase()}`);
    }
    expect(
      screen.getByRole("link", { name: "Return to Projects" }).getAttribute("href"),
    ).toBe("/#projects");
    expect(
      within(screen.getByRole("contentinfo"))
        .getByRole("link", { name: "Back to top" })
        .getAttribute("href"),
    ).toBe("/#home");
    expect(
      screen.queryByRole("link", {
        name: "View case study for WorkSync AI — Team Collaboration Platform",
      }),
    ).toBeNull();
  });

  it("renders all four case studies with architecture overviews and only verified status badges", async () => {
    for (const project of projects) {
      cleanup();
      window.history.replaceState(null, "", project.caseStudyUrl ?? "/");
      const { unmount } = await renderApp();

      expect(screen.getByRole("heading", { level: 1, name: project.name })).toBeTruthy();
      if (project.status && project.status !== "Not specified") {
        expect(screen.getByText(`Project status: ${project.status}`)).toBeTruthy();
      } else {
        expect(screen.queryByText(/Project status:/)).toBeNull();
      }
      expect(screen.getAllByText("ARCHITECTURE OVERVIEW").length).toBeGreaterThan(0);
      expect(screen.queryByText(/owner-approved project screenshots/i)).toBeNull();
      expect(screen.getByRole("heading", { name: "Project Overview" })).toBeTruthy();
      expect(screen.getByRole("heading", { name: "Problem Statement" })).toBeTruthy();
      expect(screen.getByRole("heading", { name: "Technical Architecture" })).toBeTruthy();
      expect(screen.getByRole("heading", { name: "Implemented Features" })).toBeTruthy();
      expect(
        screen.getByRole("heading", { name: "Current Development Status" }),
      ).toBeTruthy();
      const technologyList = screen.getByRole("list", {
        name: `${project.name} technology stack`,
      });
      expect(technologyList.querySelectorAll(".project-tech-icon")).toHaveLength(
        project.technologies.length,
      );
      for (const layer of project.caseStudy?.architecture ?? []) {
        expect(screen.getByRole("heading", { name: layer.label })).toBeTruthy();
      }
      expect(screen.queryByRole("img", { name: /project preview/i })).toBeNull();
      expect(screen.queryByRole("link", { name: /Live demo for/ })).toBeNull();
      unmount();
    }
  });

  it("shows an accessible not-found page for unknown project deep links", async () => {
    window.history.replaceState(null, "", "/projects/not-a-project");
    await renderApp();

    expect(
      screen.getByRole("heading", { name: "That case study could not be found." }),
    ).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "Return to Projects" }).getAttribute("href"),
    ).toBe("/#projects");
  });
});
