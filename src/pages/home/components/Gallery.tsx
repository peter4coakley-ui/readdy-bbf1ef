import { business, photos } from "@/data/business";

const shots = [
  {
    src: photos.work01,
    alt: "B.O. Mechanical HVAC work on a New Jersey property",
    span: "lg:col-span-2",
  },
  { src: photos.work02, alt: "HVAC equipment installed by B.O. Mechanical", span: "lg:col-span-2" },
  {
    src: photos.work05,
    alt: "B.O. Mechanical HVAC equipment during a job in New Jersey",
    span: "",
  },
  {
    src: photos.work06,
    alt: "Copper line set being bent by hand during a B.O. Mechanical installation",
    span: "",
  },
  {
    src: photos.work07,
    alt: "Armstrong Air outdoor condenser set on a pad beside a New Jersey home, with a standby generator alongside",
    span: "col-span-2",
  },
];

export default function Gallery() {
  return (
    <section id="work" className="scroll-mt-[88px] bg-foreground-950">
      <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="font-label flex items-center gap-3 text-[11px] text-primary-500">
              <span className="h-px w-8 bg-primary-500"></span> The work
            </div>
            <h2 className="font-display mt-4 max-w-[640px] text-[38px] leading-[0.94] text-background-50 sm:text-[48px] lg:text-[58px]">
              Rooftops, basements, side yards. <span className="text-primary-500">Real jobs, not stock photos.</span>
            </h2>
          </div>
          <a
            href={business.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 whitespace-nowrap border border-background-50/25 px-5 py-3 font-label text-[12.5px] tracking-[0.12em] text-background-50 transition-colors hover:border-primary-500 hover:text-primary-400"
          >
            <i className="ri-instagram-line text-base"></i> More on Instagram
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-2 md:gap-3 lg:grid-cols-4 lg:grid-rows-2">
          <div className="relative col-span-2 overflow-hidden bg-foreground-900 lg:row-span-2">
            <video
              src={photos.video}
              autoPlay
              muted
              loop
              playsInline
              aria-label="B.O. Mechanical HVAC work video"
              className="h-full min-h-[240px] w-full object-cover md:min-h-[420px]"
            ></video>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center bg-primary-500">
                <i className="ri-play-fill text-[11px] text-background-50"></i>
              </span>
              <span className="font-label text-[10px] tracking-[0.12em] text-background-50/80">
                On the job
              </span>
            </div>
          </div>

          {shots.map((s) => (
            <figure
              key={s.src}
              className={`group relative aspect-square overflow-hidden bg-foreground-900 lg:aspect-auto lg:min-h-[160px] ${s.span}`}
            >
              <img
                src={s.src}
                alt={s.alt}
                title="B.O. Mechanical HVAC work in New Jersey"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
            </figure>
          ))}
        </div>

        <p className="mt-6 max-w-[700px] text-[12.5px] leading-relaxed text-background-50/40">
          Photos and video from B.O. Mechanical job sites. Every install and repair shown was completed by
          B.O. Mechanical.
        </p>
      </div>
    </section>
  );
}