import { describe, expect, it, vi } from "vitest";
import { isConfiguredFormspreeEndpoint, submitContactMessage } from "../lib/contactService";
import type { ContactFormValues } from "../types/contact";

const values: ContactFormValues = {
  name: "Mahimesh Mukherjee",
  email: "mahi@example.com",
  subject: "General Inquiry",
  message: "I would like to get in touch.",
};

describe("Formspree contact service", () => {
  it("accepts only HTTPS Formspree form endpoints", () => {
    expect(isConfiguredFormspreeEndpoint("https://formspree.io/f/Abc_123-xyz")).toBe(true);
    expect(isConfiguredFormspreeEndpoint(undefined)).toBe(false);
    expect(isConfiguredFormspreeEndpoint("http://formspree.io/f/Abc123")).toBe(false);
    expect(isConfiguredFormspreeEndpoint("https://example.com/f/Abc123")).toBe(false);
    expect(isConfiguredFormspreeEndpoint("https://name@formspree.io/f/Abc123")).toBe(false);
    expect(
      isConfiguredFormspreeEndpoint("https://formspree.io/f/Abc123?token=private"),
    ).toBe(false);
  });

  it("does not make a request when the configured endpoint is not HTTPS Formspree", async () => {
    const fetcher = vi.fn();

    await expect(
      submitContactMessage(values, "http://formspree.io/f/not-secure", fetcher),
    ).resolves.toEqual({ ok: false, reason: "not-configured" });
    expect(fetcher).not.toHaveBeenCalled();
  });
});
