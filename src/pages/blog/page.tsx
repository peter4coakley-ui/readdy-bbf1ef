import { Link, useNavigate } from "react-router-dom";
import SiteHeader from "@/components/feature/SiteHeader";
import SiteFooter from "@/components/feature/SiteFooter";
import { CookieNotice, StickyCall } from "@/components/feature/SiteOverlays";
import { business } from "@/data/business";
import { posts } from "@/data/blog";
import usePageMeta from "@/hooks/usePageMeta";
import PostCard from "@/pages/blog/components/PostCard";

export default function BlogIndex() {
  const navigate = useNavigate();

  usePageMeta({
    title: "HVAC Notes | B.O. Mechanical, New Jersey",
    description:
      "Plain notes from the field on HVAC installation, repair and maintenance in New Jersey, written by B.O. Mechanical.",
    canonical: "https://bomechanical.com/blog",
  });

  const goToEstimate = () => {
    navigate("/");
    window.setTimeout(() => {
      document.getElementById("estimate")?.scrollIntoView({ behavior: "smooth" });
    }, 320);
  };

  return (
    <div className="min-h-screen bg-background-50">
      <SiteHeader />

      <header className="border-b border-foreground-950/10 bg-background-100">
        <div className="mx-auto max-w-[1440px] px-4 pb-12 pt-[104px] md:px-8 md:pb-16 md:pt-[132px]">
          <nav className="flex items-center gap-2 font-label text-[10.5px] tracking-[0.14em] text-foreground-500">
            <Link to="/" className="hover:text-foreground-950">
              Home
            </Link>
            <span className="text-foreground-300">/</span>
            <span className="text-foreground-800">Blog</span>
          </nav>
          <div className="mt-7 font-label flex items-center gap-3 text-[11px] text-primary-600">
            <span className="h-px w-8 bg-primary-500"></span> Notes from the field
          </div>
          <h1 className="font-display mt-4 max-w-[820px] text-[38px] leading-[0.94] text-foreground-950 sm:text-[48px] lg:text-[58px]">
            What actually goes into the work.
          </h1>
          <p className="mt-5 max-w-[620px] text-[15px] leading-[1.75] text-foreground-700 md:text-[16px]">
            Short, plain writing about installation, repair and maintenance in New Jersey. No sales
            pitches, no filler: what gets done, why it matters and what to look at before you commit to a
            job.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 py-14 md:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <div className="flex items-baseline justify-between border-b border-foreground-950/10 pb-4">
              <h2 className="font-display text-[20px] leading-none text-foreground-950">All posts</h2>
              <span className="font-label text-[10.5px] tracking-[0.16em] text-foreground-500">
                {posts.length} {posts.length === 1 ? "post" : "posts"}
              </span>
            </div>

            <div className="mt-6 space-y-5">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>

            <p className="mt-8 max-w-[620px] text-[13.5px] leading-relaxed text-foreground-600">
              New posts get added here as jobs raise questions worth writing down. If something on your
              own system is not covered, that is usually a better phone call than a search.
            </p>
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-[104px]">
              <div className="border border-foreground-950/10 bg-background-100/60 p-6">
                <div className="font-label text-[10px] tracking-[0.18em] text-foreground-500">
                  Who writes this
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <img
                    src={business.logo}
                    alt="B.O. Mechanical emblem"
                    title="B.O. Mechanical logo"
                    className="h-12 w-12 shrink-0 object-contain"
                  />
                  <div>
                    <div className="font-display text-[18px] leading-none text-foreground-950">
                      B.O. Mechanical
                    </div>
                    <div className="font-label mt-1.5 text-[9.5px] text-foreground-500">
                      Commercial &amp; Residential HVAC
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-[13.5px] leading-relaxed text-foreground-700">
                  Written by the mechanic doing the work, for homes and commercial buildings across{" "}
                  {business.serviceArea}.
                </p>
                <ul className="mt-4 space-y-2 text-[13px] text-foreground-600">
                  {["Commercial HVAC", "Residential HVAC", "Ductless mini-splits", "Repair & maintenance"].map(
                    (item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <i className="ri-checkbox-blank-circle-fill text-[5px] text-primary-500"></i>
                        {item}
                      </li>
                    ),
                  )}
                </ul>
              </div>

              <div className="mt-4 bg-foreground-950 p-6">
                <div className="font-label text-[10px] tracking-[0.18em] text-primary-500">
                  Talk to Billy
                </div>
                <p className="mt-3 text-[13.5px] leading-relaxed text-background-50/60">
                  Call or text with the town, the property type and what the system is doing.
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