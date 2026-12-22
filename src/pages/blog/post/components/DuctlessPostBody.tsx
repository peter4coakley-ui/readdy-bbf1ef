import { Link } from "react-router-dom";
import { business } from "@/data/business";
import { H2, H3, Lead, P } from "@/pages/blog/post/components/Prose";

const questions = [
  {
    q: "Is the outdoor condenser going on a wall bracket or a ground pad, and who decides which?",
    note: "Both are workable. The building, the wall and where the unit can drain should make the decision, not whichever option is quicker on the day.",
  },
  {
    q: "How will the line sets be protected, and how will the holes through the wall be sealed?",
    note: "You want a specific route and a specific seal, not \"it will be fine\".",
  },
  {
    q: "Where does the condensate drain terminate, and is a pump needed?",
    note: "The answer should be a location, not the word \"outside\".",
  },
  {
    q: "Will the system be evacuated before it is charged, and for how long?",
    note: "Held under vacuum, then charged. Not a quick pull-down and go.",
  },
  {
    q: "Who actually does the work: the person who quoted it, or a subcontractor?",
    note: "You are entitled to know whose hands are on the line sets.",
  },
  {
    q: "What is being removed, and who takes the old equipment and materials away?",
    note: "Old condensers, packaging and scrap should leave with the crew.",
  },
];

const processSteps = [
  {
    n: "1",
    title: "Call or text Billy",
    body: "Tell him what the system is doing, the property type and where it is. Commercial or residential.",
  },
  {
    n: "2",
    title: "The equipment gets checked on site",
    body: "Pressures, electrical, airflow and controls. No guessing from the driveway.",
  },
  {
    n: "3",
    title: "The scope is agreed first",
    body: "What is wrong, what the fix or install involves, and what it costs before anything gets opened up.",
  },
  {
    n: "4",
    title: "Done and tested",
    body: "The work is done and the system is run and checked, and the old parts and materials are cleared out.",
  },
];

const faqs = [
  {
    q: "Do ductless mini-splits work through a New Jersey winter?",
    a: "They can heat as well as cool, but cold-weather performance depends on the equipment selected and on the building itself. A unit that suits a well-insulated room will not behave the same way in a drafty addition over a garage, so the selection should be matched to the space by someone qualified rather than pulled from a specification sheet.",
  },
  {
    q: "Can one outdoor unit serve more than one room?",
    a: "Yes. Multi-zone systems pair a single outdoor unit with several indoor heads. The number of heads and the capacity of the outdoor unit have to be planned together, because adding zones changes both. It is a system decision, not a case of buying heads one at a time.",
  },
  {
    q: "Does a mini-split need its own electrical circuit?",
    a: "Typically a dedicated circuit is part of the installation, and the exact electrical requirements depend on the equipment and the building. Those details should be confirmed on site before install day rather than discovered once the unit is already on the wall.",
  },
];

export default function DuctlessPostBody() {
  return (
    <article>
      <div className="space-y-5">
        <Lead>
          A ductless mini-split lasts or fails mostly on how it is installed, not on the badge on the
          indoor head. What decides it is how the outdoor condenser is mounted, how the line sets are run
          and protected, where the condensate goes, and whether the system is evacuated before it is
          charged. B.O. Mechanical installs ductless systems this way for homes and commercial spaces
          across North, Central and South Jersey.
        </Lead>
        <P>
          The equipment matters, of course. But two installs of identical equipment can behave completely
          differently five years later, and the difference sits in the four items below.
        </P>
      </div>

      <section className="mt-12">
        <H2 id="install-parts">The parts of a ductless install that decide whether it lasts</H2>
        <P>
          On a ductless job, a handful of details carry most of the outcome. None of them are visible from
          the couch once the work is finished, which is exactly why they get skipped.
        </P>

        <H3>The condenser is mounted level and clear of the wall</H3>
        <P>
          An outdoor condenser has to sit level, and it has to be mounted clear of the wall. Air needs to
          move through the coil and away from the fan without bouncing straight back off the siding, and
          the outdoor section has to be able to drain. We mount the condenser on a bracket or a pad so the
          mounting carries the unit properly, with the unit off the wall rather than tight against it.
        </P>
        <P>
          On a wall bracket, the bracket takes the weight and the vibration. The refrigerant lines should
          not be doing that job. When a condenser hangs off its line set instead of its bracket, the flare
          connections carry stress they were never meant to carry, the unit drifts out of level, and the
          lines rub against whatever is behind them. A condenser that is out of level is also a condenser
          that stops draining the way it was designed to.
        </P>

        <H3>Line sets are protected and sealed</H3>
        <P>
          Lines are run protected, and every penetration through the wall is sealed. Exposed copper is
          where vibration and rubbing start: the lines move slightly every time the compressor starts and
          stops, and over a few seasons that movement wears through insulation or against a wall edge.
          Sealing the hole is the other half of the job. An open penetration lets air, water and insects
          straight into the wall cavity, and it is a common source of water showing up where nobody
          expected it.
        </P>
        <P>
          The length of the run and its route should be planned before the indoor head goes on the wall.
          Once the head is up and the bracket is drilled, the options narrow quickly. Planned in advance,
          the lines take a clean path, any extra length is handled properly instead of coiled out of sight,
          and the penetration can be sealed from both sides.
        </P>

        <H3>Condensate is routed away from the foundation</H3>
        <P>
          A ductless head produces real water. Through a humid New Jersey summer, a unit running in a
          bedroom or an office pulls a steady trickle out of the air, and all of it has to go somewhere
          sensible.
        </P>
        <P>
          Condensate is routed away from the foundation, not dumped at the base of the wall. A drain that
          ends at the foundation puts the water back exactly where you least want it: at the base of the
          wall, against the siding, or in the same spot every day until it turns up inside. Where the
          drain terminates and how it gets there is decided at install time. On some installations gravity
          alone will not carry it where it needs to go, and a condensate pump is the right answer. That is
          a decision for the day the lines are run, not something to discover later.
        </P>

        <H3>The system is evacuated before it is charged</H3>
        <P>
          Before a ductless system is charged, it is evacuated: the line set and indoor coil are pulled
          down to a vacuum and held there, so moisture and air are removed from the circuit instead of
          being sealed in with the refrigerant. We evacuate before charging, every time.
        </P>
        <P>
          That step is the difference between a system that runs and a system that lasts. Moisture and air
          left in the lines are what shorten the life of the equipment and cause the callbacks. It is also
          the one part of the job a homeowner cannot see afterward: the line set and the indoor head look
          identical whether the system was pulled down properly or rushed. Which is precisely why it is
          worth asking about before the work starts.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="questions">What to ask before you sign a ductless install quote</H2>
        <P>
          Any installer can describe a ductless install convincingly. These are the questions that
          separate an install plan from a sales conversation.
        </P>

        <ol className="mt-7 space-y-px bg-foreground-950/10">
          {questions.map((item, i) => (
            <li key={item.q} className="flex items-start gap-5 bg-background-50 p-5">
              <span className="font-display w-6 shrink-0 pt-0.5 text-[13px] text-primary-600">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="text-[15px] font-semibold leading-snug text-foreground-950">{item.q}</p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-foreground-600">{item.note}</p>
              </div>
            </li>
          ))}
        </ol>

        <P>
          B.O. Mechanical is one mechanic. Billy answers the phone, looks at the job, quotes it, installs
          it and finishes it. There are no subcontractors in between, so the person who told you what the
          job involves is the person doing the work. And the scope is agreed before anything gets opened
          up, so what the work involves and what it costs are settled before the first bracket goes on the
          wall.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="where-it-fits">Where ductless makes sense in New Jersey homes and buildings</H2>
        <P>
          Most of the ductless work we do comes from the same handful of situations.
        </P>
        <ul className="mt-5 space-y-3">
          {[
            "Rooms and additions that never had ductwork: a converted attic, a room over a garage, an addition on the back of a house where extending the existing system is not practical.",
            "Spaces a central system does not reach well: the far end of a house, or a room that always sits a few degrees off the rest of the building.",
            "Commercial spaces that need conditioning without a full ducted system: an office build-out, a shop floor, a back room where running ductwork would mean opening up ceilings.",
          ].map((line) => (
            <li key={line} className="flex items-start gap-3">
              <i className="ri-checkbox-blank-circle-fill mt-2.5 text-[5px] text-primary-500"></i>
              <span className="max-w-[700px] text-[15px] leading-[1.75] text-foreground-700">{line}</span>
            </li>
          ))}
        </ul>
        <P>
          High-wall indoor units are the usual choice in all three cases. They sit up out of the way, they
          take no floor space, and each one is controlled on its own.
        </P>
        <P>
          Ductless is not a separate business for us. It runs alongside the rest of the work: commercial
          rooftop packaged units, VRF and split systems, residential splits, air handlers and heat pumps,
          plus repair, changeouts and preventive maintenance. That matters on buildings with a mix of
          systems, where the same person who installs a mini-split also works on the rooftop unit serving
          the rest of the floor. The full list is on the{" "}
          <Link to="/#services" className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600">
            services section of the home page
          </Link>
          .
        </P>
      </section>

      <section className="mt-12">
        <H2 id="when-not">When a mini-split is not the right answer</H2>
        <P>
          Mini-splits are not the answer to every comfort problem, and it is worth saying so plainly.
        </P>
        <P>
          If the building already has ductwork in reasonable shape, a ducted system is often the better
          fit. Adding heads room by room to a house that already has a working duct system can end up
          costing more and looking worse than putting that money into what is already there, and a full
          system conditions the whole space instead of the rooms you happened to buy heads for.
        </P>
        <P>
          A single outdoor unit feeding several indoor heads is a system, not a purchase. The number of
          heads and the capacity of the outdoor unit have to be planned together. Buying one head now, one
          next year and one after that tends to end with an outdoor unit that was never sized for what it
          is now doing.
        </P>
        <P>
          Heating is the other honest trade-off. A ductless system can heat as well as cool, but how well
          it does that in February depends on the equipment selected and on the building: the envelope, the
          room, the exposure, how cold it actually gets where the unit is mounted. That is a conversation
          with a qualified HVAC professional who has looked at the space, not a decision made from a spec
          sheet. If you are not sure which way to go, the useful next step is a site visit that looks at
          the actual building.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="process">How a ductless job runs with B.O. Mechanical</H2>
        <P>Every ductless job runs the same four steps, whether it is one head or several.</P>
        <ol className="mt-7 grid grid-cols-1 gap-px bg-foreground-950/10 sm:grid-cols-2">
          {processSteps.map((step) => (
            <li key={step.n} className="bg-background-50 p-5 md:p-6">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-[30px] leading-none text-background-300">
                  0{step.n}
                </span>
                <span className="h-px flex-1 bg-foreground-950/10"></span>
              </div>
              <h3 className="font-display mt-4 text-[19px] leading-tight text-foreground-950">
                {step.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-foreground-700">{step.body}</p>
            </li>
          ))}
        </ol>
        <P>
          Coverage runs across North Jersey (Bergen, Passaic, Essex, Hudson and the surrounding counties),
          Central Jersey (Middlesex, Mercer, Monmouth, Union and the surrounding counties), and South
          Jersey (Camden, Burlington, Gloucester, Atlantic and the surrounding counties). If the job is in
          New Jersey, it is worth a call: give the town and the property type and you will get a straight
          answer on whether it is covered.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="faq">FAQ</H2>
        <div className="mt-6 space-y-px bg-foreground-950/10">
          {faqs.map((item) => (
            <div key={item.q} className="bg-background-50 p-5 md:p-6">
              <h3 className="font-display text-[19px] leading-tight text-foreground-950 md:text-[21px]">
                {item.q}
              </h3>
              <p className="mt-2 max-w-[720px] text-[14.5px] leading-[1.75] text-foreground-700">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 border-t border-foreground-950/10 pt-8">
        <p className="max-w-[740px] text-[15.5px] leading-[1.8] text-foreground-800">
          If a room, an addition or a commercial space in New Jersey needs heating and cooling without
          ductwork, call or text{" "}
          <a href={business.phoneHref} className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2">
            {business.phoneDisplay}
          </a>{" "}
          and tell Billy the town, the property type and what you are trying to condition. For everything
          else we handle, start on the{" "}
          <Link to="/" className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600">
            home page
          </Link>{" "}
          or go straight to{" "}
          <Link to="/#services" className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600">
            services
          </Link>
          .
        </p>
      </section>
    </article>
  );
}