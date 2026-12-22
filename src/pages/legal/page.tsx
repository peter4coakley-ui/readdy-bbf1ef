import SiteHeader from "@/components/feature/SiteHeader";
import SiteFooter from "@/components/feature/SiteFooter";
import { CookieNotice, StickyCall } from "@/components/feature/SiteOverlays";
import { business } from "@/data/business";

type Block = { heading: string; paragraphs?: string[]; bullets?: string[] };

type LegalKind = "privacy" | "terms" | "cookies";

const content: Record<
  LegalKind,
  { label: string; title: string; intro: string; updated: string; blocks: Block[] }
> = {
  privacy: {
    label: "Privacy Policy",
    title: "Privacy Policy",
    intro:
      "This policy explains what information B.O. Mechanical collects through this website, why it is collected, and how it is handled.",
    updated: "November 2026",
    blocks: [
      {
        heading: "Information we collect",
        paragraphs: [
          "We only collect information you choose to send us. When you submit the estimate request form, we receive the details you enter: your name, phone number, email address, town, property type, the service you selected, and any message you write.",
          "Standard technical information may be generated automatically by our website host when a page is requested, such as browser type or approximate region, for the purpose of keeping the site running and secure.",
        ],
      },
      {
        heading: "Why we collect it",
        bullets: [
          "To respond to your enquiry and discuss the job you described.",
          "To arrange a visit, estimate, repair, installation or maintenance appointment.",
          "To keep a record of work discussed or completed for that property.",
        ],
      },
      {
        heading: "Form submissions",
        paragraphs: [
          "The estimate form is processed by the form service included with the platform this website is built on. Submission data is transmitted to that service and made available to B.O. Mechanical. We do not sell or rent your details to anyone.",
        ],
      },
      {
        heading: "Cookies and local storage",
        paragraphs: [
          "This site does not run advertising or cross-site tracking cookies. It stores one item in your browser's local storage so the cookie notice is not shown on every page load. Details are set out in our Cookie Notice.",
        ],
      },
      {
        heading: "How long we keep it",
        paragraphs: [
          "Enquiry details are kept for as long as needed to respond to the request and to keep a record of any work carried out. You can ask us to delete an enquiry at any time.",
        ],
      },
      {
        heading: "Your choices",
        paragraphs: [
          "You can ask what information we hold about you, ask for it to be corrected, or ask for it to be deleted. Contact us using the phone number below and we will deal with the request.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          `B.O. Mechanical \u2014 ${business.phoneDisplay} (call or text). Serving ${business.serviceArea}.`,
        ],
      },
    ],
  },
  terms: {
    label: "Terms of Service",
    title: "Terms of Service",
    intro:
      "These terms apply to your use of the B.O. Mechanical website and to enquiries submitted through it.",
    updated: "November 2026",
    blocks: [
      {
        heading: "About this website",
        paragraphs: [
          "This website provides information about the commercial and residential HVAC services offered by B.O. Mechanical in New Jersey. It is an informational site, not an online store, and no payment is taken here.",
        ],
      },
      {
        heading: "Estimates and enquiries",
        paragraphs: [
          "Sending the estimate form is a request for contact, not a confirmed booking. Any scope, price or timeline discussed before the equipment has been inspected is provisional. Work is only scheduled once you and B.O. Mechanical have agreed on the job.",
        ],
      },
      {
        heading: "Website content",
        paragraphs: [
          "Photographs and video on this site show work carried out by B.O. Mechanical. They illustrate the type of work performed and are not a promise that an identical result applies to your system, building or property.",
        ],
      },
      {
        heading: "Acceptable use",
        bullets: [
          "Do not submit false details or another person's information through the form.",
          "Do not attempt to interfere with the operation or security of the site.",
          "Do not copy site content or media for commercial use without permission.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "The B.O. Mechanical name, emblem and site content are the property of B.O. Mechanical. All rights are reserved.",
        ],
      },
      {
        heading: "Liability",
        paragraphs: [
          "The website is provided as-is. To the extent permitted by law, B.O. Mechanical is not liable for decisions made solely on the basis of website content. Technical work is governed by the terms agreed for that job.",
        ],
      },
      {
        heading: "Governing law",
        paragraphs: ["These terms are governed by the laws of the State of New Jersey, United States."],
      },
      {
        heading: "Questions",
        paragraphs: [`Call or text B.O. Mechanical on ${business.phoneDisplay}.`],
      },
    ],
  },
  cookies: {
    label: "Cookie Notice",
    title: "Cookie Notice",
    intro:
      "A short, plain explanation of the browser storage this website uses and what it is for.",
    updated: "November 2026",
    blocks: [
      {
        heading: "What this site stores",
        paragraphs: [
          "This website does not use advertising cookies, social media tracking pixels or cross-site analytics. It stores one entry in your browser's local storage, named \"bo-cookie-notice\", once you dismiss the notice on the site.",
        ],
      },
      {
        heading: "Why",
        paragraphs: [
          "The stored value simply prevents the cookie notice from reappearing on every page. It contains no personal information and is never sent to us or to anyone else.",
        ],
      },
      {
        heading: "Third-party content",
        paragraphs: [
          "The service area section embeds a Google Maps frame. When that frame loads, Google may set its own cookies and process data under its own policies. If you prefer to avoid this, you can browse the rest of the site without interacting with the map — or block third-party frames in your browser settings.",
        ],
      },
      {
        heading: "Removing stored data",
        paragraphs: [
          "You can clear this site's local storage at any time from your browser's privacy or site-data settings. Doing so will simply make the cookie notice appear again on your next visit.",
        ],
      },
      {
        heading: "Changes",
        paragraphs: [
          "If analytics or other tools are added to this site in future, this notice will be updated before those tools go live.",
        ],
      },
    ],
  },
};

export default function LegalPage({ kind }: { kind: LegalKind }) {
  const doc = content[kind];

  return (
    <div className="min-h-screen bg-background-50">
      <SiteHeader />
      <main className="mx-auto max-w-[1440px] px-4 pb-20 pt-[112px] md:px-8 md:pb-28 md:pt-[140px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="font-label flex items-center gap-3 text-[11px] text-primary-600">
              <span className="h-px w-8 bg-primary-500"></span> Legal
            </div>
            <h1 className="font-display mt-4 text-[42px] leading-[0.94] text-foreground-950 sm:text-[54px]">
              {doc.title}
            </h1>
            <p className="mt-4 max-w-[380px] text-[14.5px] leading-relaxed text-foreground-700">
              {doc.intro}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 border border-foreground-950/10 px-3.5 py-2 text-[11.5px] text-foreground-600">
              <i className="ri-calendar-line text-primary-600"></i> Last updated: {doc.updated}
            </div>
            <div className="mt-8 border-t border-foreground-950/10 pt-6 text-[13.5px] leading-relaxed text-foreground-700">
              <div className="flex items-center gap-3">
                <img
                  src={business.logo}
                  alt="B.O. Mechanical emblem"
                  title="B.O. Mechanical logo"
                  className="h-12 w-12 shrink-0 object-contain"
                />
                <div className="font-display text-[18px] text-foreground-950">B.O. Mechanical</div>
              </div>
              <a href={business.phoneHref} className="mt-2 block text-primary-600 hover:underline">
                {business.phoneDisplay}
              </a>
              <a
                href={business.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block hover:underline"
              >
                @b.o.mechanical
              </a>
              <div className="mt-1">{business.serviceArea}</div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="space-y-10">
              {doc.blocks.map((block) => (
                <section key={block.heading}>
                  <h2 className="font-display text-[24px] leading-tight text-foreground-950 md:text-[28px]">
                    {block.heading}
                  </h2>
                  {block.paragraphs?.map((p) => (
                    <p key={p} className="mt-3 max-w-[680px] text-[14.5px] leading-relaxed text-foreground-700">
                      {p}
                    </p>
                  ))}
                  {block.bullets && (
                    <ul className="mt-3 space-y-2">
                      {block.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-foreground-700">
                          <i className="ri-checkbox-blank-circle-fill mt-2 text-[5px] text-primary-500"></i>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
      <div className="h-[52px] lg:hidden"></div>
      <StickyCall />
      <CookieNotice />
    </div>
  );
}