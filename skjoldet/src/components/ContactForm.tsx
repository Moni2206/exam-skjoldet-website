"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const company = String(formData.get("company") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const subject = `Website contact request from ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company}`,
      `Phone: ${phone || "Not provided"}`,
      "",
      "Message:",
      message,
    ].join("\n");

    setStatus(
      "Your email app should open. Please review and send the message there.",
    );
    window.location.href = `mailto:info@skjoldet.ai?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="rounded-2xl border border-white/20 bg-[var(--panel-light)] p-6 md:p-8">
      <h2 className="mb-3 font-bold text-[var(--heading)]">Get in touch</h2>
      <p className="mb-6 text-[var(--p)]">
        Fill out the form and your email app will open with your message ready
        to send.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block font-medium text-[var(--heading)]"
          >
            Name *
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            className="w-full rounded-lg border border-white/25 bg-[var(--section-dark)] px-4 py-3 text-white placeholder:text-white/50 focus:border-[var(--sage)] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block font-medium text-[var(--heading)]"
          >
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="w-full rounded-lg border border-white/25 bg-[var(--section-dark)] px-4 py-3 text-white placeholder:text-white/50 focus:border-[var(--sage)] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="company"
            className="mb-2 block font-medium text-[var(--heading)]"
          >
            Company *
          </label>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            required
            className="w-full rounded-lg border border-white/25 bg-[var(--section-dark)] px-4 py-3 text-white placeholder:text-white/50 focus:border-[var(--sage)] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-2 block font-medium text-[var(--heading)]"
          >
            Phone number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="w-full rounded-lg border border-white/25 bg-[var(--section-dark)] px-4 py-3 text-white placeholder:text-white/50 focus:border-[var(--sage)] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-2 block font-medium text-[var(--heading)]"
          >
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            className="w-full resize-y rounded-lg border border-white/25 bg-[var(--section-dark)] px-4 py-3 text-white placeholder:text-white/50 focus:border-[var(--sage)] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-[var(--sage)] px-5 py-3 font-bold text-[var(--section-dark)] transition-colors hover:bg-[var(--sage)]/80"
        >
          Send
        </button>

        <p aria-live="polite" className="text-sm text-[var(--p)]">
          {status}
        </p>
      </form>
    </section>
  );
}
