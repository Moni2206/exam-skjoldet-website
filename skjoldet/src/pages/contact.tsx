import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-green-50">
      <Header />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="text-3xl font-bold text-[#142219]">Contact</h1>
        <p className="mt-4 text-[#1D3123]">
          Email: <a href="mailto:info@fraxis.ai">info@fraxis.ai</a>
        </p>
      </main>
      <Footer />
    </div>
  );
}
