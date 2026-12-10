import Header from "@/components/Header";
import Hero from "@/components/homepage/Hero";
import StoppingFraud from "@/components/homepage/StoppingFraud";
import CasesInsights from "@/components/homepage/CasesInsights";
import DigitalFraud from "@/components/homepage/DigitalFraud";
import IntelligenceLayer from "@/components/homepage/IntelligenceLayer";
import Benefits from "@/components/homepage/Benefits";

import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <Hero />
        <section className="bg-[var(--section-green)] py-20 px-6 md:py-40">
          <h2 className="font-semibold mb-20 text-center">
            Legacy fraud technology is treating the problem reactively
            <span className="block mt-[1.5rem]">Let's change the sequence</span>
          </h2>
          {/* Mobil */}
          <div className="mt-12 flex flex-col items-center gap-8 md:hidden">
            <video
              src="/video/figure.webm"
              autoPlay
              loop
              muted
              playsInline
              className="w-full max-w-4xl"
            />
          </div>

          {/* Desktop */}
          <video
            autoPlay
            muted
            playsInline
            className="hidden md:block mx-auto w-full max-w-7xl"
          >
            <source src="/video/figure.webm" type="video/webm" />
          </video>
        </section>
        <StoppingFraud />
        <DigitalFraud />
        <CasesInsights />
        <IntelligenceLayer />
        <Benefits />
      </main>
      <Footer />
    </div>
  );
}
