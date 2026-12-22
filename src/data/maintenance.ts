import { siteUrl } from "@/data/blog";

export const maintenanceUrl = `${siteUrl}/hvac-maintenance-new-jersey`;

export type MaintenanceFaq = { q: string; a: string };

export const maintenanceFaqs: MaintenanceFaq[] = [
  {
    q: "How often should HVAC maintenance be scheduled?",
    a: "B.O. Mechanical does not publish a fixed interval, because the right schedule depends on the equipment and how hard it runs. The useful way to think about it is seasonal: book a check before the season the system matters most, cooling before summer and heating before winter. Ask Billy what he would do for your equipment when you call.",
  },
  {
    q: "Are commercial buildings and houses both covered?",
    a: "Yes. Maintenance is offered for commercial buildings with rooftop packaged units, VRF and split systems, and for houses with conventional split systems, air handlers and heat pumps. It is the same mechanic doing both, with no subcontractors involved.",
  },
  {
    q: "The system is short cycling or not keeping up. Is that a tune-up?",
    a: "No. Short cycling, no heat, no cooling or equipment that cannot keep up is diagnostics, not maintenance, because something is already wrong. The equipment gets checked on site — pressures, electrical, airflow and controls — and the scope and cost are agreed before anything is opened up. Call or text with the town, the property type and what the system is doing.",
  },
  {
    q: "Are subcontractors used for maintenance visits?",
    a: "No. Billy takes the work on directly. The person who answers the phone is the person who checks the system, and the person who does any repair the check turns up.",
  },
];