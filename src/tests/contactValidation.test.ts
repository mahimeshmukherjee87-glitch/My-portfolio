import { describe, expect, it } from "vitest";
import {
  contactFieldLimits,
  normalizeContactValues,
  validateContactValues,
} from "../lib/contactValidation";
import type { ContactFormValues } from "../types/contact";

const validValues: ContactFormValues = {
  name: "Mahimesh Mukherjee",
  email: "mahi@example.com",
  subject: "Job Opportunity",
  message: "I would like to discuss a role with your team.",
};

describe("contact form validation", () => {
  it("trims surrounding whitespace before validating submitted fields", () => {
    const values = {
      ...validValues,
      name: "  Mahimesh Mukherjee  ",
      email: "  mahi@example.com  ",
      message: "  I would like to talk.  ",
    };

    expect(normalizeContactValues(values)).toEqual({
      ...validValues,
      name: "Mahimesh Mukherjee",
      email: "mahi@example.com",
      message: "I would like to talk.",
    });
    expect(validateContactValues(values)).toEqual({});
  });

  it("reports all required fields when they are empty or whitespace", () => {
    expect(
      validateContactValues({ name: " ", email: "", subject: "", message: "\n" }),
    ).toEqual({
      name: "Enter your full name.",
      email: "Enter your email address.",
      subject: "Choose a subject.",
      message: "Enter a message.",
    });
  });

  it("rejects malformed email addresses and unknown subject values", () => {
    expect(
      validateContactValues({
        ...validValues,
        email: "not-an-email",
        subject: "Please hire me" as ContactFormValues["subject"],
      }),
    ).toEqual({
      email: "Enter a valid email address.",
      subject: "Choose one of the listed subjects.",
    });
  });

  it("enforces the maximum name, email, and message lengths", () => {
    const errors = validateContactValues({
      ...validValues,
      name: "n".repeat(contactFieldLimits.name + 1),
      email: `${"a".repeat(contactFieldLimits.email - 10)}@example.com`,
      message: "m".repeat(contactFieldLimits.message + 1),
    });

    expect(errors).toEqual({
      name: `Use ${contactFieldLimits.name} characters or fewer.`,
      email: `Use ${contactFieldLimits.email} characters or fewer.`,
      message: `Use ${contactFieldLimits.message} characters or fewer.`,
    });
  });
});
