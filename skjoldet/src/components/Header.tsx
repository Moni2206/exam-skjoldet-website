// Skal være i toppen, fordi menuen bruger useState og kan åbne/lukke ved klik i browseren
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import Button from "@/components/Button";
import { CASES } from "@/components/menu/MenuCasesInsights";
import { div } from "framer-motion/m";

export default function Header() {
  // Mine tre "kontakter" der husker om menuerne er åbne (true) eller lukkede (false)
  const [isDesktopOpen, setIsDesktopOpen] = useState(false); // Den brede menu på computer
  const [isMobileOpen, setIsMobileOpen] = useState(false); // Hele mobilmenuen
  const [isMobileCasesOpen, setIsMobileCasesOpen] = useState(false); // Fold-ud delen under Cases på mobil

  return (
    <>
      {/* Øverste lille bar (Private / Business) */}
      <div className="bg-[#142219] text-white h-[40px]">
        <div className="container mx-auto px-6 md:px-10 h-full flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <a
              href="https://skjoldet.com"
              className="font-medium hover:text-[#b1d8b7] transition-colors py-0.5"
            >
              Private
            </a>
            <span className="font-medium text-white bg-[#2f5233]/40 border border-[#b1d8b7]/30 px-2 py-0.5 rounded">
              Business
            </span>
          </div>
        </div>
      </div>

      {/* Hoved-headeren der sidder fast i toppen når man scroller (sticky top-0) */}
      <header className="relative bg-[#1D3123] border-b border-[#b1d8b7]/20 sticky top-0 z-40 px-6 py-4">
        <div className="mx-auto max-w-6xl flex items-center justify-between">
          <Link href="/">
            <img
              src="/logo/Skjoldet-logo-white.svg"
              alt="SKJOLDET Business"
              className="w-36 md:w-40 object-contain"
            />
          </Link>

          {/* Desktop menu: Er skjult på mobil (hidden), men vises på computer (md:flex) */}
          <nav
            aria-label="Desktop navigation"
            className="hidden md:flex items-center gap-8"
          >
            <button
              type="button"
              onClick={() => setIsDesktopOpen(!isDesktopOpen)} // Vender åben/lukket om ved klik
              className="flex items-center gap-2 font-medium  transition-colors text-md  text-[var(--heading)]  hover:bg-[var(--sage)]]"
            >
              Cases & Insights
              {/* Pilen drejer 180 grader rundt når menuen er åben */}
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  isDesktopOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Min genanvendelige Button-komponent */}
            <div className="text-lg">
              <Button href="/contact">Contact us</Button>
            </div>
          </nav>

          {/* Burger-ikon til mobil: Vises kun på mobil (md:hidden) */}
          <button
            type="button"
            onClick={() => setIsMobileOpen(true)}
            aria-label="Åbn menu"
            className="md:hidden text-white p-1"
          >
            <Menu className="h-7 w-7" />
          </button>
        </div>

        {/* Mega-menu på computer: Viser sig kun hvis isDesktopOpen er true */}
        {isDesktopOpen && (
          // left-0 right-0 w-full gør at boksen fylder hele skærmens bredde lige under headeren
          <div className="hidden md:block absolute left-0 right-0 top-full w-full border-b border-[#b1d8b7]/20 bg-[#142219] shadow-2xl">
            <div className="mx-auto max-w-6xl px-6 py-8">
              {/* Viser mine cases i 3 kolonner */}
              <div className="grid grid-cols-3 gap-4">
                {/* Henter alle mine cases automatisk fra MenuCasesInsights.ts */}
                {CASES.map(({ title, subtitle, path }, index) => (
                  <Link
                    key={title}
                    href={path}
                    onClick={() => setIsDesktopOpen(false)} // Lukker menuen igen når jeg klikker på et kort
                    className={`group rounded-lg border p-4 transition-all hover:border-[#b1d8b7]/50 hover:bg-[#2f5233]/30 ${
                      // Det første kort ("Se alle") får en lidt tydeligere baggrund
                      index === 0
                        ? "border-[#b1d8b7]/40 bg-[#1D3123]"
                        : "border-[#b1d8b7]/10 bg-[#1D3123]/40"
                    }`}
                  >
                    <div className="text-base font-semibold text-white group-hover:text-[#b1d8b7]">
                      {title.trim()}
                    </div>
                    <div className="mt-1 text-xs leading-relaxed text-[#b1d8b7]">
                      {subtitle}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobilmenuen: Dækker hele skærmen (fixed inset-0 z-50) når isMobileOpen er true */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-[#1E2E21] text-white md:hidden">
          {/* Øverste linje med luk-kryds til højre */}
          <div className="flex justify-end border-b border-[#4A634E] px-6 py-5">
            <button
              type="button"
              onClick={() => setIsMobileOpen(false)}
              aria-label="Luk menu"
              className="text-[#5C7560] hover:text-white transition-colors"
            >
              <X className="h-8 w-8 stroke-[1.5]" />
            </button>
          </div>

          {/* Menupunkter med de vandrette streger imellem */}
          <nav aria-label="Mobil navigation" className="flex flex-col">
            <Link
              href="/"
              onClick={() => setIsMobileOpen(false)}
              className="border-b border-[#4A634E] px-10 py-4 text-xl font-normal text-white hover:bg-[#273B2B]"
            >
              Home
            </Link>

            {/* Fold-ud menu til Cases and results */}
            <div className="border-b border-[#4A634E]">
              <button
                type="button"
                onClick={() => setIsMobileCasesOpen(!isMobileCasesOpen)}
                className="flex w-full items-center justify-between px-10 py-4 text-xl  text-[var(--heading)]  hover:bg-[var(--sage)]"
              >
                <span>Cases and results</span>
                <ChevronDown
                  className={`h-6 w-6 text-[#A9D69E] transition-transform duration-200 ${
                    isMobileCasesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Underpunkterne der folder sig ud nedenunder ved klik */}
              {isMobileCasesOpen && (
                <div className="flex flex-col bg-[#162319] px-10 py-2">
                  {CASES.map(({ title, path }) => (
                    <Link
                      key={title}
                      href={path}
                      onClick={() => {
                        // Lukker begge menuer når jeg vælger en underside
                        setIsMobileOpen(false);
                        setIsMobileCasesOpen(false);
                      }}
                      className="py-2.5 text-base text-[#b1d8b7] hover:text-white"
                    >
                      {title.trim()}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Den brede lysegrønne Contact US knap */}
          <div className="mt-8">
            <Link
              href="/contact"
              onClick={() => setIsMobileOpen(false)}
              className="block w-full bg-[#A9D69E] py-3.5 text-center text-base font-medium text-black transition-colors hover:bg-[#96c78a]"
            >
              Contact US
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
