import { Link } from "react-router-dom";
import { business } from "@/data/business";
import { H2, H3, Lead, P } from "@/pages/blog/post/components/Prose";

const selfChecks = [
  {
    id: "thermostat",
    title: "The thermostat",
    lines: [
      "Make sure the mode is actually set to Heat. It sounds too simple to check, and it is one of the most common reasons a system is sitting quiet: the thermostat got switched to Cool, or left on Auto and it has decided the house is warm enough. Auto holds the setpoint rather than driving the system, so on a cold morning it can leave you waiting.",
      "Then check the setpoint against the room. If the schedule has dropped the temperature for the hours you are usually out, the system is doing what it was told. A setpoint a few degrees above the current room temperature is enough to start a call for heat.",
      "Have a look at the batteries if it is a battery-powered thermostat, and at the screen for an error code or a blank display. A code is worth writing down exactly as it appears, because it tells a technician where to look before he even arrives. A blank screen usually means power, not a failed furnace.",
    ],
  },
  {
    id: "filter",
    title: "The air filter",
    lines: [
      "A filter that is packed solid restricts airflow through the system, and restricted airflow is not just a comfort problem. It can trip a safety limit and shut the equipment down, which looks exactly like a failed furnace from the outside.",
      "Pull the filter and hold it up to the light. If you cannot see through it, replace it. This is the one check on this list that is worth doing on a routine rather than only when something goes wrong, and it is the cheapest thing you can do for the system.",
    ],
  },
  {
    id: "power",
    title: "The breaker and the furnace's own switch",
    lines: [
      "Go to the panel and look for a breaker that is tripped rather than simply switched off. A tripped breaker sits in the middle, not fully to one side. Reset it once and see whether the system starts.",
      "Then look at the furnace or air handler itself. Most have a service switch or a light switch nearby, sometimes at the top of a basement stair or beside the unit. If somebody turned it off for service and never turned it back on, that is your whole problem.",
      "One reset is a check. A breaker that trips again is information, not an invitation: stop there and call. Repeated tripping means something is drawing more current than it should, and that is not a fault to keep clearing.",
    ],
  },
  {
    id: "outdoor",
    title: "The outdoor unit, if the system is a heat pump",
    lines: [
      "A heat pump heats by moving heat from outside, so the outdoor unit needs air. Clear snow, ice and piled-up leaves away from it and keep the clearance the manufacturer asks for around the cabinet. Do it gently, without a shovel against the coil fins.",
      "If the unit is buried or iced over, that alone can stop it heating. Clear it and give it time rather than assuming the equipment has failed. A unit that is clear and still not heating is a technician's call.",
    ],
  },
];

const callReasons = [
  "Ignition and combustion faults. If the burners do not light, light and go out, or the sequence sounds different from usual, that is gas equipment and it is not a do-it-yourself job.",
  "Control boards and safety switches. These sit inside the cabinet, interlocked with the gas train and the blower, and they are diagnosed with a meter and the wiring diagram, not by swapping parts.",
  "Blower motors. A motor that hums and does not turn, turns slowly, or has stopped entirely needs testing rather than guessing, and a seized motor can damage the controls feeding it.",
  "Refrigerant and heat-pump faults. Refrigerant is handled under rules a homeowner cannot satisfy, and a heat pump that is not heating may have a charge, reversing valve or defrost problem that only gauges and a meter will find.",
  "Electrical faults. Burnt connections, damaged wiring and failing contactors are a fire risk, not a nuisance.",
  "Anything that repeats. A breaker that trips again, a limit that keeps opening, a system that runs and shuts down on its own. Repetition means the underlying fault is still there.",
];

const tellHim = [
  {
    title: "The symptom",
    body: "No heat at all, or heat that comes and goes. Blowing cold air. Running but never reaching the setpoint. Lighting and then shutting off. A noise, a smell, water. Whatever it is doing, say it in plain words. You do not need the technical name for it.",
  },
  {
    title: "The property type",
    body: "Commercial or residential. It decides what gets loaded, how access is arranged and how the visit is planned, so it is worth saying up front rather than on arrival.",
  },
  {
    title: "The town",
    body: "So you get a straight answer on coverage instead of finding out after the fact.",
  },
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

const faq = [
  {
    q: "Why is my heat pump blowing cool air in the middle of a heating cycle?",
    a: "In cold weather a heat pump periodically runs a defrost cycle to clear frost off the outdoor coil. During that cycle the indoor side can feel cool or the system can look like it has stopped heating, and it goes back to normal afterwards. A system that stays cold, or defrosts constantly, is a different situation and needs to be looked at rather than waited out.",
  },
  {
    q: "Is a space heater a safe stopgap while I wait?",
    a: "For a short wait, a space heater can keep one room livable, provided you follow the manufacturer's instructions and keep it clear of anything that can burn, on a hard surface and never unattended or running while you sleep. It is a stopgap for one room, not a substitute for a heating system, and if the heat is likely to be out for more than a short time the safer focus is the building itself: keeping taps moving and protecting pipes from a freeze.",
  },
  {
    q: "Should I keep resetting the system to get through the night?",
    a: "Reset once, then leave it. If the system trips, locks out or shuts down again after a reset, the fault is still present and each restart is another chance for it to do damage. Better to leave it off, note what it did and when, and have that pattern ready when you call.",
  },
];

export default function NoHeatPostBody() {
  return (
    <article>
      <div className="space-y-5">
        <Lead>
          If the heat has stopped, the first move is a short list of safe checks you can make without
          opening anything: the thermostat, the air filter, the breaker and the furnace's own service switch,
          and the outdoor unit if the system is a heat pump. Those four cover a fair share of no-heat calls
          in New Jersey. If they do not bring the system back, stop there. Anything inside the cabinet, the
          gas side or the refrigerant circuit belongs to a qualified technician, and a system that keeps
          tripping is telling you something rather than asking to be reset again.
        </Lead>
        <P>
          This is the order to work through it in, with the point where you stop and pick up the phone. It
          is written for somebody standing in a cold house right now, so it is short on theory and long on
          what to actually look at.
        </P>
      </div>

      <section className="mt-12">
        <H2 id="checks">The four checks that are safe to do yourself</H2>
        <P>
          None of these require tools beyond a filter you can buy anywhere, and none of them put you near
          gas, refrigerant or live equipment inside a cabinet. Work down the list in order.
        </P>

        {selfChecks.map((check) => (
          <div key={check.id}>
            <H3>{check.title}</H3>
            {check.lines.map((line) => (
              <P key={line}>{line}</P>
            ))}
          </div>
        ))}

        <P>
          If the system is still not heating after those four, you have already ruled out the causes that
          account for a good number of calls. That is useful information for whoever comes out, and it means
          the visit starts at the equipment rather than at the thermostat.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="gas">If you smell gas, stop</H2>
        <P>
          This section is short on purpose, and it overrides everything above.
        </P>
        <P>
          If you smell gas, do not flip switches, do not unplug anything, do not light anything and do not
          go looking for the source. Get everyone out of the building and leave the door open behind you if
          it can be done safely on the way out.
        </P>
        <P>
          From outside, call the gas utility and call 911. Those two calls come first, before any thought of
          repair. Once the building is safe and the utility has been out, a heating technician can look at
          the equipment and find out what happened.
        </P>
        <P>
          Gas equipment is not a do-it-yourself job, and a gas smell is not a symptom to be diagnosed over
          the phone or by a search. No article, including this one, is a reason to open a gas appliance
          yourself.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="technician">When no heat is a technician's job</H2>
        <P>
          The line is simple: if the fix is inside the cabinet, on the gas train, on the refrigerant circuit
          or in the wiring, it is a technician's call. These are the situations that cross it.
        </P>
        <ul className="mt-5 space-y-3">
          {callReasons.map((line) => (
            <li key={line} className="flex items-start gap-3">
              <i className="ri-checkbox-blank-circle-fill mt-2.5 text-[5px] text-primary-500"></i>
              <span className="max-w-[700px] text-[15px] leading-[1.75] text-foreground-700">{line}</span>
            </li>
          ))}
        </ul>
        <P>
          The reason to be firm about this is not caution for its own sake. A furnace is a gas appliance
          with a combustion sequence, safeties designed to interrupt that sequence, and a blower pulling air
          through a heat exchanger. Getting one of those wrong is a carbon monoxide problem, not an
          inconvenience. Refrigerant is the same story from a different angle: it is handled under rules
          that a homeowner is not set up to follow, and a system opened without the right equipment ends up
          worse than it started.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="service-call">What a no-heat service call actually involves</H2>
        <P>
          On a no-heat call the equipment gets checked on site. Not diagnosed over the phone, and not called
          from the driveway by looking at the outdoor unit. A system that is not heating looks identical from
          outside whether the fault is a thermostat setting, a tripped limit, a failed igniter, a control
          board or a charge problem, and guessing between those is how a part gets replaced that was never
          the problem.
        </P>
        <P>
          The check covers pressures, electrical, airflow and controls. Electrical and controls tell you
          whether the system is being asked to heat and whether the sequence is running to the point it
          stops. Airflow tells you whether the system is moving the air it needs, which is where a
          surprising number of "the furnace is bad" calls actually end: a restricted filter, a blocked return
          or a blower that is failing will shut a healthy furnace down on a safety. Pressures tell you what
          the refrigerant side is doing on a heat pump or an air conditioner, and whether the fault is there
          or somewhere else entirely.
        </P>
        <P>
          Read together, those four separate a failed part from a system problem and both from a building
          problem that shows up at the equipment. That is what decides the next step.
        </P>

        <H3>Scope and cost agreed before anything is opened</H3>
        <P>
          Once the fault is found, the scope is agreed before anything gets opened up: what is wrong, what
          the repair involves and what it costs. Nothing gets discovered halfway through with the system
          already apart and no position left to make a decision from.
        </P>

        <H3>The system is run and tested afterwards</H3>
        <P>
          A no-heat call is not finished when the part goes in. The system gets started and run through a
          real cycle: it is watched through ignition and into a steady run, the airflow and the temperature
          rise are checked, the safeties are confirmed to be doing their job, and the controls and thermostat
          response are checked. A heat pump gets checked in heating, including how it behaves as it comes up
          to temperature.
        </P>
        <P>
          That last step is what separates a repair from a part swap. A system that starts is not the same
          as a system that runs correctly, and the difference tends to show up on the coldest night of the
          year if nobody checked.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="what-to-tell">What to tell Billy when you call</H2>
        <P>
          Three things. None of them need any technical knowledge, and together they are enough to plan the
          visit properly.
        </P>
        <div className="mt-7 space-y-px bg-foreground-950/10">
          {tellHim.map((item, i) => (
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
          Billy answers the phone himself, so the description you give is the one the person doing the work
          is working from. There is no call centre taking notes and no handoff to a subcontractor later.
          That is the whole point of a one-mechanic shop: the person who hears the symptom is the person who
          stands in front of the equipment.
        </P>
        <P>
          He has been in commercial and residential HVAC for 24 years, starting at 16 and spending eight of
          those years as a project manager before opening B.O. Mechanical. That range is why a no-heat call
          can be a house on a cold morning or a rooftop packaged unit on a commercial building, and why the
          description you give is matched to the equipment that actually needs looking at.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="repair-replace">Repair or replace?</H2>
        <P>
          Most no-heat calls are a repair, and on a system that is otherwise sound that is the honest
          answer. A failed igniter, a capacitor, a control board, a blower motor: the system heats properly
          once the part is replaced, and replacing equipment because of one failed part throws away a
          working system.
        </P>
        <P>
          The other direction is real too, and it usually looks like a pattern rather than a single failure:
          faults moving from component to component, the same area being opened repeatedly, a repair that
          would need the system taken apart anyway, or equipment that was never matched to the building in
          the first place. Where that is the case, the conversation is about a changeout, and it is better
          had with reasons attached than as a surprise on a cold night.
        </P>
        <P>
          That decision is worth reading up on before it happens to you:{" "}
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
        <H2 id="ductless">Homes without ductwork</H2>
        <P>
          If the space that has gone cold is served by a ductless mini-split rather than a furnace, the
          checks are slightly different: the thermostat and the filter are still worth doing, the breaker is
          still worth checking, and the outdoor unit matters more, because a ductless system heats by moving
          heat from outside. Snow piled against the condenser or ice on the coil will stop it heating without
          anything being wrong with the equipment.
        </P>
        <P>
          Beyond that, a ductless head that is not heating is a refrigerant and controls problem, which means
          gauges, a meter and the wiring diagram. The install details matter as much as the fault on these
          systems, which is worth understanding before you compare quotes:{" "}
          <Link
            to="/blog/ductless-mini-split-installation-new-jersey"
            className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600"
          >
            what a proper ductless mini-split installation in New Jersey includes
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
          If the property is in New Jersey, give the town and the property type and you will get a straight
          answer on whether it is covered, rather than a maybe.
        </P>
      </section>

      <section className="mt-12">
        <H2 id="faq">Questions that come up on no-heat calls</H2>
        <div className="mt-6 space-y-px bg-foreground-950/10">
          {faq.map((item) => (
            <div key={item.q} className="bg-background-50 p-5">
              <p className="text-[15px] font-semibold leading-snug text-foreground-950">{item.q}</p>
              <p className="mt-2 max-w-[700px] text-[14px] leading-[1.75] text-foreground-700">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 border-t border-foreground-950/10 pt-8">
        <p className="max-w-[740px] text-[15.5px] leading-[1.8] text-foreground-800">
          If the checks above did not bring the heat back, call or text{" "}
          <a
            href={business.phoneHref}
            className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2"
          >
            {business.phoneDisplay}
          </a>{" "}
          and tell Billy the symptom, the property type and the town. Or send it through the{" "}
          <Link
            to="/#estimate"
            className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600"
          >
            Request Estimate form
          </Link>{" "}
          on the home page. For everything else we handle, start on the{" "}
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