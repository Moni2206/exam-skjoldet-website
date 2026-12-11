import Footer from "@/components/Footer";
import Hero from "@/components/cases-gowish/Hero";

import Online from "@/components/cases-gowish/OnlineScams";
import Header from "@/components/Header";

export default function CustomerCasesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-linear-to-b from-[var(--section-green)] from-20% to-[var(--section-dark)] to-80%">
      <Header />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <Hero />
        <Online />
      </main>
      <Footer />
    </div>
  );
}
