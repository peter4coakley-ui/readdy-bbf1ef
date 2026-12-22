import { business } from "@/data/business";

const regions = [
  {
    name: "North Jersey",
    note: "Bergen, Passaic, Essex, Hudson and the surrounding counties.",
  },
  {
    name: "Central Jersey",
    note: "Middlesex, Mercer, Monmouth, Union and the surrounding counties.",
  },
  {
    name: "South Jersey",
    note: "Camden, Burlington, Gloucester, Atlantic and the surrounding counties.",
  },
];

export default function ServiceArea() {
  return (
    <section id="area" className="scroll-mt-[88px] bg-background-100">
      <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="font-label flex items-center gap-3 text-[11px] text-primary-600">
              <span className="h-px w-8 bg-primary-500"></span> Where we work
            </div>
            <h2 className="font-display mt-4 text-[38px] leading-[0.94] text-foreground-950 sm:text-[48px]">
              North, Central and South Jersey.
            </h2>
            <p className="mt-5 max-w-[460px] text-[14.5px] leading-relaxed text-foreground-700">
              If the job is in New Jersey, it is worth a call. Tell us the town and the property type and
              we will tell you straight whether we cover it.
            </p>

            <div className="mt-8 space-y-px bg-foreground-950/10">
              {regions.map((r, i) => (
                <div key={r.name} className="flex items-start gap-5 bg-background-50 p-5">
                  <span className="font-display w-6 shrink-0 pt-0.5 text-[13px] text-primary-600">
                    0{i + 1}
                  </span>
                  <div>
                    <div className="font-display text-[21px] leading-tight text-foreground-950">
                      {r.name}
                    </div>
                    <div className="mt-1.5 text-[13.5px] leading-relaxed text-foreground-600">{r.note}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={business.phoneHref}
                className="inline-flex items-center gap-2 whitespace-nowrap bg-foreground-950 px-5 py-3 font-label text-[12.5px] tracking-[0.12em] text-background-50 transition-colors hover:bg-primary-500"
              >
                <i className="ri-phone-fill text-primary-500"></i> {business.phoneDisplay}
              </a>
              <span className="font-label text-[10.5px] tracking-[0.1em] text-foreground-500">
                Call or text
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-[340px] overflow-hidden border border-foreground-950/10 md:h-[440px]">
              <iframe
                title="B.O. Mechanical service area across New Jersey"
                src="https://www.google.com/maps?q=New+Jersey,USA&output=embed"
                loading="lazy"
                className="h-full w-full"
              ></iframe>
            </div>
            <p className="mt-3 text-[12px] text-foreground-500">
              Service coverage across {business.serviceArea}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}