import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { business } from "@/data/business";

type NavSub = { label: string; id?: string; to?: string };
type NavItem = { label: string; id?: string; to?: string; children?: NavSub[] };

const links: NavItem[] = [
  {
    label: "Services",
    id: "services",
    children: [
      { label: "All services", id: "services" },
      { label: "HVAC Maintenance & Tune-Ups", to: "/hvac-maintenance-new-jersey" },
    ],
  },
  { label: "Work", id: "work" },
  { label: "Process", id: "process" },
  { label: "Blog", to: "/blog" },
  { label: "About", id: "about" },
  { label: "Service Area", id: "area" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const onMaintenance = location.pathname.startsWith("/hvac-maintenance");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goToSection = (id: string) => {
    setOpen(false);
    if (location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    navigate("/");
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 320);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-foreground-950 transition-shadow duration-300 ${
        scrolled ? "shadow-[0_10px_30px_-14px_rgba(0,0,0,0.65)]" : ""
      }`}
    >
      <div className="w-full border-b border-background-50/10">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-6 px-4 md:px-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setOpen(false);
              navigate("/");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex min-w-0 cursor-pointer items-center gap-3"
            aria-label={`${business.name} home`}
          >
            <img
              src={business.logo}
              alt="B.O. Mechanical emblem"
              title="B.O. Mechanical logo"
              className="h-10 w-10 shrink-0 object-contain md:h-[46px] md:w-[46px]"
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[22px] tracking-[0.02em] text-background-50 md:text-[26px]">
                B.O. Mechanical
              </span>
              <span className="font-label mt-1 text-[9.5px] text-background-50/55 md:text-[10.5px]">
                Commercial &amp; Residential HVAC
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((l) =>
              l.children ? (
                <div key={l.label} className="group relative">
                  <a
                    href={`#${l.id}`}
                    aria-haspopup="true"
                    onClick={(e) => {
                      e.preventDefault();
                      if (l.id) goToSection(l.id);
                    }}
                    className={`flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-sm border-b-2 px-3 py-2 font-label text-[12px] tracking-[0.14em] transition-colors hover:border-primary-500 hover:text-background-50 ${
                      onMaintenance
                        ? "border-primary-500 text-background-50"
                        : "border-transparent text-background-50/70"
                    }`}
                  >
                    {l.label}
                    <i className="ri-arrow-down-s-line text-[13px]"></i>
                  </a>
                  <div className="invisible absolute left-0 top-full w-[280px] pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <div className="border border-background-50/10 bg-foreground-950 p-1.5">
                      {l.children.map((c) =>
                        c.to ? (
                          <Link
                            key={c.label}
                            to={c.to}
                            onClick={() => setOpen(false)}
                            className="flex items-center justify-between gap-3 px-3 py-2.5 font-label text-[11.5px] tracking-[0.1em] text-background-50/75 transition-colors hover:bg-background-50/5 hover:text-background-50"
                          >
                            {c.label}
                            <i className="ri-arrow-right-line text-[13px] text-primary-500"></i>
                          </Link>
                        ) : (
                          <a
                            key={c.label}
                            href={`#${c.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              if (c.id) goToSection(c.id);
                            }}
                            className="flex items-center justify-between gap-3 px-3 py-2.5 font-label text-[11.5px] tracking-[0.1em] text-background-50/75 transition-colors hover:bg-background-50/5 hover:text-background-50"
                          >
                            {c.label}
                            <i className="ri-arrow-right-line text-[13px] text-primary-500"></i>
                          </a>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              ) : l.to ? (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={`cursor-pointer whitespace-nowrap rounded-sm border-b-2 px-3 py-2 font-label text-[12px] tracking-[0.14em] transition-colors hover:border-primary-500 hover:text-background-50 ${
                    location.pathname.startsWith("/blog")
                      ? "border-primary-500 text-background-50"
                      : "border-transparent text-background-50/70"
                  }`}
                >
                  {l.label}
                </Link>
              ) : (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    if (l.id) goToSection(l.id);
                  }}
                  className="cursor-pointer whitespace-nowrap rounded-sm border-b-2 border-transparent px-3 py-2 font-label text-[12px] tracking-[0.14em] text-background-50/70 transition-colors hover:border-primary-500 hover:text-background-50"
                >
                  {l.label}
                </a>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={business.phoneHref}
              className="hidden items-center gap-2 whitespace-nowrap font-label text-[15px] tracking-[0.06em] text-background-50 transition-colors hover:text-primary-400 xl:flex"
            >
              <i className="ri-phone-fill text-primary-500"></i>
              {business.phoneDisplay}
            </a>
            <a
              href="#estimate"
              onClick={(e) => {
                e.preventDefault();
                goToSection("estimate");
              }}
              className="hidden cursor-pointer items-center gap-2 whitespace-nowrap bg-primary-500 px-5 py-2.5 font-label text-[13px] tracking-[0.12em] text-background-50 transition-colors hover:bg-primary-600 md:inline-flex"
            >
              Request Estimate <i className="ri-arrow-right-up-line"></i>
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              className="flex h-10 w-10 cursor-pointer items-center justify-center border border-background-50/20 text-background-50 lg:hidden"
            >
              <i className={`text-xl ${open ? "ri-close-line" : "ri-menu-line"}`}></i>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="border-b border-background-50/10 bg-foreground-950 px-4 pb-5 pt-2 lg:hidden">
          {links.map((l) =>
            l.children ? (
              <div key={l.label} className="border-b border-background-50/10">
                <a
                  href={`#${l.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    if (l.id) goToSection(l.id);
                  }}
                  className="flex w-full cursor-pointer items-center justify-between py-3 font-label text-[14px] tracking-[0.12em] text-background-50/80"
                >
                  {l.label}
                  <i className="ri-arrow-right-line text-primary-500"></i>
                </a>
                <div className="pb-2 pl-3">
                  {l.children.map((c) =>
                    c.to ? (
                      <Link
                        key={c.label}
                        to={c.to}
                        onClick={() => setOpen(false)}
                        className="flex w-full cursor-pointer items-center gap-2 py-2.5 font-label text-[12.5px] tracking-[0.1em] text-background-50/60"
                      >
                        <i className="ri-corner-down-right-line text-[12px] text-primary-500"></i>
                        {c.label}
                      </Link>
                    ) : (
                      <a
                        key={c.label}
                        href={`#${c.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          if (c.id) goToSection(c.id);
                        }}
                        className="flex w-full cursor-pointer items-center gap-2 py-2.5 font-label text-[12.5px] tracking-[0.1em] text-background-50/60"
                      >
                        <i className="ri-corner-down-right-line text-[12px] text-primary-500"></i>
                        {c.label}
                      </a>
                    ),
                  )}
                </div>
              </div>
            ) : l.to ? (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="flex w-full cursor-pointer items-center justify-between border-b border-background-50/10 py-3 font-label text-[14px] tracking-[0.12em] text-background-50/80"
              >
                {l.label}
                <i className="ri-arrow-right-line text-primary-500"></i>
              </Link>
            ) : (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  if (l.id) goToSection(l.id);
                }}
                className="flex w-full cursor-pointer items-center justify-between border-b border-background-50/10 py-3 font-label text-[14px] tracking-[0.12em] text-background-50/80"
              >
                {l.label}
                <i className="ri-arrow-right-line text-primary-500"></i>
              </a>
            ),
          )}
          <div className="mt-4 flex flex-col gap-2.5 sm:hidden">
            <a
              href={business.phoneHref}
              className="flex items-center justify-center gap-2 bg-background-50 py-3 font-label text-[14px] tracking-[0.1em] text-foreground-950"
            >
              <i className="ri-phone-fill text-primary-500"></i>
              {business.phoneDisplay}
            </a>
            <a
              href="#estimate"
              onClick={(e) => {
                e.preventDefault();
                goToSection("estimate");
              }}
              className="cursor-pointer bg-primary-500 py-3 text-center font-label text-[14px] tracking-[0.1em] text-background-50"
            >
              Request Estimate
            </a>
          </div>
        </div>
      )}
    </header>
  );
}