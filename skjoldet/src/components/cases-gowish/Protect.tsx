import { Link2, Search, ShoppingBag, TriangleAlert } from "lucide-react";

const steps = [
  {
    icon: Link2,
    title: "Wish is created",
    description: "The link is analysed.",
    badge: "Checked",
    variant: "sage",
  },
  {
    icon: TriangleAlert,
    title: "Suspicious link",
    description: "The creator gets a warning.",
    badge: "Warned",
    variant: "orange",
  },
  {
    icon: Search,
    title: "Friend or family clicks through",
    description: "The link is checked again.",
    badge: "Active",
    variant: "sage",
  },
  {
    icon: ShoppingBag,
    title: "Warning before purchase",
    description: "They are warned before they pay.",
    badge: "Warned",
    variant: "orange",
  },
] as const;

export default function Protect() {
  return (
    <section className=" px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-[80rem]">
        <h2 className="mb-12 text-center font-semibold">
          How we protect users
        </h2>

        {/* Ydre grøn boks */}
        <div className="flex flex-col items-center gap-8 rounded-2xl bg-[var(--section-green)] p-6 md:p-12 lg:flex-row lg:gap-12">
          {/* Venstre side: Mobilbillede */}
          <div className="flex w-full justify-center lg:w-5/12">
            <img
              className="w-full max-w-[260px] object-contain md:max-w-[440px]"
              src="/cases/mobil-gowish.png"
              alt="GoWish app med SKJOLDET advarsel"
            />
          </div>

          {/* Højre side: "From wish to purchase" liste */}
          <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-[var(--section-dark)]/90 lg:w-7/12">
            {/* Header i kortet */}
            <div className="border-b border-white/10 bg-black/20 px-6 py-4">
              <h3 className="!mb-0 text-base font-medium md:text-lg">
                From wish to purchase
              </h3>
            </div>

            {/* De 4 trin */}
            <div className="divide-y divide-white/10">
              {steps.map((step) => {
                const Icon = step.icon;
                const isOrange = step.variant === "orange";

                return (
                  <div
                    key={step.title}
                    className="flex items-center justify-between gap-4 px-5 py-4 md:px-6 md:py-5"
                  >
                    <div className="flex items-center gap-4">
                      {/* Ikon-boks */}
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                          isOrange
                            ? "bg-[var(--orange)] text-white"
                            : "bg-[var(--sage)] text-[var(--section-dark)]"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>

                      {/* Titel og beskrivelse */}
                      <div>
                        <h4 className="!mb-0.5 text-sm font-semibold md:text-base">
                          {step.title}
                        </h4>
                        <p className="!mb-0 text-xs text-[var(--p)] md:text-sm">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    {/* Status-badge til højre */}
                    <span
                      className={`shrink-0 rounded-md px-3 py-1 text-xs font-semibold ${
                        isOrange
                          ? "bg-[var(--orange)] text-[var(--section-)] "
                          : "bg-[var(--sage)] text-[var(--section-dark)]"
                      }`}
                    >
                      {step.badge}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
