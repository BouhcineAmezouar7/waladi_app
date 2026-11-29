import { ArrowDownRight } from "lucide-react";
import { services } from "@/data/landing";
import {
  SectionEyebrow,
  SectionTitle,
  sectionLeadClass,
} from "@/components/ui/SectionTypography";
import { ServiceCard } from "./services/ServiceCard";

export function ServicesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="relative isolate w-full overflow-hidden bg-[#fffdf8] px-5 py-20 sm:px-8 lg:px-12 lg:py-24 xl:px-16 2xl:px-20"
    >
      {/* Decorations stay behind the content, never over the text. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 -top-36 -z-10 size-[430px] rounded-full bg-[#fff0c4]/60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-40 -z-10 size-[360px] rounded-full bg-[#eaf6c5]/60"
      />
      <div className="mb-10 grid items-end gap-5 lg:mb-14 lg:grid-cols-[1.4fr_.6fr] lg:gap-12">
        <div>
          <SectionEyebrow className="mb-5 flex items-center gap-2 text-[#5b7518]">
            <span
              aria-hidden="true"
              className="inline-block size-2.5 rounded-full bg-[#a5c92c]"
            />
            MADE FOR EVERY SCHOOL DAY
          </SectionEyebrow>
          <SectionTitle
            id="features-title"
            className="max-w-[850px] text-[clamp(40px,5.2vw,76px)] leading-[1.04]"
          >
            Little moments.
            <br />
            <span className="relative inline-block text-[#e75d00]">
              Big peace of mind.
              <svg
                aria-hidden="true"
                viewBox="0 0 480 18"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -bottom-2 left-[2%] h-3 w-[96%] text-[#bbd733]"
              >
                <path
                  d="M5 12Q110 0 230 9T475 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </SectionTitle>
        </div>
        <div className="flex items-end gap-5 lg:justify-end">
          <p
            className={`${sectionLeadClass} max-w-[440px] text-base sm:text-lg`}
          >
            Follow the journey from the morning route to homework time through
            one warm, connected family experience.
          </p>
          <ArrowDownRight
            aria-hidden="true"
            className="hidden size-11 shrink-0 -rotate-12 text-[#df6800] lg:block"
            strokeWidth={1.6}
          />
        </div>
      </div>
      <div className="grid auto-rows-auto grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 xl:grid-cols-12 xl:gap-6">
        {services.map((service, index) => (
          <ServiceCard key={service.title} service={service} index={index} />
        ))}
      </div>
      <div className="mt-8 flex items-center justify-center gap-3 text-center text-sm font-bold text-brand-muted sm:mt-10">
        <span aria-hidden="true" className="text-lg text-[#e75d00]">
          ✦
        </span>
        One little app for the whole school day.
        <span aria-hidden="true" className="text-lg text-[#72990c]">
          ✦
        </span>
      </div>
    </section>
  );
}
