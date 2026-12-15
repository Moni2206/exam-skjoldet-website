import Header from "@/components/Header";
import Button from "@/components/Button";
import Footer from "@/components/Footer";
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
    image: "/cases/Ps5.png",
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
    <div className="min-h-screen flex flex-col bg-[var(--section-dark)] ">
      <Header />

      <main className="flex-1">
        {/* Intro */}
        <section className="bg-[var(--section-dark)] mx-auto max-w-6xl py-20 px-6 ">
          <div className=" text-center">
            <h1>Cases & Insights</h1>

            <p className="mx-auto mt-4 max-w-3xl ">
              Discover how SKJOLDET helps businesses and consumers stay ahead of
              digital fraud. Explore real-world partnerships, measurable
              results, technology insights and examples of emerging online
              threats.
            </p>
          </div>
        </section>

        {/* Cases */}
        <section className="px-6 pb-20 md:pb-28">
          <div className="mx-auto max-w-6xl grid overflow-hidden rounded-xl border border-[var(--sage)]/30 bg-[var(--section-green)] md:grid-cols-2">
            <img
              className="h-[260px] w-full object-cover md:h-full"
              src="/cases/goWish.png"
              alt="Person using Ønskeskyen on a phone"
            />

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
        <section className=" mx-auto max-w-6xl px-6 pb-20 md:pb-28">
          <h2 className="mb-8 text-left">Results & Partners</h2>

          <div className="mx-auto max-w-6xl grid overflow-hidden rounded-xl gap-4 md:grid-cols-2">
            {/* Kort 1 */}
            <div className="border-[var(--sage)]/30 bg-[var(--section-green)] border overflow-hidden rounded-xl grid md:grid-cols-2">
              <img
                className="h-[200px] md:h-full w-full object-cover"
                src="/cases/results.png"
                alt=""
              />
              <div className="flex flex-1 flex-col gap-4 p-4 text-left">
                <p className="font-bold text-[var(--heading)]">
                  Backed by a strong network
                </p>
                <p>
                  SKJOLDET works with leading institutions, funders and
                  innovation partners across Denmark and Europe, from research
                  to payments, to stop fraud before it reaches consumers.
                </p>
                {/* TILFØJ mt-auto HER */}
                <div className="mt-auto pt-2 text-center text-lg">
                  <Button href="/overview/customer-cases">
                    See the results
                  </Button>
                </div>
              </div>
            </div>

            {/* Kort 2 */}
            <div className="border-[var(--sage)]/30 bg-[var(--section-green)] border overflow-hidden rounded-xl grid md:grid-cols-2">
              <img
                className="h-[200px] md:h-full w-full bg-white object-cover"
                src="/cases/skjoldet-partner-logoer.png"
                alt=""
              />
              <div className="flex flex-1 flex-col gap-4 p-4 text-left">
                <p className="font-bold text-[var(--heading)]">
                  Results that can be measured
                </p>
                <p>
                  SKJOLDET finds around 20 new fraud sites every day on average,
                  and the technology is already live in Denmark, Norway and
                  Sweden.
                </p>
                {/* TILFØJ mt-auto HER */}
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
                  <img
                    className={`absolute inset-0 h-full w-full ${item.imageClass}`}
                    src={item.image}
                    alt={item.alt}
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
