import { Link } from "react-router-dom";
import { business } from "@/data/business";
import { H2, Lead, P } from "@/pages/blog/post/components/Prose";

const checks = [
  {
    title: "Refrigerant pressures",
    body: "The system is run and the pressures are read against the conditions the unit is working in. That is how a charge that has drifted, or a restriction on the line, shows itself before it becomes a compressor problem. Nothing gets added on a guess: the reading has to support the decision.",
  },
  {
    title: "Electrical connections",
    body: "Contactors, terminals, capacitor connections and the disconnect get looked at and tightened where they have worked loose. Loose connections run hot, and a hot connection is one of the more common ways a cooling season turns into an unplanned service call in July.",
  },
  {
    title: "Airflow",
    body: "A system can have a healthy charge and still not cool properly if the air cannot get through it. Filter condition, the blower, the indoor coil and the return get checked, because restricted airflow is what makes equipment run longer and work harder than it needs to.",
  },
  {
    title: "Controls and operation",
    body: "Thermostat behaviour, safeties and the sequence the unit goes through when it starts up. Controls are also where a fault shows up first, sometimes long before the space gets uncomfortable enough for anyone to call.",
  },
];

const notARepair = [
  "A tune-up is a scheduled visit on a system that is running. It is planned work, and it is booked ahead of the season rather than in the middle of a problem.",
  "A repair call is the opposite: something has already stopped working — no cooling, short cycling, a breaker that trips, an error code on the display. That is diagnostics, and it starts with locating the fault.",
  "On site the difference is where the time goes. A tune-up checks, cleans and tests. A diagnostic call opens the unit and works a specific problem back to its cause, which is why the two are scheduled differently.",
];

const area = [
  { region: "North Jersey", counties: "Bergen, Passaic, Essex, Hudson and the surrounding counties" },
  { region: "Central Jersey", counties: "Middlesex, Mercer, Monmouth, Union and the surrounding counties" },
  { region: "South Jersey", counties: "Camden, Burlington, Gloucester, Atlantic and the surrounding counties" },
];

export default function TuneUpPostBody() {
  return (
    <article>
      <div className="space-y-5">
        <Lead>
          An AC tune-up in New Jersey at B.O. Mechanical is a scheduled visit on a system that is still
          running. The unit is put into operation and checked while it works — refrigerant pressures,
          electrical connections, airflow and controls — then cleaned and tested, so small faults show up in
          spring instead of in the middle of August. The same check applies to heating before winter. Billy
          does it himself: he has been in commercial and residential HVAC for 24 years, and there are no
          subcontractors on the job.
        </Lead>
      </div>

      <section className="mt-12">
        <H2 id="what-gets-checked">What gets checked during an AC tune-up</H2>
        <P>
          A maintenance visit is not a quick look at the cabinet. It is the same four areas a diagnostic call
          works from — pressures, electrical, airflow and controls — read on equipment that is behaving
          normally, so anything drifting gets caught early.
        </P>
        <div className="mt-7 space-y-px bg-foreground-950/10">
          {checks.map((item) => (
            <div key={item.title} className="bg-background-50 p-5">
              <p className="font-display text-[18px] leading-tight text-foreground-950">{item.title}</p>
              <p className="mt-2 max-w-[680px] text-[14px] leading-[1.75] text-foreground-700">
                {item.body}
              </p>
            </div>
          ))}
        </div>
        <P>
          Cleaning is part of the same visit, and it is the part that quietly decides how hard the system
          works for the rest of the summer. A condenser coil packed with pollen and cottonwood cannot reject
          heat properly, and the equipment compensates by running longer. On a commercial rooftop unit that
          coil is also where a season's worth of everything the roof collects ends up.
        </P>
        <P>
          The system is run and checked after the work, and the site is left the way it was found. If
          something turns up during the visit that is not a tune-up item, you hear about it before anything
          is opened or changed.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="not-a-repair">What an AC tune-up is not</H2>
        <P>
          This is the honest part, and it is where a lot of seasonal offers get vague. A tune-up is not a
          repair call, and it will not fix a system that has already failed.
        </P>
        <div className="mt-6 space-y-3">
          {notARepair.map((line) => (
            <p
              key={line}
              className="max-w-[740px] border-l-2 border-primary-300 pl-4 text-[14.5px] leading-[1.8] text-foreground-700"
            >
              {line}
            </p>
          ))}
        </div>
        <P>
          The practical mistake is booking a maintenance visit for a unit that is not cooling and expecting it
          to come back working. If the system is already short cycling, blowing warm air or tripping a
          breaker, say that when you call so the visit is scheduled for what it actually is. That is also the
          reason a tune-up is worth doing on a system that is running fine, and not a substitute for one that
          is not.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="when-to-schedule">When to schedule one in New Jersey</H2>
        <P>
          The sensible timing is before the season, not during it. Cooling equipment gets booked for a check
          in spring, ahead of the first stretch of humid weather, when the system has been sitting idle for
          months and small issues have had time to develop. The same logic works in reverse for heating:
          look at it in early autumn, before the first cold snap, rather than on the night the house goes
          cold.
        </P>
        <P>
          There is nothing magic about a specific week. The point is that planned work happens on a normal
          day, on a system that is still running, which is a far easier position to be in than waiting for a
          breakdown. A building with several units is worth planning as a set, so they are not all due at
          once in the middle of a heat wave.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="cost-and-scope">What it costs and how the scope is agreed</H2>
        <P>
          No price is listed here, and none is quoted blind. The scope and what the job involves are agreed
          before anything gets opened up, which means the visit is booked against what is actually there — one
          residential split, a heat pump, or four rooftop units on a commercial building are not the same
          job.
        </P>
        <P>
          To get a straight answer, call or text with three things: the town, the property type, and what the
          system is doing. If it is running normally, say that. If it is making a noise, short cycling or not
          keeping up, say that instead. That is enough to work out what the visit needs to cover, and you will
          hear what it involves before any work starts.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="repair-or-replace">When a tune-up turns into a repair or replacement</H2>
        <P>
          Sometimes the check finds something. That is the point of doing it early. The judgment is the same
          one that comes up on any call: a failed contactor, a weak capacitor or a control fault is a repair.
          Repeated repairs on the same cabinet, a failed compressor, or equipment that no longer suits the
          building can point at a changeout instead.
        </P>
        <P>
          Neither answer gets assumed over the phone. The system is tested, the fault is located, and the
          scope is settled before anything is opened. More on how that call gets made and what a replacement
          actually involves:{" "}
          <Link
            to="/blog/hvac-system-changeout-new-jersey"
            className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600"
          >
            what an HVAC system changeout in New Jersey actually involves
          </Link>
          .
        </P>
        <P>
          For a system that has already stopped, the safe no-tools checks are worth running first, and then
          it is a service call rather than a tune-up:{" "}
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
        <H2 id="who-shows-up">Who will actually be at your property</H2>
        <P>
          Billy. B.O. Mechanical is one mechanic, working directly with no subcontractors, so the person who
          answers the phone is the person who shows up, checks the system and finishes the visit.
        </P>
        <P>
          He started in the trade at 16 and has 24 years in commercial and residential HVAC, including eight
          years as a project manager running crews and jobs before going out on his own. That range is why
          the same visit can cover a house's split system, a heat pump, a ductless head, or packaged rooftop
          units and VRF equipment on a commercial building, without the job being handed to someone else
          halfway through.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="service-area">Where B.O. Mechanical works</H2>
        <P>
          North, Central and South Jersey, residential and commercial, all on the same visit schedule.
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
          If the property is in New Jersey, it is worth a call. Give the town and the property type and you
          will get a straight answer on whether it is covered.
        </P>
      </section>

      <section className="mt-12 border-t border-foreground-950/10 pt-8">
        <p className="max-w-[740px] text-[15.5px] leading-[1.8] text-foreground-800">
          To book an AC tune-up before the cooling season, call or text{" "}
          <a
            href={business.phoneHref}
            className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2"
          >
            {business.phoneDisplay}
          </a>{" "}
          with the town, the property type and what the system is doing. Or send the details through the{" "}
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
          , and the rest of the writing is on the{" "}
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