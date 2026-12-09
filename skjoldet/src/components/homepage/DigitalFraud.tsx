import {
  ShoppingCart,
  Mail,
  TrendingUp,
  ShieldCheck,
  LineChart,
  Radar,
} from "lucide-react";

const USE_digital_fraud = [
  {
    icon: ShieldCheck,
    title: "Stop Fraud Payments",
    text: "   Automatically stop fraudulent payments before money moves.",
  },
  {
    icon: LineChart,
    title: "Deep Fraud Intelligence ",
    text: "Get actionable insights for risk models and fraud teams.",
  },
  {
    icon: Radar,
    title: "Proactive Fraud Detection",
    text: "Protect customers with proactive fraud detection and warnings.",
  },
];

export default function DigitalFraud() {
  return (
    <section className="bg-[var(--section-green)] px-8 pt-[72px] pb-24 text-center ">
      <div className="mx-auto max-w-[1200px] ">
        <h2 className="  font-bold"> We stop digital fraud proactively</h2>
        <p className="mx-auto  mt-4 max-w-[620px] text-[17px] leading-relaxed ">
          The digital fraud reality evolves fast, and changes tactics at the
          blink of an eye. These are the most common scams we detect and warn
          about, stopping it before money has a chance to move.
        </p>

        <div className="mt-12   flex flex-wrap justify-center gap-x-16 gap-y-12">
          {[
            {
              icon: ShoppingCart,
              title: "Fraud webshops",
              text: "Deceptive webshops that copy real brands, and lure shoppers into paying for goods that never arrive. ",
            },
            {
              icon: Mail,
              title: "Phishing",
              text: "Fake online stores you are lured into through deceptive texts (SMS) or emails designed to steal your payment details, logins, or passwords.",
            },
            {
              icon: TrendingUp,
              title: "Investment fraud",
              text: "Fake investment platforms that promise high returns and drain victims' savings.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="flex max-w-[340px] flex-[1_1_260px] flex-col items-center gap-3.5"
            >
              <div className="mt-8 flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#95E89E] bg-[var(--panel)]">
                <Icon className="h-6 w-6 text-[var(--sage)]" strokeWidth={2} />
              </div>
              <h3 className="font-bold ">{title}</h3>
              <p className=" leading-relaxed ">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
