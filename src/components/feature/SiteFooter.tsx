import { Link, useNavigate } from "react-router-dom";
import { business } from "@/data/business";

export default function SiteFooter() {
  const year = new Date().getFullYear();
  const navigate = useNavigate();

  const goToEstimate = () => {
    const target = document.getElementById("estimate");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      return;
    }
    navigate("/");
    window.setTimeout(() => {
      document.getElementById("estimate")?.scrollIntoView({ behavior: "smooth" });
    }, 320);
  };

  return (
    <footer className="bg-foreground-950 text-background-50/70">
      <div className="mx-auto max-w-[1440px] px-4 py-14 md:px-8 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <img
                src={business.logo}
                alt="B.O. Mechanical emblem"
                title="B.O. Mechanical logo"
                className="h-14 w-14 shrink-0 object-contain"
              />
              <div>
                <div className="font-display text-[30px] leading-none text-background-50 md:text-[34px]">
                  B.O. Mechanical
                </div>
                <div className="font-label mt-2 text-[11px] text-primary-500">
                  Commercial &amp; Residential HVAC
                </div>
              </div>
            </div>
            <p className="mt-5 max-w-[340px] text-[14px] leading-relaxed text-background-50/60">
              Heating, cooling, installation, repair and maintenance for homes and commercial buildings
              across {business.serviceArea}.
            </p>
            <a
              href={business.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 border border-background-50/20 px-3.5 py-2 text-[13px] text-background-50/80 transition-colors hover:border-primary-500 hover:text-background-50"
            >
              <i className="ri-instagram-line text-base"></i> @b.o.mechanical
            </a>
          </div>

          <div className="md:col-span-3">
            <div className="font-label text-[11px] text-background-50/40">Services</div>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {[
                { label: "Commercial HVAC", to: "/#services" },
                { label: "Residential HVAC", to: "/#services" },
                { label: "System Installation", to: "/#services" },
                { label: "HVAC Repair", to: "/#services" },
                { label: "Preventive Maintenance", to: "/#services" },
                { label: "HVAC Maintenance & Tune-Ups", to: "/hvac-maintenance-new-jersey" },
                { label: "Ductless Mini-Splits", to: "/#services" },
              ].map((s) => (
                <li key={s.label}>
                  <Link to={s.to} className="transition-colors hover:text-background-50">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="font-label text-[11px] text-background-50/40">Get in touch</div>
            <a
              href={business.phoneHref}
              className="mt-4 flex items-center gap-3 font-display text-[26px] text-background-50 transition-colors hover:text-primary-400"
            >
              <i className="ri-phone-fill text-[18px] text-primary-500"></i>
              {business.phoneDisplay}
            </a>
            <div className="mt-4 flex items-start gap-2.5 text-[14px] text-background-50/60">
              <i className="ri-map-pin-line mt-0.5 text-primary-500"></i>
              <span>Serving {business.serviceArea}</span>
            </div>
            <a
              href="#estimate"
              onClick={(e) => {
                e.preventDefault();
                goToEstimate();
              }}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 bg-primary-500 px-5 py-3 font-label text-[12.5px] tracking-[0.12em] text-background-50 transition-colors hover:bg-primary-600"
            >
              Request an Estimate <i className="ri-arrow-right-line"></i>
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-background-50/10 pt-6 text-[12.5px] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-background-50/50">
            <span>&copy; {year} {business.name}</span>
            <Link to="/blog" className="hover:text-background-50">Blog</Link>
            <Link to="/privacy-policy" className="hover:text-background-50">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-background-50">Terms of Service</Link>
            <Link to="/cookie-policy" className="hover:text-background-50">Cookie Notice</Link>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-background-50/40">
            <a href="https://app.nocoos.com" target="_blank" rel="noopener noreferrer" className="hover:text-background-50">
              Client Login
            </a>
            <a href="https://nocoos.com" target="_blank" rel="noopener noreferrer" className="hover:text-background-50">
              Built on NOCO OS
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}