import { useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LoaderCircle, Send } from "lucide-react";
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

interface AnimatedFieldErrorProps {
  id: string;
  message: string;
}

function AnimatedFieldError({ id, message }: AnimatedFieldErrorProps) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      <motion.span
        animate={{ opacity: 1, y: 0 }}
        className="contact-field-error"
        exit={reduceMotion ? undefined : { opacity: 0, y: -3 }}
        id={id}
        initial={reduceMotion ? false : { opacity: 0, y: -3 }}
        key={id}
        role="alert"
        transition={{ duration: reduceMotion ? 0 : 0.16, ease: "easeOut" }}
      >
        {message}
      </motion.span>
    </AnimatePresence>
  );
}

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
  const reduceMotion = useReducedMotion();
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
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className="contact-form-card"
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      transition={{ duration: reduceMotion ? 0 : 0.38, ease: [0.2, 0.7, 0.2, 1] }}
    >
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
              <AnimatedFieldError id="contact-name-error" message={errors.name} />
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
              <AnimatedFieldError id="contact-email-error" message={errors.email} />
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
              <AnimatedFieldError id="contact-subject-error" message={errors.subject} />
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
              <AnimatedFieldError id="contact-message-error" message={errors.message} />
            ) : null}
            <span className="contact-field-hint">
              {values.message.length}/{contactFieldLimits.message} characters
            </span>
          </div>
        </div>

        <AnimatePresence initial={false} mode="wait">
          {feedback ? (
            <motion.p
              animate={{ opacity: 1, y: 0 }}
              className={`contact-form-feedback${feedback.ok ? " is-success" : " is-error"}`}
              exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
              initial={reduceMotion ? false : { opacity: 0, y: 5 }}
              key={feedback.ok ? "success" : feedback.reason}
              role={feedback.ok ? "status" : "alert"}
              transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
            >
              {deliveryMessage(feedback)}
            </motion.p>
          ) : null}
        </AnimatePresence>

        <div className="contact-form-submit-row">
          <p className="contact-privacy-note">
            Your contact details are used only to respond to this inquiry.
          </p>
          <Button disabled={isSubmitting} type="submit" variant="primary">
            {isSubmitting ? (
              <>
                Sending…
                <motion.span
                  animate={reduceMotion ? undefined : { rotate: 360 }}
                  aria-hidden="true"
                  className="contact-loading-icon"
                  transition={
                    reduceMotion
                      ? undefined
                      : { duration: 1, ease: "linear", repeat: Infinity }
                  }
                >
                  <LoaderCircle size={15} />
                </motion.span>
              </>
            ) : (
              <>
                Send message <Send aria-hidden="true" size={15} />
              </>
            )}
          </Button>
        </div>
      </form>
    </motion.div>
  );
}
