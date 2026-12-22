import { Link } from "react-router-dom";
import { business } from "@/data/business";
import { maintenanceFaqs } from "@/data/maintenance";
import { H2, P } from "@/pages/blog/post/components/Prose";

const linkClass =
  "font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600";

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

const steps = [
  {
    n: "01",
    title: "Call or text Billy",
    body: "Tell him the town, the property type and what the system is doing. Commercial or residential.",
  },
  {
    n: "02",
    title: "The equipment gets looked at",
    body: "Checked on site while it runs — pressures, electrical, airflow and controls. No guessing from the driveway.",
  },
  {
    n: "03",
    title: "Scope agreed first",
    body: "Anything the check turns up is explained, with what the fix involves and what it costs, before anything gets opened up.",
  },
  {
    n: "04",
    title: "Done and tested",
    body: "The system is run and checked after the work, and old parts and materials are cleared out.",
  },
];

const haveReady = [
  "The town and the property type.",
  "What the system is doing, or that you want a routine check before the season.",
  "Whether it is one zone or the whole building.",
  "The equipment make and model, if it is visible on the unit.",
];

export default function MaintenanceDetails() {
  return (
    <>
      <section className="mt-12">
        <H2 id="where-we-work">Where we work</H2>
        <P>
          Maintenance visits run across North, Central and South Jersey, for houses and commercial buildings
          in the same three regions the rest of the work covers.
        </P>
        <div className="mt-7 space-y-px bg-foreground-950/10">
          {regions.map((region, i) => (
            <div key={region.name} className="flex items-start gap-5 bg-background-50 p-5">
              <span className="font-display w-6 shrink-0 pt-0.5 text-[13px] text-primary-600">
                0{i + 1}
              </span>
              <div>
                <div className="font-display text-[20px] leading-tight text-foreground-950">
                  {region.name}
                </div>
                <div className="mt-1.5 text-[13.5px] leading-relaxed text-foreground-600">
                  {region.note}
                </div>
              </div>
            </div>
          ))}
        </div>
        <P>
          If the building is in New Jersey, it is worth a call. Give the town and the property type and you
          will get a straight answer on whether it is covered.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="how-to-schedule">How to schedule</H2>
        <P>
          Call or text{" "}
          <a href={business.phoneHref} className={linkClass}>
            {business.phoneDisplay}
          </a>{" "}
          with the town, the property type and what the system is doing. That is the whole booking process
          &mdash; there is no call centre taking notes and no handoff to somebody else later.
        </P>

        <div className="mt-7 grid grid-cols-1 gap-px bg-foreground-950/10 sm:grid-cols-2">
          {steps.map((step) => (
            <div key={step.n} className="bg-background-50 p-5">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-[34px] leading-none text-background-300">
                  {step.n}
                </span>
                <span className="h-px flex-1 bg-foreground-950/10"></span>
              </div>
              <p className="font-display mt-4 text-[19px] leading-tight text-foreground-950">
                {step.title}
              </p>
              <p className="mt-2 text-[13.5px] leading-[1.75] text-foreground-700">{step.body}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 font-display text-[19px] leading-tight text-foreground-950">
          What to have ready
        </p>
        <ul className="mt-4 space-y-2.5">
          {haveReady.map((line) => (
            <li key={line} className="flex items-start gap-3">
              <i className="ri-checkbox-blank-circle-fill mt-2.5 text-[5px] text-primary-500"></i>
              <span className="max-w-[680px] text-[14.5px] leading-[1.75] text-foreground-700">
                {line}
              </span>
            </li>
          ))}
        </ul>
        <P>
          Nothing on this site is priced, because the number depends on the equipment and its condition.
          That is exactly why the scope is settled after the system has been looked at instead of quoted
          blind over the phone.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="faq">Questions that come up</H2>
        <div className="mt-7 space-y-px bg-foreground-950/10">
          {maintenanceFaqs.map((faq) => (
            <div key={faq.q} className="bg-background-50 p-5 md:p-6">
              <p className="font-display text-[18px] leading-tight text-foreground-950 md:text-[20px]">
                {faq.q}
              </p>
              <p className="mt-2.5 max-w-[700px] text-[14px] leading-[1.78] text-foreground-700">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 border-t border-foreground-950/10 pt-8">
        <p className="max-w-[740px] text-[15.5px] leading-[1.8] text-foreground-800">
          To book a maintenance visit, call or text{" "}
          <a href={business.phoneHref} className={linkClass}>
            {business.phoneDisplay}
          </a>{" "}
          or send the details through the{" "}
          <Link to="/#estimate" className={linkClass}>
            Request Estimate form
          </Link>
          . The rest of the commercial and residential work is on the{" "}
          <Link to="/" className={linkClass}>
            home page
          </Link>
          , and the writing on installs and repairs is on the{" "}
          <Link to="/blog" className={linkClass}>
            blog
          </Link>
          .
        </p>
      </section>
    </>
  );
}