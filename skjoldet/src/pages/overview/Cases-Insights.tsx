import Image from "next/image";
import Header from "@/components/Header";
import Button from "@/components/Button";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata = {
  title: "Cases & Insights",
  description:
    "Discover how SKJOLDET helps businesses and consumers stay ahead of digital fraud. Explore real-world partnerships, measurable results, and emerging online threats.",
};

const insights = [
  {
    image: "/cases/Technology.svg",
    alt: "Network of connected websites",
    label: "Technology",
    imageClass: "object-contain bg-[#04180F]",
    title: "Understanding the network behind online fraud",
    text: "Fraudulent websites are often part of interconnected networks. SKJOLDET's technology helps identify relationships between suspicious domains and shared payment infrastructure.",
    href: "/overview/customer-cases",
    cta: "Explore the technology",
  },
  {
    image: "/cases/PS5GTA.png",
    alt: "Fake PS5 and GTA VI offer",
    label: "Threat Alerts",
    imageClass: "object-cover",
    title: "Black Week scam: Fake PS5 and GTA VI offers",
    text: "Scammers exploit the hype around major gaming releases with fake webshop offers. SKJOLDET highlights the warning signs and helps consumers recognise suspicious websites.",
    href: "/overview/customer-cases",
    cta: "See the warning signs",
  },
];

export default function CasesInsightsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--section-dark)]">
      <Header />

      <main className="flex-1">
        {/* Intro */}
        <section className="mx-auto max-w-6xl bg-[var(--section-dark)] px-6 py-20">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Cases & Insights" },
            ]}
          />
          <div className="text-center">
            <h1>Cases & Insights</h1>

            <p className="mx-auto mt-4 max-w-3xl">
              Discover how SKJOLDET helps businesses and consumers stay ahead of
              digital fraud. Explore real-world partnerships, measurable
              results, technology insights and examples of emerging online
              threats.
            </p>
          </div>
        </section>

        {/* Cases */}
        <section className="px-6 pb-20 md:pb-28">
          <div className="mx-auto grid max-w-6xl overflow-hidden rounded-xl border border-[var(--sage)]/30 bg-[var(--section-green)] md:grid-cols-2">
            <div className="relative h-[260px] w-full md:h-full md:min-h-[360px]">
              <Image
                src="/cases/goWish.png"
                alt="Person using Ønskeskyen on a phone"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col items-start justify-center gap-4 p-6 text-left md:p-12">
              <div>
                <p className="text-sm">Customer Cases</p>
                <h2 className="font-bold text-[var(--heading)]">Ønskeskyen</h2>
                <p>
                  Warning users before they reach a fake shop. SKJOLDET warns
                  users in the app when a link leads to a suspected fake
                  webshop.
                </p>
              </div>

              <div className="flex gap-4">
                <div className="rounded-lg border border-[var(--harlilne-sup)] bg-[var(--section-dark)] px-4 py-2 text-center">
                  <p className="mb-0 text-xl font-bold text-[var(--heading)]">
                    ~200K
                  </p>
                  <p className="mb-0 text-sm">Warning Issued</p>
                </div>
                <div className="rounded-lg border border-[var(--harlilne-sup)] bg-[var(--section-dark)] px-4 py-2 text-center">
                  <p className="mb-0 text-xl font-bold text-[var(--heading)]">
                    3
                  </p>
                  <p className="mb-0 text-sm">countries</p>
                </div>
              </div>

              <Button href="/overview/customer-cases">Read the case</Button>
            </div>
          </div>
        </section>

        {/* Results & partners */}
        <section className="mx-auto max-w-6xl px-6 pb-20 md:pb-28">
          <h2 className="mb-8 text-left">Results & Partners</h2>

          <div className="mx-auto grid max-w-6xl gap-4 overflow-hidden rounded-xl md:grid-cols-2">
            {/* Kort 1 */}
            <div className="grid overflow-hidden rounded-xl border border-[var(--sage)]/30 bg-[var(--section-green)] md:grid-cols-2">
              <div className="relative h-[200px] w-full md:h-full">
                <Image
                  src="/cases/clean-dashboard.png"
                  alt="SKJOLDET research and payment innovation network"
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-4 text-left">
                <p className="font-bold text-[var(--heading)]">
                  Backed by a strong network
                </p>
                <p>
                  SKJOLDET works with leading institutions, funders and
                  innovation partners across Denmark and Europe, from research
                  to payments, to stop fraud before it reaches consumers.
                </p>
                <div className="mt-auto pt-2 text-center text-lg">
                  <Button href="/overview/customer-cases">
                    See the results
                  </Button>
                </div>
              </div>
            </div>

            {/* Kort 2 */}
            <div className="grid overflow-hidden rounded-xl border border-[var(--sage)]/30 bg-[var(--section-green)] md:grid-cols-2">
              <div className="relative h-[200px] w-full bg-white md:h-full">
                <Image
                  src="/cases/skjoldet-partner.png"
                  alt="SKJOLDET partner logos"
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-4 text-left">
                <p className="font-bold text-[var(--heading)]">
                  Results that can be measured
                </p>
                <p>
                  SKJOLDET finds around 20 new fraud sites every day on average,
                  and the technology is already live in Denmark, Norway and
                  Sweden.
                </p>
                <div className="mt-auto pt-2 text-center text-lg">
                  <Button href="/overview/customer-cases">
                    Meet our partners
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Insights & alerts */}
        <section className="mx-auto max-w-6xl px-6 pb-20 md:pb-28">
          <h2 className="mb-8 text-left">Insights & alerts</h2>

          <div className="grid gap-4 md:auto-rows-fr">
            {insights.map((item) => (
              <div
                key={item.title}
                className="grid overflow-hidden rounded-xl border border-[var(--sage)]/30 bg-[var(--section-green)] md:min-h-[200px] md:grid-cols-[240px_1fr]"
              >
                <div className="relative h-[200px] md:h-full">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 240px"
                    className={item.imageClass}
                  />
                </div>

                <div className="flex flex-col gap-4 p-4 text-left md:flex-row md:items-center md:justify-between md:px-8 md:py-4">
                  <div>
                    <p className="mb-1 text-sm">{item.label}</p>
                    <p className="mb-1 font-bold text-[var(--heading)]">
                      {item.title}
                    </p>
                    <p className="mb-0">{item.text}</p>
                  </div>
                  <div className="shrink-0">
                    <Button href={item.href}>{item.cta}</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
