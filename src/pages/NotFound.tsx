import { Link } from "react-router-dom";
import SiteHeader from "@/components/feature/SiteHeader";
import SiteFooter from "@/components/feature/SiteFooter";
import { StickyCall } from "@/components/feature/SiteOverlays";
import { business } from "@/data/business";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background-50">
      <SiteHeader />
      <main className="mx-auto flex max-w-[1440px] flex-col items-start px-4 pb-24 pt-[140px] md:px-8 md:pt-[180px]">
        <div className="font-label flex items-center gap-3 text-[11px] text-primary-600">
          <span className="h-px w-8 bg-primary-500"></span> Page not found
        </div>
        <h1 className="font-display mt-4 max-w-[720px] text-[52px] leading-[0.94] text-foreground-950 sm:text-[72px]">
          That page isn't here.
        </h1>
        <p className="mt-5 max-w-[440px] text-[15px] leading-relaxed text-foreground-700">
          The link may be old or mistyped. Head back to the homepage, or call Billy directly.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap bg-primary-500 px-6 py-3.5 font-label text-[13px] tracking-[0.12em] text-background-50 transition-colors hover:bg-primary-600"
          >
            Back to home <i className="ri-arrow-right-line"></i>
          </Link>
          <a
            href={business.phoneHref}
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap border border-foreground-950/20 px-6 py-3.5 font-label text-[13px] tracking-[0.12em] text-foreground-950 transition-colors hover:border-foreground-950"
          >
            <i className="ri-phone-fill text-primary-600"></i> {business.phoneDisplay}
          </a>
        </div>
      </main>
      <SiteFooter />
      <div className="h-[52px] lg:hidden"></div>
      <StickyCall />
    </div>
  );
}