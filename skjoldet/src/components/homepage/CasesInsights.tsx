import Button from "@/components/Button";

export default function CasesInsights() {
  return (
    <section className="bg-[var(--section-dark)] px-8 pt-[72px] pb-24  ">
      <div className="mx-auto max-w-[1200px] flex flex-row justify-between text-center">
        <h2>Cases & insights</h2>
        <div className="md:text-lg text-sm mb-2 ml-1 md:ml-0">
          <Button href="/overview/Cases-Insights">See our cases</Button>
        </div>
      </div>
      <p className="mx-auto max-w-[1200px]   mt-4    ">
        We have helped many companies to stop fraud and protect their customers.
        Here are some of our cases and insights.
      </p>
      <div className="mx-auto max-w-[1200px] mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="bg-[var(--section-green)] flex flex-col overflow-hidden rounded-xl">
          <img
            className="h-[200px] w-full rounded-t-lg bg-white object-cover"
            src="/cases/goWish.png"
            alt=""
          />
          <div className="flex flex-1 flex-col gap-4 p-4 text-left">
            <p className="font-bold text-[var(--heading)]">Ønskeskyen </p>
            <p>
              Warning users before they reach a fake shop. Ønskeskyen is one of
              Denmark’s wishlist platforms, with a large share of gift shopping.
              SKJOLDET now warns their users in the app when a link leads to a
              suspected fake webshop, before any money moves.
            </p>
          </div>
          <div className="mb-4 text-center md:text-lg text-sm">
            <Button href="/overview/customer-cases">
              Read Ønskeskyen case
            </Button>
          </div>
        </div>
        <div className="bg-[var(--section-green)] flex flex-col overflow-hidden rounded-xl">
          <img
            className="h-[200px] w-full rounded-t-lg bg-white object-cover"
            src="/cases/clean-dashboard.png"
            alt=""
          />
          <div className="flex flex-1 flex-col gap-4 p-4 text-left">
            <p className="font-bold text-[var(--heading)]">
              Backed by a strong network
            </p>
            <p>
              SKJOLDET works with leading institutions, funders and innovation
              partners across Denmark and Europe, from research to payments, to
              stop fraud before it reaches consumers.
            </p>
          </div>
          <div className="mb-4 text-center md:text-lg text-sm">
            <Button href="/overview/customer-cases">Meet our partners</Button>
          </div>
        </div>

        <div className="bg-[var(--section-green)] flex flex-col overflow-hidden rounded-xl">
          <img
            className="h-[200px] w-full rounded-t-lg bg-white object-cover"
            src="/cases/skjoldet-partner.png"
            alt=""
          />
          <div className="flex flex-1 flex-col gap-4 p-4 text-left">
            <p className="font-bold text-[var(--heading)]">
              Results that can be measured
            </p>
            <p>
              SKJOLDET finds around 20 new fraud sites every day on average, and
              the technology is already live in Denmark, Norway and Sweden.
            </p>
          </div>
          <div className="mb-4 text-center md:text-lg text-sm">
            <Button href="/overview/customer-cases">See the results</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
