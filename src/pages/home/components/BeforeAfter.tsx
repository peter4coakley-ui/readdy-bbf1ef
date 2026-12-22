import { photos } from "@/data/business";
import CompareSlider, { type CompareMedia } from "./CompareSlider";

type Pair = {
  n: string;
  title: string;
  note: string;
  before: CompareMedia;
  after: CompareMedia;
};

const pairs: Pair[] = [
  {
    n: "01",
    title: "Outdoor condenser, side yard",
    note: "The video is the unit getting cleaned. The photo is where it ended up.",
    before: {
      kind: "video",
      src: photos.compareVideoBefore,
      alt: "Video of the original outdoor condenser at a New Jersey property before B.O. Mechanical worked on it",
    },
    after: {
      kind: "image",
      src: photos.compareAfterOne,
      alt: "The outdoor condenser set on its pad against the siding after the B.O. Mechanical install",
    },
  },
  {
    n: "02",
    title: "Line set and unit work",
    note: "Same job, before and after. Drag the handle across to see the difference.",
    before: {
      kind: "image",
      src: photos.compareBeforeTwo,
      alt: "B.O. Mechanical job before the work started, showing the equipment at a New Jersey property",
    },
    after: {
      kind: "image",
      src: photos.compareAfterTwo,
      alt: "The same B.O. Mechanical job after the work was completed",
    },
  },
];

export default function BeforeAfter() {
  return (
    <section id="before-after" className="scroll-mt-[88px] bg-background-50">
      <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">
        <div className="flex flex-col gap-6 border-b border-foreground-950/10 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="font-label flex items-center gap-3 text-[11px] text-primary-600">
              <span className="h-px w-8 bg-primary-500"></span> Before &amp; after
            </div>
            <h2 className="font-display mt-4 max-w-[700px] text-[38px] leading-[0.94] text-foreground-950 sm:text-[48px] lg:text-[58px]">
              The same job, <span className="text-primary-600">both ends of it.</span>
            </h2>
          </div>
          <p className="max-w-[330px] text-[14.5px] leading-relaxed text-foreground-700">
            Drag the handle on either photo. Both sides are B.O. Mechanical work, photographed on site.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:gap-10 lg:grid-cols-2">
          {pairs.map((p) => (
            <article key={p.n}>
              <CompareSlider
                before={p.before}
                after={p.after}
                className="aspect-square w-full sm:aspect-[4/3]"
              />
              <div className="mt-4 flex items-baseline gap-3 border-t border-foreground-950/10 pt-3">
                <span className="font-display text-[13px] text-foreground-400">{p.n}</span>
                <h3 className="font-display text-[19px] leading-tight text-foreground-950 md:text-[22px]">
                  {p.title}
                </h3>
              </div>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-foreground-700">{p.note}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-foreground-950/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-label flex items-center gap-2 text-[10.5px] tracking-[0.14em] text-foreground-500">
            <i className="ri-drag-move-2-line text-[15px] text-primary-600"></i>
            Drag, tap or use the arrow keys to compare
          </p>
          <a
            href="#estimate"
            className="inline-flex w-fit cursor-pointer items-center gap-2 whitespace-nowrap bg-foreground-950 px-5 py-3 font-label text-[12.5px] tracking-[0.12em] text-background-50 transition-colors hover:bg-primary-500"
          >
            Get an estimate <i className="ri-arrow-right-line"></i>
          </a>
        </div>
      </div>
    </section>
  );
}