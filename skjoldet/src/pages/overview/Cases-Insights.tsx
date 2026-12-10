import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function CasesInsightsPage() {
  return (
    <div className="min-h-screen bg-[var(--section-dark)] ">
      <Header />

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="text-3xl font-bold text-[#142219]">Cases & Insights</h1>
        <h3>
          Discover how SKJOLDET helps businesses and consumers stay ahead of
          digital fraud. Explore real-world partnerships, measurable results,
          technology insights and examples of emerging online threats.
        </h3>
      </main>

      <Footer />
    </div>
  );
}
