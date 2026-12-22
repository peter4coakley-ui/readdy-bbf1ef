import type { ReactNode } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import SiteHeader from "@/components/feature/SiteHeader";
import SiteFooter from "@/components/feature/SiteFooter";
import { CookieNotice, StickyCall } from "@/components/feature/SiteOverlays";
import { business } from "@/data/business";
import { changeoutPost, commercialPost, ductlessPost, heatPumpPost, postUrl, noHeatPost, tuneUpPost, type BlogPost } from "@/data/blog";
import usePageMeta from "@/hooks/usePageMeta";
import ChangeoutPostBody from "@/pages/blog/post/components/ChangeoutPostBody";
import HeatPumpPostBody from "@/pages/blog/post/components/HeatPumpPostBody";
import CommercialPostBody from "@/pages/blog/post/components/CommercialPostBody";
import DuctlessPostBody from "@/pages/blog/post/components/DuctlessPostBody";
import NoHeatPostBody from "@/pages/blog/post/components/NoHeatPostBody";
import TuneUpPostBody from "@/pages/blog/post/components/TuneUpPostBody";

type TocItem = { id: string; label: string };

type PostEntry = {
  post: BlogPost;
  body: ReactNode;
  toc: TocItem[];
  icon: string;
};

const commercialToc: TocItem[] = [
  { id: "what-counts", label: "What counts as rooftop HVAC" },
  { id: "service-call", label: "How a service call differs" },
  { id: "repair-or-replace", label: "Repair or replace" },
  { id: "maintenance", label: "Why maintenance matters" },
  { id: "vrf-ductless", label: "VRF and ductless" },
  { id: "what-to-have-ready", label: "What to have ready" },
  { id: "service-area", label: "Where we work" },
];

const ductlessToc: TocItem[] = [
  { id: "install-parts", label: "What decides whether it lasts" },
  { id: "questions", label: "What to ask before you sign" },
  { id: "where-it-fits", label: "Where ductless fits" },
  { id: "when-not", label: "When it is not the answer" },
  { id: "process", label: "How a job runs" },
  { id: "faq", label: "FAQ" },
];

const changeoutToc: TocItem[] = [
  { id: "repair-or-replace", label: "Repair or replace" },
  { id: "step-1", label: "Step 1: the call" },
  { id: "step-2", label: "Step 2: diagnosis" },
  { id: "step-3", label: "Step 3: removal and install" },
  { id: "step-4", label: "Step 4: running and testing" },
  { id: "ductless", label: "Homes without ductwork" },
  { id: "service-area", label: "Where we work" },
  { id: "estimate", label: "Getting an estimate" },
];

const noHeatToc: TocItem[] = [
  { id: "checks", label: "The four safe checks" },
  { id: "gas", label: "If you smell gas" },
  { id: "technician", label: "When it is a technician's job" },
  { id: "service-call", label: "What a service call involves" },
  { id: "what-to-tell", label: "What to tell Billy" },
  { id: "repair-replace", label: "Repair or replace" },
  { id: "ductless", label: "Homes without ductwork" },
  { id: "service-area", label: "Where we work" },
  { id: "faq", label: "Questions that come up" },
];

const heatPumpToc: TocItem[] = [
  { id: "what-differs", label: "What actually differs" },
  { id: "where-each-fits", label: "Where each one fits" },
  { id: "backup-heat", label: "What backup heat means" },
  { id: "what-to-check", label: "What to check first" },
  { id: "on-site", label: "What the visit looks like" },
  { id: "service-area", label: "Where we work" },
  { id: "faq", label: "Questions that come up" },
];

const tuneUpToc: TocItem[] = [
  { id: "what-gets-checked", label: "What gets checked" },
  { id: "not-a-repair", label: "What a tune-up is not" },
  { id: "when-to-schedule", label: "When to schedule one" },
  { id: "cost-and-scope", label: "Cost and scope" },
  { id: "repair-or-replace", label: "Repair or replacement" },
  { id: "who-shows-up", label: "Who shows up" },
  { id: "service-area", label: "Where we work" },
];

const entries: Record<string, PostEntry> = {
  [heatPumpPost.slug]: {
    post: heatPumpPost,
    body: <HeatPumpPostBody />,
    toc: heatPumpToc,
    icon: "ri-temp-hot-line",
  },
  [tuneUpPost.slug]: {
    post: tuneUpPost,
    body: <TuneUpPostBody />,
    toc: tuneUpToc,
    icon: "ri-calendar-check-line",
  },
  [commercialPost.slug]: {
    post: commercialPost,
    body: <CommercialPostBody />,
    toc: commercialToc,
    icon: "ri-building-2-line",
  },
  [ductlessPost.slug]: {
    post: ductlessPost,
    body: <DuctlessPostBody />,
    toc: ductlessToc,
    icon: "ri-temp-cold-line",
  },
  [changeoutPost.slug]: {
    post: changeoutPost,
    body: <ChangeoutPostBody />,
    toc: changeoutToc,
    icon: "ri-tools-line",
  },
  [noHeatPost.slug]: {
    post: noHeatPost,
    body: <NoHeatPostBody />,
    toc: noHeatToc,
    icon: "ri-fire-line",
  },
};

const buildSchema = (post: BlogPost) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.h1,
  description: post.metaDescription,
  datePublished: post.date,
  dateModified: post.date,
  author: {
    "@type": "Organization",
    name: "B.O. Mechanical",
    url: "https://bomechanical.com/",
  },
  publisher: {
    "@type": "Organization",
    name: "B.O. Mechanical",
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": postUrl(post.slug),
  },
  image: [post.image.src],
});

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const entry = slug ? entries[slug] : undefined;

  usePageMeta({
    title: entry ? entry.post.metaTitle : "HVAC Notes | B.O. Mechanical, New Jersey",
    description: entry
      ? entry.post.metaDescription
      : "Plain notes from the field on HVAC installation, repair and maintenance in New Jersey, written by B.O. Mechanical.",
    canonical: entry ? postUrl(entry.post.slug) : "https://bomechanical.com/blog",
  });

  const goToEstimate = () => {
    navigate("/");
    window.setTimeout(() => {
      document.getElementById("estimate")?.scrollIntoView({ behavior: "smooth" });
    }, 320);
  };

  if (!entry) {
    return (
      <div className="min-h-screen bg-background-50">
        <SiteHeader />
        <main className="mx-auto max-w-[1440px] px-4 pb-24 pt-[140px] md:px-8">
          <div className="font-label flex items-center gap-3 text-[11px] text-primary-600">
            <span className="h-px w-8 bg-primary-500"></span> Blog
          </div>
          <h1 className="font-display mt-4 text-[38px] leading-[0.94] text-foreground-950 md:text-[52px]">
            That post is not here.
          </h1>
          <p className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-foreground-700">
            The link may be out of date. Everything published so far is on the blog index.
          </p>
          <Link
            to="/blog"
            className="mt-8 inline-flex items-center gap-2 bg-primary-500 px-5 py-3 font-label text-[12.5px] tracking-[0.12em] text-background-50 transition-colors hover:bg-primary-600"
          >
            Back to the blog <i className="ri-arrow-right-line"></i>
          </Link>
        </main>
        <SiteFooter />
      </div>
    );
  }

  const { post, body, toc, icon } = entry;

  return (
    <div className="min-h-screen bg-background-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSchema(post)) }}
      />
      <SiteHeader />

      <header className="border-b border-foreground-950/10 bg-background-100">
        <div className="mx-auto max-w-[1440px] px-4 pb-12 pt-[104px] md:px-8 md:pb-16 md:pt-[132px]">
          <nav className="flex flex-wrap items-center gap-2 font-label text-[10.5px] tracking-[0.14em] text-foreground-500">
            <Link to="/" className="hover:text-foreground-950">Home</Link>
            <span className="text-foreground-300">/</span>
            <Link to="/blog" className="hover:text-foreground-950">Blog</Link>
            <span className="text-foreground-300">/</span>
            <span className="text-foreground-800">{post.category}</span>
          </nav>

          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 font-label text-[10.5px] tracking-[0.16em] text-foreground-500">
            <span className="flex items-center gap-2 text-primary-600">
              <i className={`${icon} text-[14px]`}></i> {post.category}
            </span>
            <span className="hidden h-3 w-px bg-foreground-950/15 sm:block"></span>
            <span>{post.dateLabel}</span>
            <span className="hidden h-3 w-px bg-foreground-950/15 sm:block"></span>
            <span>B.O. Mechanical</span>
          </div>

          <h1 className="font-display mt-5 max-w-[1000px] text-[34px] leading-[0.98] text-foreground-950 sm:text-[44px] lg:text-[55px]">
            {post.h1}
          </h1>

          <p className="mt-6 max-w-[720px] text-[15px] leading-[1.75] text-foreground-700 md:text-[16px]">
            {post.excerpt}
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 py-14 md:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            {body}

            <div className="mt-12 border-t border-foreground-950/10 pt-6">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 font-label text-[11.5px] tracking-[0.14em] text-foreground-700 transition-colors hover:text-primary-600"
              >
                <i className="ri-arrow-left-line text-primary-600"></i> All posts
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
                  Billy answers the phone, looks at the job and does the work. Call or text with the town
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