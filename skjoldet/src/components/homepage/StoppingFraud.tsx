"use client";

import { useEffect, useRef, useState } from "react";
import { LineChart, Radar, ShieldCheck } from "lucide-react";

interface GeneralStatistics {
  fraudCoverage: number;
  fraudSitesTotal: number;
  fraudSitesThisMonth: number;
  numUsers: number;
  scanPerformed: number;
  warningsSent: number;
}

const defaultGeneralStatistics: GeneralStatistics = {
  fraudCoverage: 90,
  fraudSitesTotal: 0,
  fraudSitesThisMonth: 1393,
  numUsers: 33183,
  scanPerformed: 2700000,
  warningsSent: 207000,
};

function parseFiniteNumber(value: unknown): number | undefined {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : undefined;
  }

  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : undefined;
  }

  return undefined;
}

function parseGeneralStatistics(value: unknown): GeneralStatistics | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return null;
  }

  const data = value as Record<string, unknown>;
  const keys: (keyof GeneralStatistics)[] = [
    "fraudCoverage",
    "fraudSitesTotal",
    "fraudSitesThisMonth",
    "numUsers",
    "scanPerformed",
    "warningsSent",
  ];
  const parsed: Partial<GeneralStatistics> = {};

  for (const key of keys) {
    const statistic = parseFiniteNumber(data[key]);
    if (statistic !== undefined) parsed[key] = statistic;
  }

  if (Object.keys(parsed).length === 0) return null;
  return { ...defaultGeneralStatistics, ...parsed };
}

function CountUp({
  target,
  suffix = "",
  compact = false,
}: {
  target: number;
  suffix?: string;
  compact?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);

        if (!entry?.isIntersecting) {
          setValue(0);
          return;
        }

        const start = performance.now();
        const duration = 1800;

        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(target * eased));

          if (progress < 1) frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  return (
    <span ref={ref} className="text-white">
      {compact && value >= 1000
        ? `${Math.floor(value / 1000).toLocaleString("da-DK")}K+`
        : value.toLocaleString("da-DK")}
      <span className="text-[#EFFDF1]">{suffix}</span>
    </span>
  );
}

export default function StoppingFraudAtScale() {
  const [statistics, setStatistics] = useState(defaultGeneralStatistics);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;
    const timeout = window.setTimeout(() => controller.abort(), 10_000);

    async function fetchStatistics() {
      try {
        const response = await fetch(
          "https://intelligence-api.skjoldet.com/api/statistics/general-stats",
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error(`Statistics request failed: ${response.status}`);
        }

        const data: unknown = await response.json();
        const parsedStatistics = parseGeneralStatistics(data);
        if (!parsedStatistics) {
          throw new Error("Statistics response has an unexpected format");
        }

        if (!cancelled) setStatistics(parsedStatistics);
      } catch (requestError) {
        if (!cancelled) {
          console.error("Failed to fetch statistics:", requestError);
          setError(true);
        }
      } finally {
        window.clearTimeout(timeout);
        if (!cancelled) setLoading(false);
      }
    }

    fetchStatistics();

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  return (
    <section className="bg-[var(--section-dark)] py-24">
      <div className="mx-auto max-w-md text-center md:max-w-2xl">
        <h2 className="mb-6 font-semibold">Stopping fraud - at scale</h2>
        <h3 className="leading-relaxed">
          Real-time proactive protection for every payment, customer and
          channel.
        </h3>
      </div>

      <div className="mx-auto mt-16 max-w-[20rem] md:max-w-[80rem]">
        {/* 3 Branchekort */}
        <div className="grid gap-6 text-center md:grid-cols-3">
          <div className="group rounded-2xl border border-white/20 bg-[var(--panel-light)] p-4 text-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-[var(--sage)] hover:shadow-xl md:p-10">
            <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-[var(--sage)] transition-colors group-hover:bg-[var(--sage)] group-hover:text-[var(--section-dark)] md:h-12 md:w-12">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="font-semibold">Financial Institutions</h3>
            <p className="leading-relaxed">
              Stop fraudulent payments and merchants before money moves through
              actionable evidence-based intelligence. It’s fast protection
              through fast adaptation.
            </p>
          </div>

          <div className="group rounded-2xl border border-white/20 bg-[var(--panel-light)] p-4 text-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-[var(--sage)] hover:shadow-xl md:p-10">
            <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-[var(--sage)] transition-colors group-hover:bg-[var(--sage)] group-hover:text-[var(--section-dark)] md:h-12 md:w-12">
              <LineChart className="h-6 w-6" />
            </div>
            <h3 className="font-semibold">E-commerce</h3>
            <p className="leading-relaxed">
              Fraudulent webshops target consumers as they browse, shop, and
              pay. Available both standalone and as a white-label solution, our
              platform protects consumers and legitimate retailers alike.
            </p>
          </div>

          <div className="group rounded-2xl border border-white/20 bg-[var(--panel-light)] p-4 text-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-[var(--sage)] hover:shadow-xl md:p-10">
            <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-[var(--sage)] transition-colors group-hover:bg-[var(--sage)] group-hover:text-[var(--section-dark)] md:h-12 md:w-12">
              <Radar className="h-6 w-6" />
            </div>
            <h3 className="font-semibold">Telco</h3>
            <p className="leading-relaxed">
              Fraud sites spreads through SMS and mobile channels. Our platform
              delivers evidence-based intelligence, that warns consumers at the
              edge, much earlier than legacy solutions.
            </p>
          </div>
        </div>

        {/* Video-sektion */}
        <div className="md:mt-12 flex flex-col items-center mgap-8 min-[1000px]:flex-row min-[900px]:justify-center">
          {/* Desktop */}
          <video
            src="/video/Skjoldet-fraud-desktop.webm"
            autoPlay
            loop
            muted
            playsInline
            className="hidden w-full max-w-[682px] object-cover md:block md:h-[380px]"
          />
          {/* Mobile */}
          <video
            src="/video/Skjoldet-fraud-mobil.webm"
            autoPlay
            loop
            muted
            playsInline
            className="w-full max-w-[682px] object-cover md:hidden"
          />

          {/* Statistikker under videoen */}

          <div className="mx-auto mt-0 w-full md:max-w-xl max-w-md overflow-hidden rounded-3xl border border-white/20 bg-[var(--panel-light)] shadow-lg">
            <div className="grid md:gap-12 gap-0 md:px-6 py-8 text-center sm:grid-cols-3 sm:px-8">
              <div className="flex flex-col items-center">
                <h2 className=" font-extrabold tracking-tight ">
                  <CountUp target={statistics.fraudCoverage} suffix="%" />
                </h2>
                <p className="mt-3  font-medium uppercase tracking-widest ">
                  Fraud coverage in the Nordics
                </p>
              </div>
              <div className="flex flex-col items-center">
                <h2 className="font-extrabold tracking-tight ">
                  <CountUp target={statistics.fraudSitesThisMonth} />
                </h2>
                <p className="mt-3 font-medium uppercase tracking-widest">
                  Fraud sites this month
                </p>
              </div>
              <div className="flex flex-col items-center">
                <h2 className=" font-extrabold tracking-tight ">
                  <CountUp target={statistics.warningsSent} compact />
                </h2>
                <p className="mt-3  font-medium uppercase tracking-widest ">
                  Proactive warnings issued
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
