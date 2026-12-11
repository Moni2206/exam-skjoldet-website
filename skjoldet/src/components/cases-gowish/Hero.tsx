export default function Hero() {
  return (
    <section className="px-4 py-16 md:px-6 md:py-20">
      <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <h1 className="text-3xl font-bold text-[#142219]">
            Ønskeskyen warns users about fake webshops
          </h1>

          <p className="mt-4 text-[#1D3123]">
            SKJOLDET’s technology is built into Ønskeskyen (GoWish).
            <span className="mt-2 block">
              Users get a warning before they buy from a suspicious site.
            </span>
          </p>

          <div className="mt-12 flex gap-4">
            <img
              className="h-[80px] w-[80px] rounded-lg object-cover"
              src="/logo/skyen.png"
              alt="Ønskeskyen logo"
            />
            <img
              className="h-[80px] w-[240px] rounded-lg object-cover"
              src="/logo/Skjoldet-logo-white.svg"
              alt="SKJOLDET logo"
            />
          </div>
        </div>

        <div>
          <img
            className="h-[260px] w-full rounded-lg object-cover md:h-full"
            src="/cases/goWish.png"
            alt="Person using Ønskeskyen on a phone"
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="flex flex-col items-center justify-center overflow-hidden rounded-xl border border-[var(--sage)]/30 bg-[var(--section-green)] p-6 text-center">
          <h2>9/10</h2>
          <p>
            visits to known scam sites triggered an alert (preliminary test,
            autumn 2025 data)
          </p>
        </div>

        <div className="flex flex-col items-center justify-center overflow-hidden rounded-xl border border-[var(--sage)]/30 bg-[var(--section-green)] p-6 text-center">
          <h2>142M</h2>
          <p>wishes created in the Nordics in the last 12 months</p>
        </div>

        <div className="flex flex-col items-center justify-center overflow-hidden rounded-xl border border-[var(--sage)]/30 bg-[var(--section-green)] p-6 text-center">
          <h2>3 countries</h2>
          <p>Denmark, Norway and Sweden</p>
        </div>
      </div>

      <div className="md:flex mt-10 grid-col Md-grid-0  overflow-hidden rounded-xl border border-[var(--sage)]/30 bg-[var(--section-green)] p-6">
        <img
          className=" md:w-[50%] w-full rounded-lg object-cover "
          src="/cases/mobiler.png"
          alt="Person using Ønskeskyen on a phone"
        />
        <div className="md:mt-16">
          <h3 className="text-center">Trust matters most</h3>
          <p>
            Millions of people share wishes with family and friends on
            Ønskeskyen. The platform has more than 20 million registered users
            worldwide. One link to a fake webshop can cost both money and trust.
          </p>
        </div>
      </div>
    </section>
  );
}
