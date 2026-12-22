import { useState } from "react";

export type CompareMedia = {
  kind: "image" | "video";
  src: string;
  alt: string;
};

type CompareSliderProps = {
  before: CompareMedia;
  after: CompareMedia;
  className?: string;
};

export default function CompareSlider({ before, after, className = "" }: CompareSliderProps) {
  const [pos, setPos] = useState(52);

  return (
    <div
      className={`group relative overflow-hidden bg-foreground-900 ${className}`}
      style={{ cursor: "ew-resize" }}
    >
      <img
        src={after.src}
        alt={after.alt}
        title="B.O. Mechanical work in New Jersey — after"
        className="h-full w-full object-cover object-top"
      />

      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {before.kind === "video" ? (
          <video
            src={before.src}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={before.alt}
            className="h-full w-full object-cover object-top"
          ></video>
        ) : (
          <img
            src={before.src}
            alt={before.alt}
            title="B.O. Mechanical work in New Jersey — before"
            className="h-full w-full object-cover object-top"
          />
        )}
      </div>

      <span className="font-label pointer-events-none absolute left-3 top-3 z-10 bg-foreground-950/80 px-2.5 py-1 text-[9.5px] tracking-[0.16em] text-background-50">
        Before
      </span>
      <span className="font-label pointer-events-none absolute right-3 top-3 z-10 bg-primary-500 px-2.5 py-1 text-[9.5px] tracking-[0.16em] text-background-50">
        After
      </span>

      <div
        className="pointer-events-none absolute bottom-0 top-0 z-10 w-px bg-background-50"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-background-50 text-foreground-950 shadow-[0_6px_20px_-6px_rgba(0,0,0,0.6)]">
          <i className="ri-arrow-left-right-line text-[15px]"></i>
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Drag to compare before and after"
        className="absolute inset-0 z-20 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0 focus:outline-none"
      />
    </div>
  );
}