import {
  contactSubjectOptions,
  type ContactField,
  type ContactFormErrors,
  type ContactFormValues,
} from "../types/contact";

export const contactFieldLimits: Record<ContactField, number> = {
  name: 100,
  email: 254,
  subject: 64,
  message: 5000,
};

export function normalizeContactValues(values: ContactFormValues): ContactFormValues {
  return {
    name: values.name.trim(),
    email: values.email.trim(),
    subject: values.subject.trim() as ContactFormValues["subject"],
    message: values.message.trim(),
  };
}

export function validateContactValues(values: ContactFormValues): ContactFormErrors {
  const normalized = normalizeContactValues(values);
  const errors: ContactFormErrors = {};

  if (!normalized.name) {
    errors.name = "Enter your full name.";
  } else if (normalized.name.length > contactFieldLimits.name) {
    errors.name = `Use ${contactFieldLimits.name} characters or fewer.`;
  }

  if (!normalized.email) {
    errors.email = "Enter your email address.";
  } else if (normalized.email.length > contactFieldLimits.email) {
    errors.email = `Use ${contactFieldLimits.email} characters or fewer.`;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalized.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!normalized.subject) {
    errors.subject = "Choose a subject.";
  } else if (
    !contactSubjectOptions.includes(
      normalized.subject as (typeof contactSubjectOptions)[number],
    )
  ) {
    errors.subject = "Choose one of the listed subjects.";
  }

  if (!normalized.message) {
    errors.message = "Enter a message.";
  } else if (normalized.message.length > contactFieldLimits.message) {
    errors.message = `Use ${contactFieldLimits.message} characters or fewer.`;
  }

  return errors;
}
