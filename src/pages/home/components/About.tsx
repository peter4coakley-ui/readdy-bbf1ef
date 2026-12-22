import { business, photos } from "@/data/business";

const coverGrip = {
  href: "https://covergrip.com/?ref=yxjusojy&utm_source=ig&utm_medium=social&utm_content=link_in_bio",
  image:
    "https://storage.helloreaddy.io/project_files/7cf8df63-fe20-486e-9919-fbb06574f474/596f70ba-ead6-4efa-942f-d97356cd2286_compressed_CoverGrip-Safety-Drop-Cloth-Folded-Product.webp",
};

export default function About() {
  return (
    <section id="about" className="scroll-mt-[88px] bg-background-50">
      <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">
        <div className="grid grid-cols-1 gap-px bg-foreground-950/10 lg:grid-cols-12">
          <div className="relative flex flex-col justify-center gap-7 bg-background-50 px-6 py-14 lg:col-span-5">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 30%, oklch(var(--primary-500) / 0.14), transparent 64%)",
              }}
            ></div>

            <figure className="relative">
              <div className="relative w-full overflow-hidden border border-foreground-950/10 bg-background-100">
                <div className="aspect-[4/5] w-full">
                  <img
                    src={photos.rooftop}
                    alt="Billy of B.O. Mechanical standing on a commercial rooftop beside a Mitsubishi VRF condenser"
                    title="Billy, owner of B.O. Mechanical, on a rooftop job"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-foreground-950/85 via-foreground-950/30 to-transparent"></div>
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                  <div>
                    <div className="font-label text-[9px] tracking-[0.2em] text-background-200">
                      Owner &amp; mechanic
                    </div>
                    <div className="font-display mt-1 text-[19px] leading-tight text-background-50">
                      Blagojce &ldquo;Billy&rdquo;
                    </div>
                  </div>
                  <span className="font-label whitespace-nowrap border border-background-50/35 px-2 py-1 text-[8.5px] tracking-[0.14em] text-background-100">
                    24 years in
                  </span>
                </figcaption>
              </div>
              <div className="mt-4 flex items-center gap-4">
                <img
                  src={business.logo}
                  alt="B.O. Mechanical skull emblem with pipe wrench and hammer"
                  title="B.O. Mechanical logo"
                  className="h-14 w-14 shrink-0 object-contain"
                />
                <div className="font-label flex flex-col gap-1 text-[10px] tracking-[0.2em] text-foreground-500">
                  <span>Commercial &amp; Residential HVAC</span>
                  <span className="text-foreground-400">{business.serviceArea}</span>
                </div>
              </div>
            </figure>
          </div>

          <div className="bg-background-100 p-7 md:p-12 lg:col-span-7">
            <div className="font-label flex items-center gap-3 text-[11px] text-primary-600">
              <span className="h-px w-8 bg-primary-500"></span> Who you're calling
            </div>
            <h2 className="font-display mt-4 text-[38px] leading-[0.94] text-foreground-950 sm:text-[46px]">
              One mechanic. <span className="text-primary-600">His name is on the work.</span>
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-foreground-700">
              <p>
                B.O. Mechanical is Billy &mdash; a New Jersey HVAC mechanic working both sides of the trade:
                commercial buildings and residential homes. The same person who answers the phone is the one
                who shows up, diagnoses the system and finishes the job.
              </p>
              <p>
                He started at 16 and never left the trade. Twenty-four years later he has worked for a long
                list of different companies, learned the equipment from the ground up, and spent eight of
                those years as a project manager &mdash; running crews and jobs instead of holding the wrench.
              </p>
              <p>
                His son is what pushed him to go out on his own. B.O. Mechanical is the result: the same
                hard-won trade knowledge, now with his own name on the work and something to hand down.
              </p>
              <p>
                The work ranges from rooftop commercial equipment and VRF systems to ductless mini-splits and
                full residential changeouts. Installs, repairs and the maintenance that keeps equipment from
                quitting at the worst possible time &mdash; across North, Central and South Jersey. Follow the
                jobs on Instagram at{" "}
                <a
                  href={business.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary-600 underline decoration-primary-500/40 underline-offset-4 hover:decoration-primary-500"
                >
                  @b.o.mechanical
                </a>
                .
              </p>
            </div>

            <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-foreground-950/10 pt-6 sm:grid-cols-2">
              {[
                { k: "Owner", v: business.owner },
                { k: "In the trade", v: "Since he was 16 \u2014 24 years" },
                { k: "Before this", v: "8 years as a project manager" },
                { k: "Trade", v: "Heating, cooling & refrigeration equipment" },
                { k: "Property types", v: "Commercial & residential" },
                { k: "Coverage", v: business.serviceArea },
              ].map((f) => (
                <div key={f.k} className="flex items-start gap-2.5">
                  <i className="ri-checkbox-blank-circle-fill mt-1.5 text-[6px] text-primary-500"></i>
                  <div>
                    <dt className="font-label text-[10px] tracking-[0.14em] text-foreground-500">{f.k}</dt>
                    <dd className="mt-1 text-[14px] font-medium text-foreground-900">{f.v}</dd>
                  </div>
                </div>
              ))}
            </dl>

            <a
              href={coverGrip.href}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="group mt-7 flex cursor-pointer items-center gap-4 border border-foreground-950/10 bg-background-50 p-3.5 transition-colors duration-300 hover:border-primary-500"
            >
              <span className="flex h-[64px] w-[54px] shrink-0 items-center justify-center bg-background-100 p-1">
                <img
                  src={coverGrip.image}
                  alt="CoverGrip Safety Drop Cloth folded, showing the rubberized grip backing"
                  title="CoverGrip Safety Drop Cloth"
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="font-label block text-[9px] tracking-[0.18em] text-foreground-500">
                  In the van
                </span>
                <span className="font-display mt-1 block text-[16px] leading-tight text-foreground-950 transition-colors duration-300 group-hover:text-primary-600">
                  CoverGrip Safety Drop Cloth
                </span>
                <span className="mt-1 block text-[12px] leading-relaxed text-foreground-600">
                  Non-slip canvas cloths &mdash; rubberized dots hold them on wood, tile and stairs.
                </span>
                <span className="font-label mt-1.5 block text-[8.5px] tracking-[0.14em] text-foreground-400">
                  Referral link
                </span>
              </span>
              <i className="ri-arrow-right-up-line shrink-0 text-[15px] text-foreground-400 transition-colors duration-300 group-hover:text-primary-600"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}