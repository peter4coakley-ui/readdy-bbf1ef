import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import SiteHeader from "@/components/feature/SiteHeader";
import SiteFooter from "@/components/feature/SiteFooter";
import { StickyCall, CookieNotice } from "@/components/feature/SiteOverlays";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Process from "./components/Process";
import BeforeAfter from "./components/BeforeAfter";
import Gallery from "./components/Gallery";
import About from "./components/About";
import ServiceArea from "./components/ServiceArea";
import Contact from "./components/Contact";
import { business } from "@/data/business";
import usePageMeta from "@/hooks/usePageMeta";

const facts = [
  "Commercial HVAC",
  "Residential HVAC",
  "Installation",
  "Repair",
  "Maintenance",
  "North \u00b7 Central \u00b7 South Jersey",
];

export default function Home() {
  const { hash } = useLocation();

  usePageMeta({
    title: "B.O. Mechanical | NJ HVAC Repair, Install & Service",
    description:
      "B.O. Mechanical installs, repairs and maintains commercial and residential HVAC systems across North, Central and South Jersey. Call Billy at 973-558-0971.",
    canonical: "https://bomechanical.com/",
  });

  useEffect(() => {
    if (!hash) return undefined;
    const id = hash.replace("#", "");
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 140);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <div className="min-h-screen bg-background-50">
      <SiteHeader />
      <main>
        <Hero />

        <section className="border-b border-foreground-950/10 bg-background-50">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-8 gap-y-3 px-4 py-5 md:px-8">
            <span className="font-label text-[10px] tracking-[0.18em] text-foreground-500">
              B.O. Mechanical &middot; {business.phoneDisplay}
            </span>
            <span className="hidden h-4 w-px bg-foreground-950/15 md:block"></span>
            {facts.map((f) => (
              <span
                key={f}
                className="flex items-center gap-2 font-label text-[11px] tracking-[0.12em] text-foreground-800"
              >
                <i className="ri-checkbox-blank-circle-fill text-[5px] text-primary-500"></i>
                {f}
              </span>
            ))}
          </div>
        </section>

        <Services />
        <Process />
        <BeforeAfter />
        <Gallery />
        <About />
        <ServiceArea />
        <Contact />
      </main>
      <SiteFooter />
      <div className="h-[52px] lg:hidden"></div>
      <StickyCall />
      <CookieNotice />
    </div>
  );
}