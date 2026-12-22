import { Link } from "react-router-dom";
import { photos } from "@/data/business";

type Service = {
  n: string;
  icon: string;
  title: string;
  body: string;
  to?: string;
};

const services: Service[] = [
  {
    n: "01",
    icon: "ri-building-4-line",
    title: "Commercial HVAC",
    body:
      "Rooftop packaged units, VRF and split systems for commercial buildings. Installation, replacement and service work handled on site.",
  },
  {
    n: "02",
    icon: "ri-home-4-line",
    title: "Residential HVAC",
    body:
      "Heating and cooling service for houses across New Jersey — conventional split systems, air handlers and heat pumps.",
  },
  {
    n: "03",
    icon: "ri-tools-line",
    title: "Repair & Diagnostics",
    body:
      "No heat, no cooling, short cycling, electrical and control faults. We find the actual problem and fix it properly.",
  },
  {
    n: "04",
    icon: "ri-settings-3-line",
    title: "Installation & Changeouts",
    body:
      "New equipment installed, lines run, connections tested. Old systems removed and the site left clean.",
  },
  {
    n: "05",
    icon: "ri-refresh-line",
    title: "Preventive Maintenance",
    body:
      "Scheduled tune-ups and system checks to catch small faults before they turn into a mid-summer breakdown.",
    to: "/hvac-maintenance-new-jersey",
  },
  {
    n: "06",
    icon: "ri-temp-cold-line",
    title: "Ductless Mini-Splits",
    body:
      "High-wall ductless units for rooms, additions and spaces without ductwork — including outdoor condenser mounting and line sets.",
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-[88px] bg-background-50">
      <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">
        <div className="flex flex-col gap-6 border-b border-foreground-950/10 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="font-label flex items-center gap-3 text-[11px] text-primary-600">
              <span className="h-px w-8 bg-primary-500"></span> What we do
            </div>
            <h2 className="font-display mt-4 max-w-[720px] text-[38px] leading-[0.94] text-foreground-950 sm:text-[48px] lg:text-[58px]">
              Commercial and residential. <span className="text-primary-600">Same trade, same standard.</span>
            </h2>
          </div>
          <p className="max-w-[330px] text-[14.5px] leading-relaxed text-foreground-700">
            Everything on this list is work B.O. Mechanical takes on directly &mdash; no subcontractors
            warming up in your driveway.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px bg-foreground-950/10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.n}
              className="group relative bg-background-50 p-6 transition-colors duration-300 hover:bg-background-100 md:p-8"
            >
              <div className="flex items-start justify-between">
                <span className="font-display text-[13px] text-foreground-400">{s.n}</span>
                <span className="flex h-10 w-10 items-center justify-center border border-foreground-950/10 text-foreground-600 transition-colors duration-300 group-hover:border-primary-500 group-hover:bg-primary-500 group-hover:text-background-50">
                  <i className={`${s.icon} text-[17px]`}></i>
                </span>
              </div>
              <h3 className="font-display mt-8 text-[24px] leading-tight text-foreground-950 md:text-[27px]">
                {s.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-foreground-700">{s.body}</p>
              {s.to && (
                <Link
                  to={s.to}
                  className="mt-4 inline-flex items-center gap-1.5 font-label text-[11px] tracking-[0.12em] text-primary-700 transition-colors hover:text-primary-600"
                >
                  What a visit covers <i className="ri-arrow-right-line"></i>
                </Link>
              )}
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-primary-500 transition-all duration-500 group-hover:w-full"></span>
            </article>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-px bg-foreground-950/10 md:grid-cols-12">
          <div className="relative min-h-[320px] overflow-hidden bg-background-100 md:col-span-5">
            <img
              src={photos.miniSplit}
              alt="Ductless mini-split condenser mounted on the exterior wall of a New Jersey home"
              title="Ductless mini-split installation by B.O. Mechanical"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>
          <div className="bg-foreground-950 p-7 md:col-span-7 md:p-10">
            <div className="font-label flex items-center gap-3 text-[10.5px] text-primary-500">
              <span className="h-px w-6 bg-primary-500"></span> Ductless, done right
            </div>
            <h3 className="font-display mt-4 max-w-[520px] text-[28px] leading-[1] text-background-50 md:text-[38px]">
              Mini-split installs: bracket, line set, drain, vacuum &mdash; the parts that decide whether it lasts.
            </h3>
            <p className="mt-4 max-w-[560px] text-[14px] leading-relaxed text-background-50/60">
              A ductless unit is only as good as its installation. Condenser mounted level and clear of the
              wall, lines protected and sealed, condensate routed away from the foundation, system evacuated
              before charge.
            </p>
            <a
              href="#estimate"
              className="mt-7 inline-flex items-center gap-2 whitespace-nowrap bg-primary-500 px-5 py-3 font-label text-[12.5px] tracking-[0.12em] text-background-50 transition-colors hover:bg-primary-600"
            >
              Talk about a mini-split <i className="ri-arrow-right-line"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}