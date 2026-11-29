import { Sparkles } from "lucide-react";
import { AcademicLearningTrail } from "./AcademicLearningTrail";

export function AcademicSection() {
  return (
    <section
      id="academic"
      aria-labelledby="academic-title"
      className="relative isolate w-full overflow-hidden bg-[#e9f3fb] px-5 py-16 text-brand-ink sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-[5.5vw]"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 180 100"
        className="pointer-events-none absolute -right-6 top-2 -z-10 w-40 rotate-12 text-white/90 sm:w-64"
      >
        <path
          d="M-10 65Q42 0 82 44T185 14M-10 84Q42 19 82 63T185 33"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      <div className="relative mb-8 grid items-end gap-5 lg:mb-12 lg:grid-cols-[1.25fr_.75fr] lg:gap-10">
        <div>
          <p className="mb-4 flex items-center gap-2 text-xs font-black tracking-[.14em] text-[#356a82]">
            <Sparkles size={17} aria-hidden="true" /> GROWING, DAY BY DAY
          </p>
          <h2
            id="academic-title"
            className="max-w-[850px] font-display text-[clamp(2.65rem,5.3vw,5rem)] font-extrabold leading-[1.03] tracking-[-.045em]"
          >
            Small steps.
            <br />
            <span className="relative inline-block text-[#c8510a]">
              Big little wins.
              <svg
                aria-hidden="true"
                viewBox="0 0 360 16"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -bottom-2 left-0 h-3 w-full text-[#b8d437]"
              >
                <path
                  d="M4 11Q94 0 178 8T356 5"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>
          </h2>
        </div>
        <p className="max-w-lg text-base leading-relaxed text-[#435b69] sm:text-lg lg:pb-1 lg:justify-self-end">
          See progress, teacher feedback and the week ahead in one place. Find
          little moments worth celebrating and helpful starting points for your
          next family conversation.
        </p>
      </div>
      <AcademicLearningTrail />
    </section>
  );
}
