import Footer from "@/components/Footer";
import Hero from "@/components/cases-gowish/Hero";

import Online from "@/components/cases-gowish/OnlineScams";

import Protect from "@/components/cases-gowish/Protect";
import BeforeWithSkjolet from "@/components/cases-gowish/BeforeWithSkjolet";

import Header from "@/components/Header";

export default function CustomerCasesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-linear-to-b from-[var(--section-green)] from-0% to-[var(--section-dark)] to-100% ">
      <Header />
      <main className="mx-auto max-w-6xl md:px-6 py-12">
        <Hero />
        <Online />
        <Protect />
        <BeforeWithSkjolet />
      </main>
      <Footer />
    </div>
  );
}
