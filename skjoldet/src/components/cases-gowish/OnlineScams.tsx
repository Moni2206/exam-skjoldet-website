import { CalendarDays, ShoppingCart, TriangleAlert } from "lucide-react";

export default function OnlineScams() {
  return (
    <section className="px-4 ">
      <h2 className="mb-10 text-center">Online scams are common</h2>
      <div className="mx-auto grid max-w-[80rem] gap-6 md:grid-cols-3">
        <div className="flex flex-col items-center justify-start overflow-hidden rounded-xl border border-[var(--sage)]/30 bg-[var(--section-green)] p-6 text-center">
          <div className="mb-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--sage)] bg-[var(--section-dark)]">
            <TriangleAlert className="h-6 w-6 text-[var(--sage)]" />
          </div>
          <h3>34% have experienced online fraud</h3>
          <p>According to a report from the University of Southern Denmark.</p>
        </div>

        <div className="flex flex-col items-center justify-start overflow-hidden rounded-xl border border-[var(--sage)]/30 bg-[var(--section-green)] p-6 text-center">
          <div className="mb-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--sage)] bg-[var(--section-dark)]">
            <ShoppingCart className="h-6 w-6 text-[var(--sage)]" />
          </div>
          <h3>1 in 5 has met a fake shop</h3>
          <p>
            About one in five Danes has experienced fraud from fake shopping
            websites.
          </p>
        </div>

        <div className="flex flex-col items-center justify-start overflow-hidden rounded-xl border border-[var(--sage)]/30 bg-[var(--section-green)] p-6 text-center">
          <div className="mb-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--sage)] bg-[var(--section-dark)]">
            <CalendarDays className="h-6 w-6 text-[var(--sage)]" />
          </div>
          <h3>New scam sites every day</h3>
          <p>SKJOLDET finds around 20 new ones per day on average.</p>
        </div>
      </div>
    </section>
  );
}
