import Button from "@/components/Button";

export default function CasesInsights() {
  return (
    <section className="bg-[var(--section-dark)] px-8 pt-[72px] pb-24 ">
      <div className="mx-auto max-w-[1200px] flex flex-row justify-between text-center">
        <h2>Cases & insights</h2>
        <div className="text-lg mb-2">
          <Button href="/overview/Cases-Insights">See our cases</Button>
        </div>
      </div>
      <p className="mx-auto  mt-4    ">
        We have helped many companies to stop fraud and protect their customers.
        Here are some of our cases and insights.
      </p>
    </section>
  );
}
