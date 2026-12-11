import { useState, type FormEvent } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function ContactPage() {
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
    <div className="flex min-h-screen flex-col bg-[var(--section-dark)]">
      <Header />

      <main className="flex-1 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h1 className="mb-6 font-bold text-[var(--heading)]">Contact Us</h1>
            <p className="mx-auto max-w-3xl leading-relaxed text-[var(--p)]">
              FRAXIS leverages user protection to collect intelligence on
              fraudulent websites, brand abuse and more. This means we see when,
              where and how fraud happens before it is known elsewhere.
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            <section className="rounded-2xl border border-white/20 bg-[var(--panel-light)] p-6 md:p-8">
              <h2 className="mb-3 font-bold text-[var(--heading)]">
                Get in touch
              </h2>
              <p className="mb-6 text-[var(--p)]">
                Fill out the form and your email app will open with your message
                ready to send.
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
                  className="w-full rounded-lg bg-[var(--button)] px-5 py-3 font-bold text-[var(--section-dark)] transition-colors hover:bg-[var(--sage)]"
                >
                  Prepare email
                </button>

                <p aria-live="polite" className="text-sm text-[var(--p)]">
                  {status}
                </p>
              </form>
            </section>

            <aside className="space-y-8">
              <section className="rounded-2xl border border-white/20 bg-[var(--panel-light)] p-6 md:p-8">
                <h2 className="mb-4 font-bold text-[var(--heading)]">
                  Contact information
                </h2>
                <p className="mb-6 text-[var(--p)]">
                  Have questions or need assistance? Reach out to us:
                </p>
                <a
                  href="mailto:info@skjoldet.ai"
                  className="font-semibold text-[var(--sage)] underline underline-offset-4"
                >
                  info@skjoldet.ai
                </a>
              </section>

              <section className="rounded-2xl border border-white/20 bg-[var(--panel-light)] p-6 md:p-8">
                <h2 className="mb-4 font-bold text-[var(--heading)]">
                  Our founders
                </h2>
                <div className="space-y-4 text-[var(--p)]">
                  <div>
                    <h3 className="font-semibold text-[var(--heading)]">
                      Natasha Hougaard
                    </h3>
                    <p>CEO &amp; Co-Founder</p>
                    <a href="mailto:Natasha@skjoldet.dk">Natasha@skjoldet.dk</a>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--heading)]">
                      Magnus Stjernborg Koch
                    </h3>
                    <p>CTO &amp; Co-Founder</p>
                    <a href="mailto:Magnus@skjoldet.dk">Magnus@skjoldet.dk</a>
                  </div>
                </div>
              </section>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
