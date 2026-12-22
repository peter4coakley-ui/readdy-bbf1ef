import { Link } from "react-router-dom";
import { photos } from "@/data/business";
import { H2, H3, Lead, P } from "@/pages/blog/post/components/Prose";

const linkClass =
  "font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600";

const checks = [
  {
    icon: "ri-drop-line",
    title: "Pressures",
    body:
      "Refrigerant pressures are read while the system is running and compared against what the equipment and the day call for. A charge that has drifted, a restriction in the lines, or a machine that is not running where it should be shows up here rather than at the thermostat.",
  },
  {
    icon: "ri-flashlight-line",
    title: "Electrical",
    body:
      "Connections, disconnects, contactors and the parts that switch the equipment on and off. Loose or heat-marked connections get found and dealt with while they are still a small job, which is the entire point of a scheduled visit.",
  },
  {
    icon: "ri-windy-line",
    title: "Airflow",
    body:
      "The filter, the blower and the path the air actually takes. Restricted airflow makes equipment work harder than it should and can trip a safety limit, so the filter and blower are looked at rather than assumed good.",
  },
  {
    icon: "ri-settings-3-line",
    title: "Controls",
    body:
      "Thermostat settings, safety switches and the board itself. A control fault that is quietly sitting there should not be hidden behind a filter that happened to get changed.",
  },
];

export default function MaintenanceBody() {
  return (
    <article>
      <Lead>
        An HVAC maintenance visit from B.O. Mechanical is a scheduled tune-up on equipment that is already
        running. The system is checked on site while it works &mdash; refrigerant pressures, electrical
        connections, airflow and controls &mdash; then cleaned and tested so small faults are caught before
        they turn into a mid-summer breakdown. It is done by Billy, the owner and mechanic, for homes and
        commercial buildings across North, Central and South Jersey, with no subcontractors and nobody in
        between.
      </Lead>

      <section className="mt-12">
        <H2 id="what-gets-checked">What a maintenance visit checks</H2>
        <P>
          Preventive maintenance means scheduled tune-ups and system checks, not a repair call. The system
          is looked at while it runs, because most of what matters on HVAC equipment cannot be judged from
          a unit sitting idle.
        </P>

        <div className="mt-7 grid grid-cols-1 gap-px bg-foreground-950/10 sm:grid-cols-2">
          {checks.map((item) => (
            <div key={item.title} className="bg-background-50 p-5">
              <div className="flex h-9 w-9 items-center justify-center border border-foreground-950/10 text-primary-600">
                <i className={`${item.icon} text-[16px]`}></i>
              </div>
              <p className="font-display mt-4 text-[19px] leading-tight text-foreground-950">
                {item.title}
              </p>
              <p className="mt-2 text-[13.5px] leading-[1.75] text-foreground-700">{item.body}</p>
            </div>
          ))}
        </div>

        <P>
          Cleaning is part of the same visit: filters, coils and the surfaces that quietly cut capacity over
          a season. Then the system is run and checked, so the visit ends with the equipment tested rather
          than just looked at.
        </P>

        <H3>If the check turns something up</H3>
        <P>
          A tune-up sometimes finds a fault that is not a tune-up problem. When that happens you hear what
          it is, what the fix involves and what it costs before anything gets opened up. Nothing is taken
          apart on an assumption, and nothing gets done without the scope being settled first.
        </P>
        <P>
          Preventive maintenance is not a way of guaranteeing that equipment will never fail. It is a way of
          finding what is wearing out while it is still a small, cheap fault instead of a mid-summer
          breakdown.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="commercial">Commercial building maintenance</H2>
        <P>
          Maintenance carries more weight on a commercial building than on a house. A rooftop packaged unit,
          a VRF system or a commercial split that stops takes a zone with it &mdash; a storefront, an office
          floor, a tenant &mdash; and commercial equipment tends to fail at the worst moment, because that is
          when it is working hardest.
        </P>
        <div className="mt-6 h-[220px] w-full overflow-hidden bg-background-100 md:h-[280px]">
          <img
            src={photos.work02}
            alt="Commercial HVAC equipment on the roof of a New Jersey building"
            title="Commercial HVAC service by B.O. Mechanical"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <P>
          The visit is also the only time somebody actually stands next to the equipment and looks at it.
          Filters, coils, electrical connections and controls get checked, airflow is verified, and weak
          points are found while they are still inexpensive to deal with. On a building, that is the
          difference between a planned repair and an emergency call.
        </P>
        <P>
          More on how rooftop and VRF equipment behaves, and how the repair-or-replace call gets made on a
          commercial job:{" "}
          <Link to="/blog/commercial-rooftop-hvac-new-jersey" className={linkClass}>
            commercial rooftop HVAC in New Jersey
          </Link>
          .
        </P>
      </section>

      <section className="mt-12">
        <H2 id="residential">Residential maintenance</H2>
        <P>
          Houses are the other half of the work: conventional split systems, air handlers and heat pumps,
          checked so the equipment is ready before it is needed rather than after it quits.
        </P>
        <div className="mt-6 h-[220px] w-full overflow-hidden bg-background-100 md:h-[280px]">
          <img
            src={photos.work07}
            alt="Outdoor condenser set on a pad beside a New Jersey home, with a standby generator alongside"
            title="Residential condenser serviced by B.O. Mechanical"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <P>
          There are two useful moments in a New Jersey year. A check before cooling season, so the system is
          not asked to carry a summer on a filter and a coil that have not been looked at. And a check before
          heating season, which is when a no-heat call is worst &mdash; the first cold week, with the house
          already cold.
        </P>
        <P>
          A heat pump does both jobs, so a single visit before each season covers the heating and cooling
          side of the same equipment. If something is already short cycling or not keeping up, that is a
          diagnostic call rather than maintenance, and it is worth reading{" "}
          <Link to="/blog/no-heat-new-jersey-what-to-check" className={linkClass}>
            what to check before you call when there is no heat
          </Link>{" "}
          first.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="repair-or-replace">Maintenance, repair, or replacement?</H2>
        <P>
          A tune-up is enough when nothing is actually wrong: the equipment runs, holds its settings and
          just needs to be checked, cleaned and tested. That is the normal case, and it is why the visit is
          scheduled rather than waited for.
        </P>
        <P>
          A repair is the answer when the check finds a failed component &mdash; a motor, a contactor, a
          control board. Replacement becomes the conversation when the same equipment keeps coming back, or
          when the fault is one that puts the whole unit in question. That call gets made after the
          equipment has been tested on site, not before, because what a unit does under load is the only
          honest evidence.
        </P>
        <P>
          The reasoning behind that decision, and what a full changeout involves, is written up here:{" "}
          <Link to="/blog/hvac-system-changeout-new-jersey" className={linkClass}>
            what an HVAC system changeout actually involves in New Jersey
          </Link>
          .
        </P>
      </section>

      <section className="mt-12">
        <H2 id="ductless">Ductless systems need the install to be right</H2>
        <P>
          A ductless mini-split lives or dies on how it went in. Condenser mounted level and clear of the
          wall, line sets protected and sealed, condensate routed away from the foundation, and the system
          evacuated before it is charged. Get those wrong and no amount of servicing afterwards makes the
          unit behave like a good install.
        </P>
        <div className="mt-6 h-[220px] w-full overflow-hidden bg-background-100 md:h-[280px]">
          <img
            src={photos.miniSplit}
            alt="Ductless mini-split condenser mounted on the exterior wall of a New Jersey home"
            title="Ductless mini-split maintained by B.O. Mechanical"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <P>
          Maintenance is the other half. Filters and coils get cleaned, the condensate route gets checked so
          a drain is not quietly backing up into a wall, and the refrigerant side gets looked at while the
          unit runs. A mounting or line-set problem found on a scheduled visit is a small correction; the
          same problem found a year later is often water damage.
        </P>
        <P>
          What a proper install includes, in detail:{" "}
          <Link to="/blog/ductless-mini-split-installation-new-jersey" className={linkClass}>
            ductless mini-split installation in New Jersey
          </Link>
          .
        </P>
      </section>
    </article>
  );
}