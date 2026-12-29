import type { ContactDeliveryResult, ContactFormValues } from "../types/contact";

export function isConfiguredFormspreeEndpoint(endpoint: string | undefined): boolean {
  if (!endpoint?.trim()) return false;

  try {
    const url = new URL(endpoint.trim());
    return (
      url.protocol === "https:" &&
      url.hostname === "formspree.io" &&
      !url.username &&
      !url.password &&
      !url.search &&
      !url.hash &&
      /^\/f\/[A-Za-z0-9_-]+$/.test(url.pathname)
    );
  } catch {
    return false;
  }
}

export async function submitContactMessage(
  values: ContactFormValues,
  endpoint: string | undefined = import.meta.env.VITE_CONTACT_FORM_ENDPOINT,
  fetcher: typeof fetch = fetch,
  honeypot = "",
): Promise<ContactDeliveryResult> {
  if (!isConfiguredFormspreeEndpoint(endpoint)) {
    return { ok: false, reason: "not-configured" };
  }

  try {
    const response = await fetcher(endpoint.trim(), {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      credentials: "omit",
      body: JSON.stringify({ ...values, _gotcha: honeypot }),
    });

    if (response.ok) return { ok: true };
    if (response.status === 429) return { ok: false, reason: "rate-limited" };
    return { ok: false, reason: "rejected" };
  } catch {
    return { ok: false, reason: "network" };
  }
}
