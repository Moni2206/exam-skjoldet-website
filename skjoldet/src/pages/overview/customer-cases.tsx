import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function CustomerCasesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-green-50">
      <Header />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="text-3xl font-bold text-[#142219]">Customer Cases</h1>
        <p className="mt-4 text-[#1D3123]">Ønskeskyen</p>
      </main>
      <Footer />
    </div>
  );
}
