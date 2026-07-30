"use client";

import { useState, FormEvent } from "react";

type FormState = {
  name: string;
  email: string;
  organization: string;
  message: string;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: "",
  email: "",
  organization: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );

  function validate(values: FormState): FieldErrors {
    const next: FieldErrors = {};

    if (!values.name.trim()) {
      next.name = "Please enter your name.";
    }

    if (!values.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!EMAIL_PATTERN.test(values.email.trim())) {
      next.email = "Please enter a valid email address.";
    }

    if (!values.message.trim()) {
      next.message = "Let us know a little about what you'd like to discuss.";
    } else if (values.message.trim().length < 20) {
      next.message = "A few more details will help us route this to the right person.";
    }

    return next;
  }

  function handleChange(
    field: keyof FormState
  ): (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void {
    return (e) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      // Clear the field's error as soon as the person starts correcting it.
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    };
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus("submitting");

    try {
      // NOTE: there is no backend wired up yet. Replace this block with a
      // real request once an endpoint exists, e.g.:
      //
      // const response = await fetch("/api/contact", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(form),
      // });
      // if (!response.ok) throw new Error("Request failed");
      //
      // For now we simulate a successful round trip so the UI and validation
      // can be reviewed end to end.
     const response = await fetch("/api/contact", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(form),
});

if (!response.ok) {
  throw new Error("Failed to send");
}

setStatus("success");
setForm(initialState);
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-12 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#3E6B63]">
          Message sent
        </p>
        <h2 className="mt-4 text-3xl font-semibold text-slate-950">
          Thank you — we'll be in touch shortly.
        </h2>
        <p className="mt-6 text-lg leading-8 text-slate-600">
          We typically respond within 1–2 business days. In the meantime, you
          can also reach us directly at{" "}
          <a
            href="mailto:richard@rokalin.com"
            className="font-medium text-[#3E6B63]"
          >
            richard@rokalin.com
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 inline-flex rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-12 shadow-sm">
      <h2 className="text-4xl font-semibold text-slate-950">Get in Touch</h2>

      <p className="mt-6 text-lg leading-8 text-slate-600">
        Tell us a little about what you'd like to discuss, and the right
        person on our team will follow up.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-10 flex flex-col gap-6">
        <div>
          <label
            htmlFor="name"
            className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500"
          >
            Name
          </label>
          <input
            id="name"
            type="text"
            value={form.name}
            onChange={handleChange("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-[#FAFBFC] px-5 py-3 text-slate-900 outline-none transition focus:border-[#3E6B63] focus:ring-2 focus:ring-[#3E6B63]/20"
          />
          {errors.name && (
            <p id="name-error" className="mt-2 text-sm text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={handleChange("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-[#FAFBFC] px-5 py-3 text-slate-900 outline-none transition focus:border-[#3E6B63] focus:ring-2 focus:ring-[#3E6B63]/20"
          />
          {errors.email && (
            <p id="email-error" className="mt-2 text-sm text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="organization"
            className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500"
          >
            Organization <span className="normal-case text-slate-400">(optional)</span>
          </label>
          <input
            id="organization"
            type="text"
            value={form.organization}
            onChange={handleChange("organization")}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-[#FAFBFC] px-5 py-3 text-slate-900 outline-none transition focus:border-[#3E6B63] focus:ring-2 focus:ring-[#3E6B63]/20"
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500"
          >
            Message
          </label>
          <textarea
            id="message"
            rows={5}
            value={form.message}
            onChange={handleChange("message")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-[#FAFBFC] px-5 py-3 text-slate-900 outline-none transition focus:border-[#3E6B63] focus:ring-2 focus:ring-[#3E6B63]/20"
          />
          {errors.message && (
            <p id="message-error" className="mt-2 text-sm text-red-600">
              {errors.message}
            </p>
          )}
        </div>

        {status === "error" && (
          <p className="text-sm text-red-600">
            Something went wrong sending your message. Please try again, or
            email us directly at richard@rokalin.com.
          </p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="mt-2 inline-flex items-center justify-center rounded-full bg-slate-900 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#3E6B63] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Send Message"}
        </button>

        <p className="text-sm text-slate-500">
          We typically respond within 1–2 business days.
        </p>
      </form>
    </div>
  );
}
