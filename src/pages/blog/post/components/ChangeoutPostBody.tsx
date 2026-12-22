import { Link } from "react-router-dom";
import { business } from "@/data/business";
import { H2, H3, Lead, P } from "@/pages/blog/post/components/Prose";

const repairSignals = [
  "One part has failed on equipment that is otherwise sound. A contactor, a capacitor, a blower motor, a control board, a thermostat: the system heats and cools properly once the failed part is replaced.",
  "The equipment has faults concentrated in one place. A single electrical or control problem that can be isolated and traced is a repair, not a replacement.",
  "The rest of the system is sound. Ductwork, the air handler, the coil and the electrical supply all check out, and only one piece of the chain is the problem.",
];

const replaceSignals = [
  "The fault is not in one place. Faults move from component to component, and each one is being found only after the last was paid for.",
  "The equipment has been opened repeatedly and the next fault is already predictable. At that point the honest conversation is about a changeout, not another part.",
  "The equipment is the wrong size or type for the building. No repair fixes a system that was never matched to the space it serves.",
  "The system needs to come apart anyway to make the repair. When the work to reach the fault approaches the work of a changeout, spending it twice is hard to justify.",
];

const checklist = [
  {
    title: "What the system is doing",
    body: "Not heating, not cooling, running but never keeping up, short cycling, tripping a breaker, water where it should not be, a noise that was not there last month. The symptom tells him where to start looking before he is even on site.",
  },
  {
    title: "The property type",
    body: "Commercial or residential. This is not a formality: it decides what he brings, how he gets access and how the day is planned.",
  },
  {
    title: "The town",
    body: "So you get a straight answer on coverage instead of finding out later.",
  },
];

const ready = [
  "The town the property is in.",
  "Commercial or residential, and what the building is used for if it is commercial.",
  "What the system is doing, in plain words.",
  "Whether the system is still running at all, or whether it is already down.",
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

export default function ChangeoutPostBody() {
  return (
    <article>
      <div className="space-y-5">
        <Lead>
          A changeout is a full replacement of the heating and cooling equipment. The old unit comes out,
          the new equipment goes in, the lines are run, the connections are tested, and the finished system
          is started and checked before anyone calls the job done. At B.O. Mechanical the scope and the
          cost are agreed before anything gets opened up. That is what HVAC replacement in New Jersey looks
          like in that order, and the order is most of why it goes well.
        </Lead>
        <P>
          The equipment is the easy part to talk about. What decides whether a changeout is worth the money
          is everything around it: whether replacement was the right call in the first place, what was
          actually found on site, and what got checked afterwards. This is the whole job, in the order it
          runs.
        </P>
      </div>

      <section className="mt-12">
        <H2 id="repair-or-replace">Repair or replace: the honest call</H2>
        <P>
          A changeout is not automatically the answer to an old system, and it is not automatically the
          answer to an expensive-looking problem either. Age alone is not a diagnosis. What matters is where
          the fault sits and whether the rest of the system is sound around it.
        </P>

        <H3>When a repair is the better choice</H3>
        <P>
          On a fair share of calls, the right answer is a repair, and saying so is part of the job.
        </P>
        <ul className="mt-5 space-y-3">
          {repairSignals.map((line) => (
            <li key={line} className="flex items-start gap-3">
              <i className="ri-checkbox-blank-circle-fill mt-2.5 text-[5px] text-primary-500"></i>
              <span className="max-w-[700px] text-[15px] leading-[1.75] text-foreground-700">{line}</span>
            </li>
          ))}
        </ul>
        <P>
          Replacing sound equipment because of one failed part takes a working system to the scrap pile and
          charges more for the privilege. If the equipment is holding its pressures, the electrical side is
          clean and the building is comfortable once the fault is cleared, a repair is the honest answer.
        </P>

        <H3>When replacement is the better choice</H3>
        <P>
          The other direction is just as real. These are the conditions that point at a changeout rather
          than another part.
        </P>
        <ul className="mt-5 space-y-3">
          {replaceSignals.map((line) => (
            <li key={line} className="flex items-start gap-3">
              <i className="ri-checkbox-blank-circle-fill mt-2.5 text-[5px] text-primary-500"></i>
              <span className="max-w-[700px] text-[15px] leading-[1.75] text-foreground-700">{line}</span>
            </li>
          ))}
        </ul>

        <H3>The mistake that costs the most</H3>
        <P>
          The most expensive mistake in this decision is replacing equipment that failed for a reason the
          new equipment will inherit. A system running on a restricted filter, a return that is too small,
          a coil that has never been cleaned, ductwork that leaks or a condensate drain that has been
          backing up will treat new equipment exactly the way it treated the old equipment. A changeout
          done on top of an airflow or drainage problem buys you the same failure with a newer model
          number on it.
        </P>
        <P>
          The reverse mistake costs almost as much: sinking money into repair after repair on a system that
          has already told you where it is heading. That is why the equipment gets checked rather than
          judged from the outside, and why the scope is settled before the work starts. If the answer is a
          repair, you get a repair. If it is a changeout, you hear it with the reasons attached. What you
          will not get is a number pulled out of the air before anyone has looked at the system.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="step-1">Step 1: a call or text with the basics</H2>
        <P>
          Every job starts the same way. Three pieces of information get the whole thing moving, and none of
          them need any technical knowledge on your side.
        </P>
        <div className="mt-7 space-y-px bg-foreground-950/10">
          {checklist.map((item, i) => (
            <div key={item.title} className="flex items-start gap-5 bg-background-50 p-5">
              <span className="font-display w-6 shrink-0 pt-0.5 text-[13px] text-primary-600">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="text-[15px] font-semibold leading-snug text-foreground-950">{item.title}</p>
                <p className="mt-1.5 max-w-[640px] text-[13.5px] leading-relaxed text-foreground-600">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>
        <P>
          That is the whole first step, and it is done on the phone. Billy is the one who answers it, which
          means the description you give is the description the person doing the work is working from. There
          is no call centre taking notes and no handoff to somebody else later.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="step-2">Step 2: on-site diagnosis, before anything is opened up</H2>
        <P>
          Some problems are obvious from the outdoor unit. Most are not, and the ones that look obvious from
          the driveway are the ones most often called wrong. So the equipment gets checked on site rather
          than diagnosed over the phone or from the curb.
        </P>
        <P>
          That check covers pressures, electrical, airflow and controls. Pressures tell you what the
          refrigerant circuit is doing. Electrical tells you what the motors, contactors and controls are
          drawing and switching. Airflow tells you whether the system is actually moving the air it needs
          through the coil and out of the registers, which is where a surprising number of "the system is
          bad" calls end. Controls tell you whether the system is being asked to do the right thing in the
          first place.
        </P>
        <P>
          Read together, those four things separate a failed part from a failed system, and they separate
          both from a building problem that shows up at the equipment.
        </P>

        <H3>Scope and cost are settled before the work starts</H3>
        <P>
          The most useful thing about doing the check first is what happens next. The scope is agreed before
          anything gets opened up: what is wrong, what the repair or the changeout involves, and what it
          costs. Nothing is discovered halfway through with the old unit already out and the new one still
          on the truck.
        </P>
        <P>
          A changeout is the worst possible job to price after the fact. Once the old equipment is removed,
          the lines are open and the system is down, there is no position left to ask questions from. Agreeing
          the work and the cost while the old system is still sitting there and still running is the only
          way to make that decision with a clear head.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="step-3">Step 3: removing the old system and installing the new equipment</H2>
        <P>
          Once the scope is agreed, the work runs in a fixed order: old equipment out, new equipment in,
          lines run, connections tested, site left clean.
        </P>
        <P>
          Removal is a real part of the job, not an afterthought. The old equipment comes out, the parts and
          materials that came off it leave with the crew, and the space is left ready for what goes in. What
          gets removed is part of what gets agreed up front, so there is no pile of scrap sitting at the side
          of the building afterwards waiting for somebody to deal with it.
        </P>
        <P>
          Installation then follows the equipment that is actually going in, and that is where commercial and
          residential work diverge.
        </P>

        <H3>Commercial changeouts</H3>
        <P>
          Commercial work is mostly rooftop packaged units, VRF and split systems: installation, replacement
          and service. On a commercial changeout, access is half the job. Getting equipment onto a roof,
          getting the old unit off it, and doing both without interrupting the rest of the building is the
          part that has to be planned before the day starts. A rooftop unit that serves a shop floor has to
          come out in a way that gets a new one back in the same opening, and the rest of the building needs
          to keep working while that happens.
        </P>
        <P>
          VRF and split systems add their own considerations: more than one indoor unit tied to an outdoor
          unit means the whole arrangement is a system, and replacing part of it has to account for the rest
          of it rather than treating each head as an independent box.
        </P>

        <H3>Residential changeouts</H3>
        <P>
          Residential work is conventional split systems, air handlers and heat pumps, for both heating and
          cooling. Here the equipment is usually the straightforward part and the building is the challenge.
          Air handlers sit in basements, attics and closets, and getting an old one out and a new one in can
          mean working through a stairwell, a hatch or a finished ceiling. Line sets have to be routed
          through a house that is already built, condensate has to go somewhere sensible, and the finished
          space has to look like nobody was there.
        </P>

        <H3>Two things that get skipped on changeouts</H3>
        <P>
          The first is the rest of the system. Replacing the outdoor unit and leaving a tired air handler, or
          the other way around, is a common way to end up with a mismatch. The equipment that stays has to be
          worth keeping, and that is a decision made from the check on site rather than from what is easiest
          to sell.
        </P>
        <P>
          The second is the ductwork and the air side. New equipment moving the same restricted air through
          the same undersized ducts delivers a new system that behaves like the old one. On a residential
          changeout especially, the ducts and the returns deserve the same hard look as the equipment before
          anything is ordered.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="step-4">Step 4: running and testing the system after the work</H2>
        <P>
          A changeout is not finished when the last panel goes back on. It is finished when the system has
          been run and checked.
        </P>
        <P>
          That means starting the system and letting it run through a real cycle rather than a quick on and
          off: checking the charge and the pressures on the new equipment, the electrical side, the airflow
          at the registers, the controls and the thermostat response, the condensate leaving the way it is
          supposed to, and both heating and cooling where the job covers both. On a commercial job it also
          means confirming the rest of the building came back the way it was, and on a residential job that
          the space is left clean and the old equipment is gone.
        </P>
        <P>
          This is the step that catches the small things while they are still small. A system that is
          charged slightly wrong or moving slightly too little air will run on the day of install either
          way. The difference shows up a season later, and by then it belongs to you instead of the job.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="ductless">Homes without ductwork</H2>
        <P>
          Not every changeout involves ductwork, because not every building has any. If a house has no ducts
          and no realistic way to add them, or if the problem is one room that the existing system never
          reached well, a ductless mini-split is often the more sensible answer than forcing a ducted system
          into a building that was never built for one.
        </P>
        <P>
          That covers rooms and additions that never had ductwork, spaces a central system does not reach,
          and commercial spaces that need conditioning without a full ducted system. The install details
          matter more than the equipment here, which is worth reading up on before you compare quotes:{" "}
          <Link
            to="/blog/ductless-mini-split-installation-new-jersey"
            className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600"
          >
            what a proper ductless mini-split installation in New Jersey actually includes
          </Link>
          .
        </P>
      </section>

      <section className="mt-12">
        <H2 id="service-area">Where B.O. Mechanical works</H2>
        <P>
          B.O. Mechanical is a New Jersey contractor, commercial and residential, covering the state from
          the north down to the shore.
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
          If the job is in New Jersey, it is worth a call. Give the town and the property type and you will
          get a straight answer on whether it is covered, rather than a maybe.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="estimate">How to get an estimate</H2>
        <P>
          Call or text{" "}
          <a
            href={business.phoneHref}
            className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2"
          >
            {business.phoneDisplay}
          </a>
          , or send it through the{" "}
          <Link
            to="/#estimate"
            className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600"
          >
            Request Estimate form
          </Link>{" "}
          on the home page. Either way, a few details turn a vague conversation into a useful one.
        </P>
        <ul className="mt-5 space-y-3">
          {ready.map((line) => (
            <li key={line} className="flex items-start gap-3">
              <i className="ri-checkbox-blank-circle-fill mt-2.5 text-[5px] text-primary-500"></i>
              <span className="max-w-[700px] text-[15px] leading-[1.75] text-foreground-700">{line}</span>
            </li>
          ))}
        </ul>
        <P>
          What you will not get at that stage is a number over the phone. Cost depends on the equipment going
          in, what has to come out, how the lines and the air side have to be handled and what the building
          needs, and none of that is knowable before the system has been looked at. The scope and the cost
          are agreed together after that check, before anything gets opened up. Anyone quoting a changeout
          before seeing the building is quoting a guess.
        </P>
      </section>

      <section className="mt-12 border-t border-foreground-950/10 pt-8">
        <p className="max-w-[740px] text-[15.5px] leading-[1.8] text-foreground-800">
          If a system in New Jersey is on its last stretch and you would rather know which way to go than
          guess, call or text{" "}
          <a
            href={business.phoneHref}
            className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2"
          >
            {business.phoneDisplay}
          </a>{" "}
          and tell Billy the town, the property type and what the system is doing. For everything else we
          handle, start on the{" "}
          <Link
            to="/"
            className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600"
          >
            home page
          </Link>{" "}
          or go straight to{" "}
          <Link
            to="/#services"
            className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600"
          >
            services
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