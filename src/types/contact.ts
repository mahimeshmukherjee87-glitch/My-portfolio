export const contactSubjectOptions = [
  "Job Opportunity",
  "Internship Opportunity",
  "Freelance Project",
  "Project Collaboration",
  "General Inquiry",
] as const;

export type ContactSubject = (typeof contactSubjectOptions)[number];

export interface ContactFormValues {
  name: string;
  email: string;
  subject: ContactSubject | "";
  message: string;
}

export type ContactField = keyof ContactFormValues;

export type ContactFormErrors = Partial<Record<ContactField, string>>;

export type ContactDeliveryResult =
  | { ok: true }
  | {
      ok: false;
      reason: "not-configured" | "rate-limited" | "rejected" | "network";
    };
