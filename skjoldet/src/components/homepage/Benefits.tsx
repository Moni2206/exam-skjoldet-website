import Button from "@/components/Button";

export default function Benefits() {
  return (
    <section className="bg-linear-to-b from-[var(--section-dark)] from-70% to-[var(--section-green)] to-100% px-6 md:py-[4rem] py-[2rem] ">
      <div className="container mx-auto text-center ">
        <h2 className="   font-semibold">
          Our platform deliver the following benefits
        </h2>
        <h4 className="l mt-4 max-w-3xl mx-auto mb-[4rem] leading-relaxed">
          SKJOLDET’ proactive protection means fewer fraudulent transactions and
          increased consumer trust.
        </h4>
      </div>
      <div className="mx-auto mt-12 grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-2">
        <div className="group box-border min-h-[190px] w-full rounded-2xl border-4 border-white/20 bg-[var(--card)] p-6  shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-[var(--sage)] hover:shadow-xl">
          <h4 className="mb-4  font-semibold  ">
            Fewer chargebacks & less card abuse
          </h4>
          <div>
            <p className="leading-relaxed ">
              Our platform transforms real-time fraud intelligence and
              deterministic telemetry into proactive protection. By identifying
              fraudulent merchants before money moves, financial institutions
              can block fraud early - slashing chargebacks, disputes, and
              operational fallout while protecting their customers.
            </p>
          </div>
        </div>

        <div className="group box-border min-h-[190px] w-full rounded-2xl border-4 border-white/20 bg-[var(--card)] p-6  shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-[var(--sage)] hover:shadow-xl">
          <h4 className="mb-4 l font-semibold  ">
            Proactive alerts built directly into the touchpoint
          </h4>

          <div>
            <p className="leading-relaxed">
              Our platform turns real-time threat intelligence into active
              customer protection. By identifying fraudulent domains, fake
              webshops, and phishing infrastructure at the moment malicious
              links are generated, telecom operators can filter threats
              upstream. This stops deceptive SMS campaigns before users click,
              reducing support loads, and safeguarding network trust.
            </p>
          </div>
        </div>

        <div className="group box-border min-h-[190px] w-full rounded-2xl border-4 border-white/20 bg-[var(--card)] p-6  shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-[var(--sage)] hover:shadow-xl">
          <h4 className="mb-4  font-semibold  ">Increased consumer trust</h4>

          <p className="leading-relaxed  ">
            Consumers expect their payments to be secure. By proactively
            preventing fraudulent activities, e-commerce,- telco,- and financial
            institutions can, through our platform, create safer digital payment
            experiences, reduce customer mistrust and build greater confidence
            in their services.
          </p>
        </div>

        <div className="group box-border min-h-[190px] w-full rounded-2xl border-4 border-white/20 bg-[var(--card)] p-6  shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-[var(--sage)] hover:shadow-xl">
          <h4 className="mb-4  font-semibold  ">Stay ahead of regulation</h4>
          <p className="leading-relaxed  ">
            Digital fraudulent activity is constantly evolving, and is
            increasing globally. Our platform utilizes a proactive approach to
            fraud prevention, which helps financial institutions prepare for
            evolving regulatory requirements, such as PSD3, DSA & PSR.
          </p>
        </div>
      </div>

      <div className=" text-center md:mt-10 mt-2 md:text-xl text-sm">
        <h2>Protect your business and customers</h2>
        <Button href="/contact">Contact us</Button>
      </div>
    </section>
  );
}
