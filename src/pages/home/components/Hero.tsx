import { business, photos } from "@/data/business";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-black">
      <div className="grid min-h-[640px] grid-cols-1 lg:min-h-[min(100vh,760px)] lg:grid-cols-[1.05fr_0.95fr]">
        {/* Copy panel */}
        <div className="relative flex flex-col justify-center px-4 pb-14 pt-[108px] md:px-10 lg:py-24 lg:pl-[max(2.5rem,calc((100vw-1440px)/2+2.5rem))]">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse at 8% 18%, oklch(var(--primary-500) / 0.18), transparent 58%)",
            }}
          ></div>

          <div className="relative">
            <div className="flex items-center gap-4">
              <img
                src={business.logo}
                alt="B.O. Mechanical skull emblem logo"
                title="B.O. Mechanical logo"
                className="h-[74px] w-[74px] shrink-0 object-contain md:h-[92px] md:w-[92px]"
              />
              <div>
                <div className="font-display text-[20px] leading-none text-background-50 md:text-[24px]">
                  B.O. Mechanical
                </div>
                <div className="font-label mt-1.5 flex items-center gap-2 text-[10px] text-primary-500 md:text-[11px]">
                  <span className="inline-block h-1.5 w-1.5 bg-primary-500"></span>
                  {business.tagline}
                </div>
              </div>
            </div>

            <h1 className="font-display mt-8 text-[46px] leading-[0.92] text-background-50 sm:text-[60px] lg:text-[72px] xl:text-[84px]">
              HVAC install,
              <br />
              repair &amp; maint.
              <br />
              <span className="text-primary-500">across Jersey.</span>
            </h1>

            <p className="mt-6 max-w-[480px] text-[15px] leading-relaxed text-background-50/65 md:text-[16.5px]">
              B.O. Mechanical handles the heating and cooling work other people avoid &mdash; commercial
              rooftop systems, full residential changeouts, ductless mini-splits and the service calls in
              between. Run by Billy, working {business.serviceArea}.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#estimate"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap bg-primary-500 px-6 py-3.5 font-label text-[13.5px] tracking-[0.12em] text-background-50 transition-colors hover:bg-primary-600"
              >
                Request an Estimate <i className="ri-arrow-right-up-line"></i>
              </a>
              <a
                href={business.phoneHref}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap border border-background-50/25 px-6 py-3.5 font-label text-[13.5px] tracking-[0.12em] text-background-50 transition-colors hover:border-background-50/60"
              >
                <i className="ri-phone-fill text-primary-500"></i> {business.phoneDisplay}
              </a>
            </div>

            <dl className="mt-10 grid max-w-[520px] grid-cols-3 gap-3 border-t border-background-50/10 pt-6">
              {[
                { k: "Commercial", v: "Rooftop & VRF systems" },
                { k: "Residential", v: "Repairs & changeouts" },
                { k: "3 Regions", v: "North, Central, South" },
              ].map((i) => (
                <div key={i.k}>
                  <dt className="font-display text-[15px] leading-tight text-background-50">{i.k}</dt>
                  <dd className="mt-1.5 font-label text-[9.5px] leading-relaxed tracking-[0.08em] text-background-50/40">
                    {i.v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Photo panel */}
        <div className="relative min-h-[360px] lg:min-h-0">
          <img
            src={photos.rooftop}
            alt="B.O. Mechanical technician beside a Mitsubishi commercial VRF unit on a New Jersey rooftop"
            title="B.O. Mechanical commercial rooftop HVAC work"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/25 to-transparent lg:from-black/80"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25"></div>

          <div className="absolute bottom-6 left-5 right-5 flex items-end justify-between gap-4 md:left-8 md:right-8">
            <div className="border-l-2 border-primary-500 pl-3">
              <div className="font-label text-[9.5px] text-background-50/60">ON THE JOB</div>
              <div className="mt-1 text-[13.5px] font-medium text-background-50">
                Commercial rooftop VRF installation
              </div>
            </div>
            <a
              href={business.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 shrink-0 items-center justify-center border border-background-50/30 text-background-50 transition-colors hover:border-primary-500 hover:text-primary-400"
              aria-label="B.O. Mechanical on Instagram"
            >
              <i className="ri-instagram-line"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}