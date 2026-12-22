import { Link, useNavigate } from "react-router-dom";
import SiteHeader from "@/components/feature/SiteHeader";
import SiteFooter from "@/components/feature/SiteFooter";
import { CookieNotice, StickyCall } from "@/components/feature/SiteOverlays";
import { business } from "@/data/business";
import { siteUrl } from "@/data/blog";
import { maintenanceFaqs, maintenanceUrl } from "@/data/maintenance";
import usePageMeta from "@/hooks/usePageMeta";
import MaintenanceBody from "./components/MaintenanceBody";
import MaintenanceDetails from "./components/MaintenanceDetails";

const pageTitle = "HVAC Maintenance & Tune-Ups in New Jersey | B.O. Mechanical";
const pageDescription =
  "B.O. Mechanical handles scheduled HVAC maintenance and tune-ups for homes and commercial buildings across North, Central and South Jersey. Call or text Billy at 973-558-0971.";

const toc = [
  { id: "what-gets-checked", label: "What a visit checks" },
  { id: "commercial", label: "Commercial buildings" },
  { id: "residential", label: "Homes" },
  { id: "repair-or-replace", label: "Maintenance, repair or replace" },
  { id: "ductless", label: "Ductless systems" },
  { id: "where-we-work", label: "Where we work" },
  { id: "how-to-schedule", label: "How to schedule" },
  { id: "faq", label: "Questions that come up" },
];

const buildSchema = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "HVAC Maintenance & Tune-Ups in New Jersey",
      serviceType: "HVAC maintenance and tune-ups",
      description: pageDescription,
      url: maintenanceUrl,
      provider: {
        "@type": "HVACBusiness",
        name: "B.O. Mechanical",
        telephone: "+1-973-558-0971",
        url: `${siteUrl}/`,
      },
      areaServed: [
        "North Jersey",
        "Central Jersey",
        "South Jersey",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: maintenanceFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ],
});

export default function MaintenancePage() {
  const navigate = useNavigate();

  usePageMeta({
    title: pageTitle,
    description: pageDescription,
    canonical: maintenanceUrl,
  });

  const goToEstimate = () => {
    navigate("/");
    window.setTimeout(() => {
      document.getElementById("estimate")?.scrollIntoView({ behavior: "smooth" });
    }, 320);
  };

  return (
    <div className="min-h-screen bg-background-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSchema()) }}
      />
      <SiteHeader />

      <header className="border-b border-foreground-950/10 bg-background-100">
        <div className="mx-auto max-w-[1440px] px-4 pb-12 pt-[104px] md:px-8 md:pb-16 md:pt-[132px]">
          <nav className="flex flex-wrap items-center gap-2 font-label text-[10.5px] tracking-[0.14em] text-foreground-500">
            <Link to="/" className="hover:text-foreground-950">
              Home
            </Link>
            <span className="text-foreground-300">/</span>
            <Link to="/#services" className="hover:text-foreground-950">
              Services
            </Link>
            <span className="text-foreground-300">/</span>
            <span className="text-foreground-800">HVAC Maintenance &amp; Tune-Ups</span>
          </nav>

          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 font-label text-[10.5px] tracking-[0.16em] text-foreground-500">
            <span className="flex items-center gap-2 text-primary-600">
              <i className="ri-refresh-line text-[14px]"></i> Preventive maintenance
            </span>
            <span className="hidden h-3 w-px bg-foreground-950/15 sm:block"></span>
            <span>B.O. Mechanical</span>
            <span className="hidden h-3 w-px bg-foreground-950/15 sm:block"></span>
            <span>{business.serviceArea}</span>
          </div>

          <h1 className="font-display mt-5 max-w-[1000px] text-[34px] leading-[0.98] text-foreground-950 sm:text-[44px] lg:text-[55px]">
            HVAC Maintenance &amp; Tune-Ups in New Jersey
          </h1>

          <p className="mt-6 max-w-[720px] text-[15px] leading-[1.75] text-foreground-700 md:text-[16px]">
            Scheduled tune-ups and system checks for homes and commercial buildings across North, Central
            and South Jersey. Same mechanic on the phone, on the roof and at the unit &mdash; no
            subcontractors.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={business.phoneHref}
              className="inline-flex items-center gap-2 whitespace-nowrap bg-primary-500 px-5 py-3 font-label text-[12.5px] tracking-[0.12em] text-background-50 transition-colors hover:bg-primary-600"
            >
              <i className="ri-phone-fill"></i> {business.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={goToEstimate}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap border border-foreground-950/20 px-5 py-3 font-label text-[12.5px] tracking-[0.12em] text-foreground-900 transition-colors hover:border-primary-500 hover:text-primary-700"
            >
              Request an estimate <i className="ri-arrow-right-line"></i>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 py-14 md:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <MaintenanceBody />
            <MaintenanceDetails />

            <div className="mt-12 border-t border-foreground-950/10 pt-6">
              <Link
                to="/blog/ac-tune-up-new-jersey"
                className="inline-flex items-center gap-2 font-label text-[11.5px] tracking-[0.14em] text-foreground-700 transition-colors hover:text-primary-600"
              >
                <i className="ri-arrow-right-line text-primary-600"></i> Read what a tune-up covers in
                detail
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-[104px]">
              <div className="border border-foreground-950/10 bg-background-100/60 p-6">
                <div className="font-label text-[10px] tracking-[0.18em] text-foreground-500">
                  On this page
                </div>
                <ul className="mt-4 space-y-2.5">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block text-[13.5px] leading-snug text-foreground-700 transition-colors hover:text-primary-600"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 bg-foreground-950 p-6">
                <div className="flex items-center gap-3">
                  <img
                    src={business.logo}
                    alt="B.O. Mechanical emblem"
                    title="B.O. Mechanical logo"
                    className="h-11 w-11 shrink-0 object-contain"
                  />
                  <div className="font-display text-[17px] leading-tight text-background-50">
                    One mechanic.
                    <br />
                    No subcontractors.
                  </div>
                </div>
                <p className="mt-4 text-[13px] leading-relaxed text-background-50/60">
                  Billy answers the phone, checks the system and does the work. Call or text with the town
                  and the property type.
                </p>
                <a
                  href={business.phoneHref}
                  className="mt-5 flex items-center gap-2 bg-background-50 px-4 py-2.5 font-label text-[13px] tracking-[0.08em] text-foreground-950 transition-colors hover:bg-primary-500 hover:text-background-50"
                >
                  <i className="ri-phone-fill"></i> {business.phoneDisplay}
                </a>
                <button
                  type="button"
                  onClick={goToEstimate}
                  className="mt-2.5 flex w-full cursor-pointer items-center justify-center gap-2 border border-background-50/25 px-4 py-2.5 font-label text-[12px] tracking-[0.12em] text-background-50/80 transition-colors hover:border-primary-500 hover:text-background-50"
                >
                  Request an estimate <i className="ri-arrow-right-line"></i>
                </button>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <SiteFooter />
      <div className="h-[52px] lg:hidden"></div>
      <StickyCall />
      <CookieNotice />
    </div>
  );
}