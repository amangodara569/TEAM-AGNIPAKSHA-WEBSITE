"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { contactContent } from "@/content/contact";
import { contactSchema } from "@/lib/validation/contact";

type SubmitStatus = "idle" | "loading" | "success" | "error";

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

// Client-side contact form with validation and API submission states
export function ContactForm() {
  const { form } = contactContent;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");

  // Validate fields using the shared Zod contactSchema before sending the POST request
  const validate = (): FieldErrors => {
    const parsed = contactSchema.safeParse({
      name,
      email,
      message,
    });
    if (parsed.success) return {};

    const nextErrors: FieldErrors = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (field === "name") nextErrors.name = form.validation.nameRequired;
      if (field === "email") nextErrors.email = form.validation.emailInvalid;
      if (field === "message") nextErrors.message = form.validation.messageRequired;
    }
    return nextErrors;
  };

  // Submit form payload to /api/contact and update UI state
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("loading");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex max-w-xl flex-col gap-7"
    >
      <Input
        id="contact-name"
        name="name"
        label={form.nameLabel}
        placeholder={form.namePlaceholder}
        autoComplete="name"
        enterKeyHint="next"
        value={name}
        onChange={setName}
        required
        error={errors.name}
      />
      <Input
        id="contact-email"
        name="email"
        type="email"
        label={form.emailLabel}
        placeholder={form.emailPlaceholder}
        autoComplete="email"
        inputMode="email"
        enterKeyHint="next"
        value={email}
        onChange={setEmail}
        required
        error={errors.email}
      />
      <Textarea
        id="contact-message"
        name="message"
        label={form.messageLabel}
        placeholder={form.messagePlaceholder}
        enterKeyHint="send"
        value={message}
        onChange={setMessage}
        required
        error={errors.message}
      />

      <div className="pt-2">
        <Button
          type="submit"
          variant="secondary"
          size="lg"
          arrow
          disabled={status === "loading"}
          className="w-full sm:w-auto"
        >
          {status === "loading" ? form.sendingLabel : form.submitLabel}
        </Button>
      </div>

      {status === "success" && (
        <p role="status" className="flex items-center gap-2 text-sm text-text">
          <CheckCircle2 aria-hidden="true" className="h-4 w-4 text-accent" />
          <span>{form.successMessage}</span>
        </p>
      )}

      {status === "error" && (
        <p role="alert" className="flex items-center gap-2 text-sm text-accent">
          <AlertCircle aria-hidden="true" className="h-4 w-4" />
          <span>{form.errorMessage}</span>
        </p>
      )}
    </form>
  );
}
