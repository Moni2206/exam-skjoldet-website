import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function CasesInsightsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-green-50">
      <Header />

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="text-3xl font-bold text-[#142219]">Cases & Insights</h1>
      </main>

      <Footer />
    </div>
  );
}
