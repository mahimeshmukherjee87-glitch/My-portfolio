import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ContactForm } from "../components/contact/ContactForm";

const endpoint = "https://formspree.io/f/testForm123";

function fillValidForm() {
  fireEvent.change(screen.getByLabelText("Full name"), {
    target: { value: " Mahimesh Mukherjee " },
  });
  fireEvent.change(screen.getByLabelText("Email address"), {
    target: { value: " mahi@example.com " },
  });
  fireEvent.change(screen.getByLabelText("Subject"), {
    target: { value: "Job Opportunity" },
  });
  fireEvent.change(screen.getByLabelText("Message"), {
    target: { value: " I would like to discuss a role with your team. " },
  });
}

describe("ContactForm", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_CONTACT_FORM_ENDPOINT", endpoint);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, status: 200 }));
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("renders labelled fields, the configured provider state, and privacy guidance", () => {
    render(<ContactForm />);

    for (const label of ["Full name", "Email address", "Subject", "Message"]) {
      expect(screen.getByLabelText(label)).toBeTruthy();
      expect(screen.getByLabelText(label).hasAttribute("required")).toBe(true);
    }
    expect(screen.getByRole("option", { name: "Job Opportunity" })).toBeTruthy();
    expect(screen.getByRole("option", { name: "Internship Opportunity" })).toBeTruthy();
    expect(screen.getByRole("option", { name: "Freelance Project" })).toBeTruthy();
    expect(screen.getByRole("option", { name: "Project Collaboration" })).toBeTruthy();
    expect(screen.getByRole("option", { name: "General Inquiry" })).toBeTruthy();
    expect(screen.getByText(/submitted securely through Formspree/i)).toBeTruthy();
    expect(screen.getByText(/used only to respond to this inquiry/i)).toBeTruthy();
  });

  it("shows accessible required-field errors and focuses the first invalid field", () => {
    render(<ContactForm />);
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    const name = screen.getByLabelText("Full name");
    expect(name.getAttribute("aria-invalid")).toBe("true");
    expect(name.getAttribute("aria-describedby")).toBe("contact-name-error");
    expect(screen.getByText("Enter your full name.").getAttribute("role")).toBe("alert");
    expect(screen.getByText("Enter your email address.")).toBeTruthy();
    expect(screen.getByText("Choose a subject.")).toBeTruthy();
    expect(screen.getByText("Enter a message.")).toBeTruthy();
    expect(document.activeElement).toBe(name);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("rejects an invalid email address before provider submission", () => {
    render(<ContactForm />);
    fillValidForm();
    fireEvent.change(screen.getByLabelText("Email address"), {
      target: { value: "not-an-email" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(screen.getByText("Enter a valid email address.")).toBeTruthy();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("submits trimmed data and resets the form only after provider acceptance", async () => {
    render(<ContactForm />);
    fillValidForm();
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(
      (
        await screen.findByText("Thanks, your message was accepted. I’ll follow up soon.")
      ).getAttribute("role"),
    ).toBe("status");
    expect(fetch).toHaveBeenCalledWith(
      endpoint,
      expect.objectContaining({
        method: "POST",
        credentials: "omit",
        headers: expect.objectContaining({ Accept: "application/json" }),
        body: JSON.stringify({
          name: "Mahimesh Mukherjee",
          email: "mahi@example.com",
          subject: "Job Opportunity",
          message: "I would like to discuss a role with your team.",
          _gotcha: "",
        }),
      }),
    );
    expect((screen.getByLabelText("Full name") as HTMLInputElement).value).toBe("");
    expect((screen.getByLabelText("Message") as HTMLTextAreaElement).value).toBe("");
  });

  it("keeps submitted values after a provider rejection and offers a safe retry", async () => {
    vi.mocked(fetch).mockResolvedValueOnce({ ok: false, status: 422 } as Response);
    render(<ContactForm />);
    fillValidForm();
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(
      (await screen.findByText(/provider could not accept/i)).getAttribute("role"),
    ).toBe("alert");
    expect((screen.getByLabelText("Full name") as HTMLInputElement).value).toBe(
      " Mahimesh Mukherjee ",
    );
    expect(
      screen.getByRole("button", { name: "Send message" }).hasAttribute("disabled"),
    ).toBe(false);
  });

  it("shows a retry message when the network request fails", async () => {
    vi.mocked(fetch).mockRejectedValueOnce(new Error("network unavailable"));
    render(<ContactForm />);
    fillValidForm();
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(
      (await screen.findByText(/message could not reach the provider/i)).getAttribute(
        "role",
      ),
    ).toBe("alert");
    expect((screen.getByLabelText("Message") as HTMLTextAreaElement).value).toContain(
      "discuss a role",
    );
  });

  it("explains provider rate limiting without clearing the message", async () => {
    vi.mocked(fetch).mockResolvedValueOnce({ ok: false, status: 429 } as Response);
    render(<ContactForm />);
    fillValidForm();
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(
      (await screen.findByText(/temporarily rate-limited/i)).getAttribute("role"),
    ).toBe("alert");
    expect((screen.getByLabelText("Message") as HTMLTextAreaElement).value).not.toBe("");
  });

  it("does not send when the Formspree endpoint is missing", async () => {
    vi.stubEnv("VITE_CONTACT_FORM_ENDPOINT", "");
    render(<ContactForm />);
    expect(screen.getByText(/delivery is not configured yet/i)).toBeTruthy();
    fillValidForm();
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(
      (
        await screen.findByText(/delivery is not configured yet\. Please email/i)
      ).getAttribute("role"),
    ).toBe("alert");
    expect(fetch).not.toHaveBeenCalled();
  });

  it("prevents duplicate submissions while the provider request is pending", async () => {
    let resolveRequest: ((response: Response) => void) | undefined;
    const pendingRequest = new Promise<Response>((resolve) => {
      resolveRequest = resolve;
    });
    vi.mocked(fetch).mockReturnValueOnce(pendingRequest);
    render(<ContactForm />);
    fillValidForm();
    const form = screen.getByRole("button", { name: "Send message" }).closest("form");
    if (!form) throw new Error("Expected the contact form");

    fireEvent.submit(form);
    fireEvent.submit(form);
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Sending…" })).toBeTruthy(),
    );
    expect(
      screen
        .getByRole("button", { name: "Sending…" })
        .querySelector(".contact-loading-icon"),
    ).toBeTruthy();
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Sending…" }).hasAttribute("disabled")).toBe(
      true,
    );

    resolveRequest?.({ ok: true, status: 200 } as Response);
    expect((await screen.findByText(/message was accepted/i)).getAttribute("role")).toBe(
      "status",
    );
  });
});
