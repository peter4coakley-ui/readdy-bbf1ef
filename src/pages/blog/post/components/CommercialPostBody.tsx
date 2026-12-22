import { Link } from "react-router-dom";
import { business } from "@/data/business";
import { H2, H3, Lead, P } from "@/pages/blog/post/components/Prose";

const equipmentTypes = [
  {
    title: "Packaged rooftop units",
    body: "Heating and cooling in one cabinet, sitting on a curb on the roof, ducted down into the building. One unit typically serves one zone, which means one failure takes that zone with it.",
  },
  {
    title: "VRF systems",
    body: "An outdoor condenser connected to multiple indoor units, each with its own control. Suited to buildings where several rooms or zones need to be run differently, and where a single central system would compromise somewhere.",
  },
  {
    title: "Commercial split systems",
    body: "An outdoor unit paired with indoor equipment serving a commercial space. The same idea as a house system at a bigger scale, and just as dependent on how it was installed and how it is looked after.",
  },
];

const replaceSignals = [
  "How many units serve the building, and whether one failure leaves tenants without heat or cooling.",
  "Whether parts are available for that model and that refrigerant type.",
  "How often the same unit has been repaired already.",
  "Whether the building is planning an HVAC upgrade anyway.",
  "How much downtime the business can actually absorb.",
];

const callChecklist = [
  "The town and the property type.",
  "What the system is doing: not heating, not cooling, short cycling, tripping a breaker, or a specific error code.",
  "Whether it is one zone or the whole building.",
  "Any roof access details or building hours that affect the visit.",
  "The equipment make and model, if it is visible on the unit.",
];

const area = [
  {
    region: "North Jersey",
    counties: "Bergen, Passaic, Essex, Hudson and the surrounding counties",
  },
  {
    region: "Central Jersey",
    counties: "Middlesex, Mercer, Monmouth, Union and the surrounding counties",
  },
  {
    region: "South Jersey",
    counties: "Camden, Burlington, Gloucester, Atlantic and the surrounding counties",
  },
];

export default function CommercialPostBody() {
  return (
    <article>
      <div className="space-y-5">
        <Lead>
          Commercial rooftop HVAC in New Jersey is a different job from a furnace in a house. Packaged
          rooftop units and VRF systems sit on the roof, serve more than one zone and can take a tenant's
          heat or cooling down with them. They have to handle cold winters and humid summers, and the
          repair-or-replace call usually turns on what a technician finds on site — pressures, electrical,
          airflow and controls — not the age stamped on the nameplate. B.O. Mechanical works on rooftop
          packaged units, VRF and split systems for commercial buildings across North, Central and South
          Jersey, and Billy handles the diagnosis and repair directly.
        </Lead>
      </div>

      <section className="mt-12">
        <H2 id="what-counts">What counts as commercial rooftop HVAC</H2>
        <P>
          Commercial HVAC covers the equipment that conditions a building rather than a single house or
          apartment. Most of it lives out of sight, which is part of why a problem on it is harder to
          reason about from inside the space: you hear the complaint, not the equipment.
        </P>
        <div className="mt-7 space-y-px bg-foreground-950/10">
          {equipmentTypes.map((item) => (
            <div key={item.title} className="bg-background-50 p-5">
              <p className="font-display text-[18px] leading-tight text-foreground-950">{item.title}</p>
              <p className="mt-2 max-w-[680px] text-[14px] leading-[1.75] text-foreground-700">
                {item.body}
              </p>
            </div>
          ))}
        </div>
        <P>
          B.O. Mechanical installs, replaces and services all three types, on site, without handing the work
          to a subcontractor. That matters on a commercial building more than it might sound: the person who
          quoted the job is the person who opens the unit.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="service-call">How a commercial service call differs from a home visit</H2>
        <P>
          The equipment is bigger, access is harder and more people are affected when it stops. A rooftop
          visit starts with getting to the unit safely and understanding what the building needs while it is
          down, because a storefront or an office full of people is a different clock than one cold room in a
          house.
        </P>
        <P>
          Then it is the same diagnosis on a larger scale: pressures, electrical, airflow and controls,
          checked on site. No guessing from the driveway. The unit gets opened, tested and the actual fault
          located, rather than a part being changed on the strength of a symptom.
        </P>

        <H3>Scope and cost agreed before anything comes apart</H3>
        <P>
          Before anything is opened up, you hear what is wrong, what the fix involves and what it costs. On a
          commercial job that matters more than on a house: a vague guess can turn into a week of tenant
          complaints, and a repair that gets discovered halfway through leaves no position to make a
          decision from.
        </P>
        <P>
          Nothing on the site is priced, because the number depends on the equipment and what is actually
          wrong with it. That is exactly why the scope is settled after the on-site check instead of over the
          phone.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="repair-or-replace">Repair or replace a commercial rooftop unit?</H2>
        <P>
          A failed fan motor, a contactor or a control board is a repair. A compressor that has failed on an
          older unit, repeated repairs on the same cabinet, or equipment that no longer matches the rest of
          the building's system can point the other way. The decision usually comes down to a short list:
        </P>
        <ul className="mt-5 space-y-3">
          {replaceSignals.map((line) => (
            <li key={line} className="flex items-start gap-3">
              <i className="ri-checkbox-blank-circle-fill mt-2.5 text-[5px] text-primary-500"></i>
              <span className="max-w-[700px] text-[15px] leading-[1.75] text-foreground-700">{line}</span>
            </li>
          ))}
        </ul>
        <P>
          No single answer fits every building. The honest version is that the unit needs to be tested
          before anyone decides, including the person holding the quote. A rooftop cabinet that looks tired
          can be a straightforward repair, and one that looks fine can be a failed compressor that changes
          the whole conversation.
        </P>
        <P>
          B.O. Mechanical handles both repair and full changeouts, and agrees the scope before anything is
          opened. More on what that involves:{" "}
          <Link
            to="/blog/hvac-system-changeout-new-jersey"
            className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600"
          >
            what an HVAC system changeout in New Jersey actually involves
          </Link>
          .
        </P>
      </section>

      <section className="mt-12">
        <H2 id="maintenance">Why maintenance matters more on commercial equipment</H2>
        <P>
          A residential no-heat call is uncomfortable. A commercial one can close a storefront, interrupt
          work or leave tenants without heat in a New Jersey winter, and it usually happens at the worst
          possible moment because that is when the system is working hardest.
        </P>
        <P>
          Scheduled maintenance exists to catch small faults before they turn into a mid-summer breakdown.
          Filters, coils, electrical connections and controls get checked, airflow is verified, and weak
          points are found while they are still inexpensive to fix. The goal is fewer emergency calls, not
          more service visits.
        </P>
        <P>
          The other side of it is that maintenance is when somebody actually stands on the roof and looks. A
          unit that has been quietly running a little hot, or with a condenser coil packed with pollen and
          cottonwood, does not announce itself to the people inside the building. It announces itself in
          August.
        </P>
        <P>
          If the heat is already out, keep staff off the roof and call. The safe, no-tools checks in our
          no-heat guide cover the thermostat and breaker inside the building, not the rooftop cabinet:{" "}
          <Link
            to="/blog/no-heat-new-jersey-what-to-check"
            className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600"
          >
            what to check before you call when there is no heat
          </Link>
          .
        </P>
      </section>

      <section className="mt-12">
        <H2 id="vrf-ductless">VRF systems and ductless units on commercial buildings</H2>
        <P>
          VRF systems suit buildings where several rooms or zones need individual control. Ductless
          high-wall units handle spaces without ductwork, including additions and rooms a ducted system does
          not reach well. Both are common on commercial work for the same reason: they solve the problem of
          conditioning a space that a single central system handles badly.
        </P>
        <P>
          Both also depend heavily on installation quality, more than the badge on the indoor head would
          suggest. Condensers mounted level and clear of the wall. Line sets protected and sealed, with the
          penetrations through the building closed properly. Condensate routed away from the building instead
          of dumped at the wall base. And the system evacuated before it is charged, because moisture and air
          left in the lines shorten the life of the equipment and cause the callbacks nobody wants on a
          commercial site.
        </P>
        <P>
          Our ductless installation post covers what a proper install includes, and the same standards apply
          on a commercial job:{" "}
          <Link
            to="/blog/ductless-mini-split-installation-new-jersey"
            className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600"
          >
            ductless mini-split installation in New Jersey
          </Link>
          .
        </P>
      </section>

      <section className="mt-12">
        <H2 id="what-to-have-ready">What to have ready when you call</H2>
        <P>
          Call or text Billy with these. None of them need any technical knowledge, and together they let the
          call start at the equipment instead of at the beginning.
        </P>
        <div className="mt-7 space-y-px bg-foreground-950/10">
          {callChecklist.map((line, i) => (
            <div key={line} className="flex items-start gap-5 bg-background-50 p-5">
              <span className="font-display w-6 shrink-0 pt-0.5 text-[13px] text-primary-600">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="max-w-[660px] text-[14.5px] leading-relaxed text-foreground-700">
                {line}
              </span>
            </div>
          ))}
        </div>
        <P>
          Billy answers the phone himself, so the description you give is the one the person doing the work
          is working from. There is no call centre taking notes and no handoff to a subcontractor later.
        </P>
        <P>
          He has been in commercial and residential HVAC for 24 years, starting at 16 and spending eight of
          those years as a project manager before opening B.O. Mechanical. That background is why the
          conversation can move from a house on a cold morning to a rooftop packaged unit on a commercial
          building without the job changing hands.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="service-area">Where B.O. Mechanical works</H2>
        <P>
          North, Central and South Jersey, commercial and residential, from the northern counties down to
          the shore.
        </P>
        <div className="mt-7 space-y-px bg-foreground-950/10">
          {area.map((item) => (
            <div
              key={item.region}
              className="flex flex-col gap-1 bg-background-50 p-5 sm:flex-row sm:items-center sm:gap-6"
            >
              <span className="font-display w-[150px] shrink-0 text-[18px] leading-none text-foreground-950">
                {item.region}
              </span>
              <span className="text-[13.5px] leading-relaxed text-foreground-700">{item.counties}</span>
            </div>
          ))}
        </div>
        <P>
          If the building is in New Jersey, it is worth a call. Give the town and the property type and you
          will get a straight answer on whether it is covered, rather than a maybe.
        </P>
      </section>

      <section className="mt-12 border-t border-foreground-950/10 pt-8">
        <p className="max-w-[740px] text-[15.5px] leading-[1.8] text-foreground-800">
          If a rooftop unit is down or due for service, call or text{" "}
          <a
            href={business.phoneHref}
            className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2"
          >
            {business.phoneDisplay}
          </a>
          . Billy will get back to you about the job. Or send the details through the{" "}
          <Link
            to="/#estimate"
            className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600"
          >
            Request Estimate form
          </Link>{" "}
          on the home page. The rest of the commercial and residential work is on the{" "}
          <Link
            to="/"
            className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600"
          >
            home page
          </Link>
          , and more writing like this is on the{" "}
          <Link
            to="/blog"
            className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600"
          >
            blog
          </Link>
          .
        </p>
      </section>
    </article>
  );
}