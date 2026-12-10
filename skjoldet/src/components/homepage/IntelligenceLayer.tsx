const PROMISES = [
  "No bank or company data needed.",
  "No customer monitoring",
  "Zero integration burden",
];

export default function IntelligenceLayer() {
  return (
    <section className="bg-[var(--section-green)] px-4 py-16 md:px-6 md:py-20">
      <h2 className="mb-8 text-center  font-bold  md:mb-20 ">
        Our proprietary fraud intelligence layer
      </h2>

      <div className="mx-auto grid max-w-[80rem] items-center gap-8 pb-8 md:grid-cols-[1.1fr_1fr] md:gap-10 md:pb-20">
        <style>{`
        .fraxis-intelligence-text .lead {
          margin: 0 0 16px;
          color: #f1f8e6;
          
          font-weight: 700;
          line-height: 1.4;
        }
        .fraxis-intelligence-text .body {
          margin: 0;
          color: #b9ceb9;
        
          line-height: 1.7;
        }
       
          .fraxis-intelligence-text .promises {
  position: relative;
  display: grid;
  gap: 10px;
  list-style: none;
  margin: 24px 0 0;
 
}

.fraxis-intelligence-text .promises::before {
  content: "";
  position: absolute;
  bottom: -22px;
  left: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, #74e080, transparent);
}
        .fraxis-intelligence-text .promises li {
          color: #f1f8e6;
          font-weight: 700;
        }
        .fraxis-intelligence-text .check {
          margin-right: 10px;
          color: #74e080;
        }
      `}</style>

        <div className="fraxis-intelligence-text group mx-auto w-full p-6 text-[#E4F5E5]  md:p-10">
          <p className="lead">
            Proactive, evidence-based intelligence that stops fraud before money
            moves
          </p>

          <ul>
            {PROMISES.map((promise) => (
              <li key={promise}>
                <span className="check" aria-hidden="true">
                  ✓
                </span>
                {promise}
              </li>
            ))}
          </ul>

          <p className="body promises">
            Our external sensory layer sees consumers’ exposure to fraud live,
            as the browse shop and pay. This actionable, evidence-based engine
            turns every scan and warning into data your bank or financial
            institutions can act on.
            <span className="mt-5 block">
              Implementation is seamless, near instananeous and delivers results
              immediately.
            </span>
          </p>
        </div>

        <div className="mx-auto w-full max-w-xl px-4 md:max-w-none">
          <div className="flex items-stretch justify-center gap-3 sm:gap-6 md:gap-8">
            <img
              src="/imge/green-figure.png"
              alt="Green figure showing the fraud intelligence layers"
              className="h-[180px] w-auto shrink-0 object-contain xs:h-[180px] sm:h-[220px] md:h-[250px] lg:h-[300px] xl:h-[360px]"
            />
            <ul className="flex min-w-0 flex-col justify-between text-[12px] min-[1000px]:py-10 text-left  leading-snug text-white py-[28px]  xl:py-14 lg:py-11">
              <li>Real user exposure</li>
              <li>AI detection & analysis</li>
              <li>Actionable fraud signals</li>
              <li>Bank systems</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
