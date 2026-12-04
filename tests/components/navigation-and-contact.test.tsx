import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactForm } from "@/components/contact/ContactForm";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { contactContent } from "@/content/contact";
import { homeContent } from "@/content/home";

afterEach(() => {
  vi.restoreAllMocks();
});

// Navbar desktop dropdown, mobile menu drawer, Escape close, and Footer links.
describe("Navbar and Footer", () => {
  it("opens and closes Navbar mobile menu using the toggle button and Escape key", () => {
    render(<Navbar />);

    const openButton = screen.getByRole("button", { name: homeContent.nav.openMenuAriaLabel });
    expect(openButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(openButton);
    expect(screen.getByRole("button", { name: homeContent.nav.closeMenuAriaLabel })).toHaveAttribute("aria-expanded", "true");

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.getByRole("button", { name: homeContent.nav.openMenuAriaLabel })).toHaveAttribute("aria-expanded", "false");
  });

  it("renders Footer with navigation links", () => {
    render(<Footer />);
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(screen.getAllByRole("link").length).toBeGreaterThan(0);
  });
});

// ContactForm idle, validation error, loading, success, and error states.
describe("ContactForm", () => {
  it("shows validation errors when submitted empty or with an invalid email", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    render(<ContactForm />);

    fireEvent.click(screen.getByRole("button", { name: contactContent.form.submitLabel }));

    expect(await screen.findByText(contactContent.form.validation.nameRequired)).toBeInTheDocument();
    expect(screen.getByText(contactContent.form.validation.emailInvalid)).toBeInTheDocument();
    expect(screen.getByText(contactContent.form.validation.messageRequired)).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("shows loading state then success confirmation on valid submit", async () => {
    let resolveFetch!: (value: Response) => void;
    vi.spyOn(globalThis, "fetch").mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveFetch = resolve;
        })
    );

    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText(contactContent.form.nameLabel), {
      target: { value: "Aarav" },
    });
    fireEvent.change(screen.getByLabelText(contactContent.form.emailLabel), {
      target: { value: "aarav@example.com" },
    });
    fireEvent.change(screen.getByLabelText(contactContent.form.messageLabel), {
      target: { value: "Testing contact form." },
    });

    fireEvent.click(screen.getByRole("button", { name: contactContent.form.submitLabel }));

    expect(screen.getByRole("button", { name: contactContent.form.sendingLabel })).toBeDisabled();

    resolveFetch(new Response(JSON.stringify({ ok: true }), { status: 200 }));

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent(contactContent.form.successMessage);
    });
  });

  it("shows error feedback when /api/contact fails", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ ok: false }), { status: 400 })
    );

    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText(contactContent.form.nameLabel), {
      target: { value: "Aarav" },
    });
    fireEvent.change(screen.getByLabelText(contactContent.form.emailLabel), {
      target: { value: "aarav@example.com" },
    });
    fireEvent.change(screen.getByLabelText(contactContent.form.messageLabel), {
      target: { value: "Testing failure state." },
    });

    fireEvent.click(screen.getByRole("button", { name: contactContent.form.submitLabel }));

    expect(await screen.findByRole("alert")).toHaveTextContent(contactContent.form.errorMessage);
  });
});
