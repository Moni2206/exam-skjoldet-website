import Footer from "@/components/Footer";
import Hero from "@/components/cases-gowish/Hero";
import Online from "@/components/cases-gowish/OnlineScams";
import Protect from "@/components/cases-gowish/Protect";
import BeforeWithSkjolet from "@/components/cases-gowish/BeforeWithSkjolet";
import Header from "@/components/Header";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata = {
  title: "Ønskeskyen Case – Customer Cases",
  description:
    "SKJOLDET's technology is built into Ønskeskyen (GoWish). Users get a warning before they buy from a suspicious site.",
};

export default function CustomerCasesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-linear-to-b from-[var(--section-green)] from-0% to-[var(--section-dark)] to-100%">
      <Header />
      <main className="mx-auto max-w-6xl py-12 md:px-6">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Cases & Insights ", href: "/overview/Cases-Insights" },
            { label: "Customer Cases Ønskeskyen" },
          ]}
        />
        <Hero />
        <Online />
        <Protect />
        <BeforeWithSkjolet />
      </main>
      <Footer />
    </div>
  );
}
