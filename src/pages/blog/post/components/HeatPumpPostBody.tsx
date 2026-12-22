import { Link } from "react-router-dom";
import { business } from "@/data/business";
import { H2, H3, Lead, P } from "@/pages/blog/post/components/Prose";

const linkClass =
  "font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600";

const fits = [
  {
    title: "A house with gas and ductwork already in place",
    body: "This is the common New Jersey house, and it is where a furnace is usually the simpler answer. The ductwork exists, the gas line exists, and the heating side can be replaced without touching how the house is laid out. The cooling side is a separate piece of equipment, which means two systems with their own service needs — but also two systems that can be dealt with one at a time instead of both at once.",
  },
  {
    title: "A house with no ductwork",
    body: "A furnace needs ducts to move heat, and adding ducts to a finished house is a construction job, not a service call. That is where the calculation changes. A ductless mini-split heats and cools a room through a high-wall head and a line set, with no ductwork at all, so it can condition a room or an addition that a ducted system never reached. What a proper install involves matters more here than on almost any other job, because there is no ductwork to absorb a mistake.",
  },
  {
    title: "An older, leakier house",
    body: "An older house is not automatically a heat pump house or a furnace house. What matters is how much heat the building actually loses and how well the envelope holds it. Loose windows, an unsealed attic hatch and a cold basement change the sizing and change what the equipment has to do on the coldest week of the year. Insulation and air sealing are not glamorous, but they can shift the answer more than the badge on the cabinet does.",
  },
  {
    title: "A house replacing heating and cooling together",
    body: "If the furnace is near the end and the air conditioning is the same age, one system that does both jobs is worth looking at closely. That is the case where a heat pump starts to make practical sense on its own terms rather than as a novelty: one outdoor unit, one indoor unit, one thing to service, and cooling included.",
  },
];

const checkList = [
  {
    title: "The house, room by room — not a rule of thumb",
    body: "Sizing decided by square footage or by what the last unit was is how houses end up with equipment that is too large or too small. The rooms, the windows, the insulation, the exposure and how the space is actually used all go into it. A room over a garage and a room with south-facing glass are not the same load even if they are the same size.",
  },
  {
    title: "The ductwork, if there is any",
    body: "Duct condition, leakage and whether the air actually reaches the far rooms. A heat pump moving warm air through a leaky duct system in an unconditioned attic is working against itself, and no equipment choice fixes that.",
  },
  {
    title: "Insulation and air sealing",
    body: "Heat that leaves the building has to be replaced by the equipment, whichever type it is. Sealing the obvious leaks and sorting out the insulation changes the load, and doing it before the equipment is chosen is cheaper than discovering it afterwards.",
  },
  {
    title: "Electrical capacity for a heat pump",
    body: "A heat pump brings its own electrical requirements, and the panel and the circuit have to be able to carry them. That is a real cost factor and it gets checked before the equipment is picked, not after the unit is on the pad.",
  },
  {
    title: "Where the outdoor unit can actually sit",
    body: "Clearance, airflow, snow, drainage and how the line set gets from outside to inside. A condenser boxed in against a wall or sitting where snow and ice collect is a problem that shows up in the first cold snap.",
  },
];

const area = [
  { region: "North Jersey", counties: "Bergen, Passaic, Essex, Hudson and the surrounding counties" },
  { region: "Central Jersey", counties: "Middlesex, Mercer, Monmouth, Union and the surrounding counties" },
  { region: "South Jersey", counties: "Camden, Burlington, Gloucester, Atlantic and the surrounding counties" },
];

const faqs = [
  {
    q: "Can a heat pump replace both my furnace and my air conditioner?",
    a: "One heat pump can heat and cool, so in the right house it replaces both pieces of equipment rather than sitting alongside them. Whether it is the right house depends on the load, the ducts if there are any, the electrical capacity and where the outdoor unit can go. That is a site decision, not a catalogue one.",
  },
  {
    q: "My house has no ducts at all. Is a heat pump still an option?",
    a: "Yes — as a ductless system. High-wall indoor units in the rooms that need conditioning, connected by line sets to an outdoor unit, with no ductwork added to the house. A single outdoor unit can serve more than one indoor head, but the number of heads and the outdoor unit have to be planned together as one system rather than bought a room at a time.",
  },
  {
    q: "Will a heat pump keep up through a New Jersey winter?",
    a: "That depends on the equipment selected and on the building it is serving, which is why it gets worked out against the actual house rather than answered in general. Many systems are installed with a supplemental heat source for the coldest stretches, and how that backup is set up and controlled matters as much as the unit itself. Ask about it specifically when you get a quote.",
  },
  {
    q: "What should I have ready when I call?",
    a: "The town, whether it is a house or a commercial building, what the current system is doing, and whether the house has gas and ductwork. Photos of the existing equipment and the outdoor unit's location help too. That is enough to know what kind of visit is needed before anyone is on site.",
  },
];

export default function HeatPumpPostBody() {
  return (
    <article>
      <div className="space-y-5">
        <Lead>
          In New Jersey, a gas furnace is usually the simpler route for a house that already has ductwork and
          gas service — it makes heat directly from fuel, and it is the lower upfront cost of the two. A heat
          pump heats and cools with one system, which suits a house with no ducts (through ductless heads) or
          anyone replacing heating and cooling at the same time. What actually decides it is the ducts, the
          gas service, the insulation and how the rooms get used — not the label on the cabinet. B.O.
          Mechanical works on both, and Billy checks the house before recommending either.
        </Lead>
      </div>

      <section className="mt-12">
        <H2 id="what-differs">What actually differs between the two</H2>
        <P>
          A furnace makes heat. It burns fuel — gas, in most New Jersey houses — and delivers warm air through
          ductwork. It only does heating, so cooling is a separate system with its own outdoor unit.
        </P>
        <P>
          A heat pump moves heat rather than making it. In winter it takes heat from the outside air and puts
          it into the house; reverse the refrigerant flow and the same equipment takes heat out of the house
          in summer. That is why one system covers both seasons, and why the outdoor unit runs year-round
          instead of sitting idle from October to May.
        </P>
        <P>
          On a practical level that is the whole difference: one piece of equipment doing two jobs, against
          two pieces of equipment each doing one job well. Everything else — cost, complexity, how a cold snap
          is handled — follows from that.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="where-each-fits">Where each one fits in a New Jersey house</H2>
        <P>
          This is the part that gets skipped in most comparisons, and it is the part that actually decides the
          job. The equipment follows the house, not the other way round.
        </P>
        <div className="mt-8 space-y-8">
          {fits.map((item) => (
            <div key={item.title}>
              <H3>{item.title}</H3>
              <P>{item.body}</P>
            </div>
          ))}
        </div>
        <P>
          Where a room has no ducts, or the house is being extended, the ductless side of the business is
          where those details get worked out —{" "}
          <Link to="/blog/ductless-mini-split-installation-new-jersey" className={linkClass}>
            what a proper mini-split installation in New Jersey includes
          </Link>{" "}
          covers the mounting, line sets, condensate routing and evacuation that decide whether a ductless
          system lasts.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="backup-heat">What "backup" means on a cold night</H2>
        <P>
          A heat pump's capacity drops as the outside air gets colder, because there is less heat in the air
          to move. Many installations deal with that by pairing the heat pump with a supplemental heat
          source — electric resistance strips in the air handler, or an existing furnace kept in place as the
          second stage — so the system has something to call on during the coldest stretches of a New Jersey
          winter.
        </P>
        <P>
          That backup is not a failure of the heat pump; it is part of how the system is designed. What
          matters is that the equipment and the controls are matched to the house so the backup comes on when
          it is genuinely needed, rather than every time the outdoor temperature dips a little. A system set
          up carelessly will run the expensive stage far more than it should, and the first sign of it is a
          bill rather than a breakdown.
        </P>
        <P>
          Ask directly how backup heat is handled on any quote, and how the changeover is controlled. If the
          answer is vague, the controls have not been thought through.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="what-to-check">What to check before you decide</H2>
        <P>
          None of this is settled by comparing two pieces of equipment on paper. It is settled by looking at
          the house. These are the things that change the answer.
        </P>
        <div className="mt-7 space-y-px bg-foreground-950/10">
          {checkList.map((item) => (
            <div key={item.title} className="bg-background-50 p-5">
              <p className="font-display text-[18px] leading-tight text-foreground-950">{item.title}</p>
              <p className="mt-2 max-w-[680px] text-[14px] leading-[1.75] text-foreground-700">
                {item.body}
              </p>
            </div>
          ))}
        </div>
        <P>
          There is also a common mistake worth naming: choosing the equipment first and asking the house to
          accommodate it. A heat pump sized off a rule of thumb, or a furnace picked to match whatever was
          there before, is how a house ends up with short cycling, uneven rooms and a system that never quite
          keeps up. The load comes first, then the equipment.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="on-site">What the decision looks like on an actual visit</H2>
        <P>
          Billy comes out, and the house gets looked at properly before anything is quoted. The existing
          equipment is checked on site — pressures, electrical, airflow and controls — rather than judged
          from the driveway, and the ductwork, the insulation and the outdoor unit's location are looked at
          while he is there. On a commercial building it is the same approach with different equipment, which
          is covered in{" "}
          <Link to="/blog/commercial-rooftop-hvac-new-jersey" className={linkClass}>
            what building owners should know about commercial rooftop HVAC in New Jersey
          </Link>{" "}
          if that is the property in question.
        </P>
        <P>
          The scope is agreed before anything is opened up: what is wrong or what is being replaced, what the
          work involves, and what it costs. Then the work is done, the system is run and tested, and the old
          parts and materials are cleared out with the site left clean. No subcontractors — the person who
          answers the phone is the one who diagnoses it and finishes the job.
        </P>
        <P>
          If the existing system has already stopped rather than reached the end of its life, that is a
          different conversation, and it starts with a service call. The safe checks to run first are in{" "}
          <Link to="/blog/no-heat-new-jersey-what-to-check" className={linkClass}>
            what to check before you call when there is no heat
          </Link>
          . And if the question turns out to be repair versus replacement rather than one type against the
          other,{" "}
          <Link to="/blog/hvac-system-changeout-new-jersey" className={linkClass}>
            what an HVAC system changeout in New Jersey actually involves
          </Link>{" "}
          walks through how that call gets made.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="service-area">Where B.O. Mechanical works</H2>
        <P>North, Central and South Jersey, residential and commercial.</P>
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
          If the job is in New Jersey, it is worth a call. Give the town and the property type and you will
          get a straight answer on whether it is covered.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="faq">Questions that come up</H2>
        <div className="mt-7 space-y-px bg-foreground-950/10">
          {faqs.map((item) => (
            <div key={item.q} className="bg-background-50 p-5">
              <p className="font-display text-[17px] leading-snug text-foreground-950">{item.q}</p>
              <p className="mt-2 max-w-[680px] text-[14px] leading-[1.75] text-foreground-700">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 border-t border-foreground-950/10 pt-8">
        <p className="max-w-[740px] text-[15.5px] leading-[1.8] text-foreground-800">
          If you are weighing up a heat pump against a furnace for a house in New Jersey, call or text{" "}
          <a
            href={business.phoneHref}
            className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2"
          >
            {business.phoneDisplay}
          </a>{" "}
          with the town, the property type and whether the house has gas and ductwork. Or send the details
          through the{" "}
          <Link to="/#estimate" className={linkClass}>
            Request Estimate form
          </Link>
          . If you want to know what keeping either system healthy looks like,{" "}
          <Link to="/hvac-maintenance-new-jersey" className={linkClass}>
            HVAC maintenance and tune-ups in New Jersey
          </Link>{" "}
          covers that, and the rest of the work is on the{" "}
          <Link to="/" className={linkClass}>
            home page
          </Link>
          .
        </p>
      </section>
    </article>
  );
}