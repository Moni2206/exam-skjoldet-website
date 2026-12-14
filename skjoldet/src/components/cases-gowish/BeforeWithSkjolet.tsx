import { ArrowRight } from "lucide-react";

export default function BeforeWithSkjolet() {
  return (
    <section className="md:px-6 px-4 pb-20 md:pb-28">
      {/* Det grønne kort: to kolonner på computer, under hinanden på mobil */}
      <div className="mx-auto grid max-w-6xl items-center gap-8 rounded-xl bg-[var(--section-green)] py-2 p-1 md:p-6 md:grid-cols-2 md:p-12">
        <div className="flex flex-col gap-6 rounded-xl  py-4 px-3 md:py-0 md:px-0 bg-[var(--panel)] p-1 md:p-6">
          {/* Række 1: Before */}
          <div>
            <h3 className="mb-3 text-lg font-bold">Before</h3>
            <div className="flex items-center gap-2">
              <div className="flex h-[44px] flex-1 items-center justify-center rounded-full bg-[var(--section-green)]">
                <p className="mb-0 text-[var(--heading)] md:font-bold ">
                  Fraud site
                </p>
              </div>
              <div className="text-[var(--heading)]">
                <ArrowRight className="h-5 w-5 md:h-8 md:w-5" />
              </div>
              <div className="flex h-[44px] flex-1 items-center justify-center rounded-full bg-[var(--section-green)]">
                <p className="mb-0 text-[var(--heading)] md:font-bold">
                  Payment
                </p>
              </div>
              <div className="text-[var(--heading)] ">
                <ArrowRight className="h-5 w-5 md:h-8 md:w-5" />
              </div>
              <div className="flex h-[44px] flex-1 items-center justify-center rounded-full bg-[var(--orange)]">
                <p className="mb-0 text-[var(--heading)] md:font-bold">
                  Report
                </p>
              </div>
            </div>
          </div>

          {/* Række 2: With Skjoldet */}
          <div>
            <h3 className="mb-3 text-lg font-bold">
              With <em>Skjoldet</em>
            </h3>
            <div className="flex items-center gap-2">
              <div className="flex h-[44px] flex-1 items-center justify-center rounded-full bg-[var(--section-green)]">
                <p className="mb-0 text-[var(--heading)] md:font-bold">
                  Fraud site
                </p>
              </div>
              <div className="text-[var(--heading)]">
                <ArrowRight className="h-5 w-5 md:h-8 md:w-5" />
              </div>
              <div className="flex h-[44px] flex-1 items-center justify-center rounded-full bg-[var(--section-green)]">
                <p className="mb-0 text-[var(--heading)] md:font-bold ">
                  Warning
                </p>
              </div>
              <div className="text-[var(--heading)]">
                <ArrowRight className="h-5 w-5 md:h-8 md:w-5" />
              </div>
              <div className="flex h-[44px] flex-1 items-center justify-center rounded-full bg-[var(--sage)]">
                <p className="mb-0 md:font-bold text-[var(--section-dark)]">
                  Stopped
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* HØJRE: overskrift og tekst */}
        <div className="text-left">
          <h2>Stop the scam before the money moves</h2>
          <p>
            Instead of reacting after a payment, SKJOLDET checks the website
            before the money moves. A site is analysed in seconds, and the user
            gets a warning. In Ønskeskyen this happens twice: when a wish is
            created, and again when someone clicks through to buy.
          </p>
        </div>
      </div>
    </section>
  );
}
