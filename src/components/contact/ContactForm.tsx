import { useRef, useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import {
  isConfiguredFormspreeEndpoint,
  submitContactMessage,
} from "../../lib/contactService";
import {
  contactFieldLimits,
  normalizeContactValues,
  validateContactValues,
} from "../../lib/contactValidation";
import {
  contactSubjectOptions,
  type ContactDeliveryResult,
  type ContactField,
  type ContactFormErrors,
  type ContactFormValues,
} from "../../types/contact";
import { Button } from "../common/Button";

const emptyValues: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function deliveryMessage(result: ContactDeliveryResult): string {
  if (result.ok) return "Thanks, your message was accepted. I’ll follow up soon.";

  switch (result.reason) {
    case "not-configured":
      return "Message delivery is not configured yet. Please email me directly or use one of the social links.";
    case "rate-limited":
      return "The form is temporarily rate-limited. Wait a little, then try again.";
    case "rejected":
      return "The provider could not accept this message. Please review the fields and try again, or email me directly.";
    case "network":
      return "The message could not reach the provider. Your message was not submitted; please retry or email me directly.";
  }
}

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(emptyValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [feedback, setFeedback] = useState<ContactDeliveryResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const pendingRef = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;
  const deliveryConfigured = isConfiguredFormspreeEndpoint(endpoint);

  function updateField(field: ContactField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    setFeedback(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pendingRef.current) return;

    const normalized = normalizeContactValues(values);
    const nextErrors = validateContactValues(normalized);
    setErrors(nextErrors);
    setFeedback(null);

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = Object.keys(nextErrors)[0];
      if (firstInvalid) {
        formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      }
      return;
    }

    const formData = new FormData(event.currentTarget);
    const honeypot = formData.get("_gotcha");
    pendingRef.current = true;
    setIsSubmitting(true);

    try {
      const result = await submitContactMessage(
        normalized,
        endpoint,
        fetch,
        typeof honeypot === "string" ? honeypot : "",
      );
      setFeedback(result);
      if (result.ok) {
        setValues(emptyValues);
        setErrors({});
        formRef.current?.reset();
      }
    } finally {
      pendingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <div className="contact-form-card">
      <div className="contact-form-heading">
        <div>
          <p className="mono-label">SEND A MESSAGE</p>
          <h3>Tell me what you’re working on.</h3>
        </div>
        <span aria-hidden="true" className="contact-form-icon">
          <Send size={18} />
        </span>
      </div>
      <p
        className={`contact-form-config${deliveryConfigured ? " is-configured" : ""}`}
        role="status"
      >
        {deliveryConfigured
          ? "Messages are submitted securely through Formspree."
          : "Message delivery is not configured yet. You can still reach me through the email and social links."}
      </p>

      <form
        aria-busy={isSubmitting}
        className="contact-form"
        noValidate
        onSubmit={handleSubmit}
        ref={formRef}
      >
        <div aria-hidden="true" className="contact-honeypot">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            autoComplete="off"
            id="contact-website"
            name="_gotcha"
            tabIndex={-1}
            type="text"
          />
        </div>

        <div className="contact-form-grid">
          <div className="contact-field">
            <label htmlFor="contact-name">Full name</label>
            <input
              autoComplete="name"
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              aria-invalid={errors.name ? true : undefined}
              id="contact-name"
              maxLength={contactFieldLimits.name}
              name="name"
              onChange={(event) => updateField("name", event.target.value)}
              required
              value={values.name}
            />
            {errors.name ? (
              <span className="contact-field-error" id="contact-name-error" role="alert">
                {errors.name}
              </span>
            ) : null}
          </div>

          <div className="contact-field">
            <label htmlFor="contact-email">Email address</label>
            <input
              autoComplete="email"
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              aria-invalid={errors.email ? true : undefined}
              autoCapitalize="none"
              id="contact-email"
              maxLength={contactFieldLimits.email}
              name="email"
              onChange={(event) => updateField("email", event.target.value)}
              required
              type="email"
              value={values.email}
            />
            {errors.email ? (
              <span className="contact-field-error" id="contact-email-error" role="alert">
                {errors.email}
              </span>
            ) : null}
          </div>

          <div className="contact-field contact-field--full">
            <label htmlFor="contact-subject">Subject</label>
            <select
              aria-describedby={errors.subject ? "contact-subject-error" : undefined}
              aria-invalid={errors.subject ? true : undefined}
              id="contact-subject"
              name="subject"
              onChange={(event) =>
                updateField("subject", event.target.value as ContactFormValues["subject"])
              }
              required
              value={values.subject}
            >
              <option disabled value="">
                Choose a subject
              </option>
              {contactSubjectOptions.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
            {errors.subject ? (
              <span className="contact-field-error" id="contact-subject-error" role="alert">
                {errors.subject}
              </span>
            ) : null}
          </div>

          <div className="contact-field contact-field--full">
            <label htmlFor="contact-message">Message</label>
            <textarea
              aria-describedby={errors.message ? "contact-message-error" : undefined}
              aria-invalid={errors.message ? true : undefined}
              id="contact-message"
              maxLength={contactFieldLimits.message}
              name="message"
              onChange={(event) => updateField("message", event.target.value)}
              required
              rows={5}
              value={values.message}
            />
            {errors.message ? (
              <span className="contact-field-error" id="contact-message-error" role="alert">
                {errors.message}
              </span>
            ) : null}
            <span className="contact-field-hint">
              {values.message.length}/{contactFieldLimits.message} characters
            </span>
          </div>
        </div>

        {feedback ? (
          <p
            className={`contact-form-feedback${feedback.ok ? " is-success" : " is-error"}`}
            role={feedback.ok ? "status" : "alert"}
          >
            {deliveryMessage(feedback)}
          </p>
        ) : null}

        <div className="contact-form-submit-row">
          <p className="contact-privacy-note">
            Your contact details are used only to respond to this inquiry.
          </p>
          <Button disabled={isSubmitting} type="submit" variant="primary">
            {isSubmitting ? "Sending…" : "Send message"}
            {!isSubmitting ? <Send aria-hidden="true" size={15} /> : null}
          </Button>
        </div>
      </form>
    </div>
  );
}
