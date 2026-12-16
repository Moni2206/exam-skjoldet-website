import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Breadcrumb from "@/components/Breadcrumb";
import ContactForm from "@/components/ContactForm";
export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with SKJOLDET. Reach out to our team to learn how we stop digital fraud and brand abuse before money moves.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--section-dark)]">
      <Header />

      <main className="flex-1 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
          />
          <div className="mb-12 text-center">
            <h1 className="mb-6 font-bold text-[var(--heading)]">Contact Us</h1>
            <p className="mx-auto max-w-3xl leading-relaxed text-[var(--p)]">
              Skjoldet leverages user protection to collect intelligence on
              fraudulent websites, brand abuse and more. This means we see when,
              where and how fraud happens before it is known elsewhere.
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            <ContactForm />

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
                    <a
                      href="mailto:Natasha@skjoldet.dk"
                      className="text-[var(--sage)] underline underline-offset-4"
                    >
                      Natasha@skjoldet.dk
                    </a>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--heading)]">
                      Magnus Stjernborg Koch
                    </h3>
                    <p>CTO &amp; Co-Founder</p>
                    <a
                      href="mailto:Magnus@skjoldet.dk"
                      className="text-[var(--sage)] underline underline-offset-4"
                    >
                      Magnus@skjoldet.dk
                    </a>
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
