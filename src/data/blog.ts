import { photos } from "@/data/business";

export const siteUrl = "https://bomechanical.com";

export type BlogPost = {
  slug: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  date: string;
  dateLabel: string;
  category: string;
  image: { src: string; alt: string };
};

export const posts: BlogPost[] = [
  {
    slug: "heat-pump-vs-furnace-new-jersey",
    title: "Heat Pump vs. Furnace in New Jersey: Which Fits?",
    h1: "Heat Pump vs. Furnace in New Jersey: Which One Fits Your House?",
    metaTitle: "Heat Pump vs. Furnace in New Jersey: Which Fits?",
    metaDescription:
      "Heat pump or furnace for a New Jersey house? How ducts and gas service change the call, and what B.O. Mechanical checks before recommending either.",
    excerpt:
      "Ducts, gas service, insulation and how the rooms are actually used usually decide this before the equipment does. Where each one fits in a New Jersey house, what backup heat means on a cold night, and what gets checked before anything is recommended.",
    date: "2026-12-20",
    dateLabel: "December 20, 2026",
    category: "Heating & cooling",
    image: {
      src: photos.compareAfterOne,
      alt: "Outdoor condenser unit set level on a pad beside a New Jersey house with the service access clear",
    },
  },
  {
    slug: "ac-tune-up-new-jersey",
    title: "AC Tune-Up in New Jersey: What a Maintenance Visit Covers",
    h1: "AC Tune-Up in New Jersey: What a Preventive Maintenance Visit Covers",
    metaTitle: "AC Tune-Up in New Jersey: What a Maintenance Visit Covers",
    metaDescription:
      "What a B.O. Mechanical AC tune-up covers in New Jersey — pressures, electrical, airflow and controls — and what gets cleaned and tested before summer.",
    excerpt:
      "What a preventive maintenance visit actually covers: refrigerant pressures, electrical connections, airflow and controls, what gets cleaned, and why a tune-up is not the same thing as a repair call.",
    date: "2026-12-13",
    dateLabel: "December 13, 2026",
    category: "Preventive Maintenance",
    image: {
      src: photos.work07,
      alt: "Armstrong Air outdoor condenser set on a pad beside a New Jersey home, with a standby generator alongside",
    },
  },
  {
    slug: "commercial-rooftop-hvac-new-jersey",
    title: "Commercial Rooftop HVAC in New Jersey: What to Know",
    h1: "Commercial Rooftop HVAC in New Jersey: What Building Owners Should Know",
    metaTitle: "Commercial Rooftop HVAC in New Jersey: What to Know",
    metaDescription:
      "What New Jersey building owners should know about commercial rooftop HVAC: what gets checked on site, repair vs. replacement, maintenance and VRF systems.",
    excerpt:
      "Rooftop packaged units and VRF systems fail differently from a house furnace. What gets checked on site, how the repair-or-replace call gets made, and why maintenance carries more weight on a commercial building.",
    date: "2026-12-05",
    dateLabel: "December 5, 2026",
    category: "Commercial HVAC",
    image: {
      src: photos.work02,
      alt: "Commercial HVAC equipment installed by B.O. Mechanical on a New Jersey building",
    },
  },
  {
    slug: "no-heat-new-jersey-what-to-check",
    title: "No Heat in New Jersey: What to Check Before You Call",
    h1: "No Heat in New Jersey: What to Check Before You Call",
    metaTitle: "No Heat in New Jersey: What to Check Before You Call",
    metaDescription:
      "No heat? Work through the safe checks — thermostat, filter, breaker, outdoor unit — then know what a real HVAC service call in New Jersey covers.",
    excerpt:
      "The four checks that are safe to make yourself, the point where you stop and call a technician, and what a no-heat service call in New Jersey actually involves from there.",
    date: "2026-11-28",
    dateLabel: "November 28, 2026",
    category: "HVAC Repair",
    image: {
      src: photos.compareAfterOne,
      alt: "Outdoor condenser unit set level on a pad beside a house with the service access clear",
    },
  },
  {
    slug: "hvac-system-changeout-new-jersey",
    title: "HVAC Replacement in New Jersey: What a Changeout Involves",
    h1: "What an HVAC System Changeout Actually Involves in New Jersey",
    metaTitle: "HVAC Replacement in New Jersey: What a Changeout Involves",
    metaDescription:
      "A New Jersey HVAC system changeout, step by step: how B.O. Mechanical diagnoses, removes the old equipment, installs and tests the new system.",
    excerpt:
      "What an HVAC system changeout actually involves in New Jersey: how the repair-or-replace call gets made, what happens on site before anything is opened up, and what gets tested before the job is called done.",
    date: "2026-11-21",
    dateLabel: "November 21, 2026",
    category: "System changeouts",
    image: {
      src: photos.rooftop,
      alt: "Rooftop packaged HVAC unit on a commercial building in New Jersey",
    },
  },
  {
    slug: "ductless-mini-split-installation-new-jersey",
    title: "Ductless Mini-Split Installation in New Jersey: What Matters",
    h1: "Ductless Mini-Split Installation in New Jersey: What a Proper Install Actually Includes",
    metaTitle: "Ductless Mini-Split Installation in New Jersey: What Matters",
    metaDescription:
      "What a proper ductless mini-split install in New Jersey includes: condenser mounting, line sets, condensate routing, evacuation and testing.",
    excerpt:
      "A ductless mini-split lasts or fails mostly on how it is installed: how the condenser is mounted, how the line sets are run and protected, where the condensate goes, and whether the system is evacuated before it is charged.",
    date: "2026-11-14",
    dateLabel: "November 14, 2026",
    category: "Ductless systems",
    image: {
      src: photos.miniSplit,
      alt: "Ductless mini-split condenser mounted on an exterior wall in New Jersey",
    },
  },
];

export const commercialPost =
  posts.find((post) => post.slug === "commercial-rooftop-hvac-new-jersey") ?? posts[0];

export const noHeatPost =
  posts.find((post) => post.slug === "no-heat-new-jersey-what-to-check") ?? posts[0];

export const changeoutPost =
  posts.find((post) => post.slug === "hvac-system-changeout-new-jersey") ?? posts[1];

export const ductlessPost =
  posts.find((post) => post.slug === "ductless-mini-split-installation-new-jersey") ?? posts[2];

export const tuneUpPost =
  posts.find((post) => post.slug === "ac-tune-up-new-jersey") ?? posts[0];

export const heatPumpPost =
  posts.find((post) => post.slug === "heat-pump-vs-furnace-new-jersey") ?? posts[0];

export const postUrl = (slug: string) => `${siteUrl}/blog/${slug}`;