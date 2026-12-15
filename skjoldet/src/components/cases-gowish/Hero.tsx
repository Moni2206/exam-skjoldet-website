import Image from "next/image";

export default function Hero() {
  return (
    <section className="px-4 md:px-6 md:py-20">
      <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <h1 className="font-bold">
            Ønskeskyen warns users about fake webshops
          </h1>

          <p className="mt-4">
            SKJOLDET’s technology is built into Ønskeskyen (GoWish).
            <span className="mt-2 block">
              Users get a warning before they buy from a suspicious site.
            </span>
          </p>

          <div className="mt-12 flex items-center gap-4">
            <Image
              src="/logo/skyen.png"
              alt="Ønskeskyen logo"
              width={80}
              height={80}
              className="h-[80px] w-[80px] rounded-lg object-cover"
            />
            <Image
              src="/logo/Skjoldet-logo-white.svg"
              alt="SKJOLDET logo"
              width={240}
              height={80}
              className="h-[80px] w-[240px] object-contain"
            />
          </div>
        </div>

        <div className="relative h-[260px] w-full overflow-hidden rounded-lg md:h-full md:min-h-[340px]">
          <Image
            src="/cases/goWish.png"
            alt="Person using Ønskeskyen on a phone"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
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

      <div className="mt-10 flex flex-col gap-6 overflow-hidden rounded-xl border border-[var(--sage)]/30 bg-[var(--section-green)] p-6 md:flex-row md:items-center">
        <Image
          src="/cases/mobiler.png"
          alt="Person using Ønskeskyen on a phone"
          width={688}
          height={384}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="w-full rounded-lg object-cover md:w-[50%]"
        />
        <div className="md:px-6">
          <h3 className="text-center">Trust matters most</h3>
          <p>
            Millions of people share wishes with family and friends on
            Ønskeskyen. One link to a fake webshop can cost both money and
            trust.
          </p>
        </div>
      </div>
    </section>
  );
}
