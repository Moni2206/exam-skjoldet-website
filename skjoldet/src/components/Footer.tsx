const Footer = () => (
  <footer className="bg-[#1A2B1C] px-6 py-12 text-white">
    <div className="mx-auto max-w-6xl">
      <div className="mb-8 grid grid-cols-1 items-center gap-8 md:grid-cols-[auto_minmax(0,1fr)_auto]">
        <img
          src="/logo/Skjoldet-logo-white.svg"
          alt="SKJOLDET Business"
          className="mx-auto w-40 shrink-0 object-contain md:mx-0 md:w-60"
        />
        <div className="mx-auto text-center max-w-md text-sm leading-relaxed">
          <p className="m-0   font-semibold text-[#b1d8b7]">
            Stopping Fraud Before Money Moves
          </p>
          <p className="m-0 mt-2 text-[#b1d8b7]">
            We deliver real-time proactive fraud prevention for financial
            institutions, e-commerce platforms, telcos and more
          </p>
        </div>
        <div className="space-y-2 text-center text-sm leading-relaxed not-italic md:text-right">
          <p className="m-0 text-base   font-semibold text-[#b1d8b7]">
            SKJOLDET Software ApS
          </p>
          <p className="m-0 mt-2 text-[#b1d8b7]">CVR: 44977605</p>
          <p className="m-0 mt-2 text-[#b1d8b7]">
            Diplomvej 381, 2800 Kongens Lyngby
          </p>
          <p className="m-0 mt-2 text-[#b1d8b7]">
            Email:{" "}
            <a
              href="mailto:info@SKjOLDET.ai"
              className="transition-colors hover:text-white"
            >
              info@SKjOLDET.ai
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-[#b1d8b7]/20 pt-6 text-center text-sm text-[#b1d8b7]">
        © 2026 SKJOLDET. Protecting the digital world, one threat at a time.
      </div>
    </div>
  </footer>
);

export default Footer;
