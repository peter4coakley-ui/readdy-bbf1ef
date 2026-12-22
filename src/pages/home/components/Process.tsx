const steps = [
  {
    n: "01",
    title: "Call or text Billy",
    body: "Tell us what the system is doing, the property type and where it is. Commercial or residential.",
  },
  {
    n: "02",
    title: "We look at it",
    body: "Equipment gets checked on site — pressures, electrical, airflow, controls. No guessing from the driveway.",
  },
  {
    n: "03",
    title: "Scope agreed first",
    body: "You hear what's wrong, what the fix involves, and what it costs before anything gets opened up.",
  },
  {
    n: "04",
    title: "Done and tested",
    body: "The system gets run and checked after the work, the old parts and materials get cleared out.",
  },
];

export default function Process() {
  return (
    <section id="process" className="scroll-mt-[88px] bg-background-100">
      <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="font-label flex items-center gap-3 text-[11px] text-primary-600">
              <span className="h-px w-8 bg-primary-500"></span> How it goes
            </div>
            <h2 className="font-display mt-4 text-[38px] leading-[0.94] text-foreground-950 sm:text-[46px]">
              Four steps, no runaround.
            </h2>
            <p className="mt-5 max-w-[360px] text-[14.5px] leading-relaxed text-foreground-700">
              You deal with the person doing the work. That is the whole process.
            </p>
            <a
              href="#estimate"
              className="mt-8 inline-flex items-center gap-2 whitespace-nowrap bg-foreground-950 px-5 py-3 font-label text-[12.5px] tracking-[0.12em] text-background-50 transition-colors hover:bg-primary-500"
            >
              Start with a request <i className="ri-arrow-right-line"></i>
            </a>
          </div>

          <div className="lg:col-span-8">
            <ol className="grid grid-cols-1 gap-px bg-foreground-950/10 sm:grid-cols-2">
              {steps.map((s) => (
                <li key={s.n} className="group bg-background-50 p-6 md:p-8">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-[40px] leading-none text-background-300 transition-colors duration-300 group-hover:text-primary-500">
                      {s.n}
                    </span>
                    <span className="h-px flex-1 bg-foreground-950/10"></span>
                  </div>
                  <h3 className="font-display mt-5 text-[22px] leading-tight text-foreground-950">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-foreground-700">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}