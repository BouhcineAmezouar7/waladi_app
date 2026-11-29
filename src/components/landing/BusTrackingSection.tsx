import {
  ArrowRight,
  BellRing,
  BusFront,
  ScanLine,
  ShieldCheck,
} from "lucide-react";
import { AppButton } from "@/components/ui/AppButton";
import { SectionTitle } from "@/components/ui/SectionTypography";
import { TransportJourney } from "./transport/TransportJourney";
import { SchoolDayStrip } from "./transport/SchoolDayStrip";

const benefits = [
  {
    icon: BusFront,
    title: "Know when to leave",
    text: "Live bus location and arrival estimates.",
    color: "bg-[#e5f2b4] text-[#426b16]",
  },
  {
    icon: ScanLine,
    title: "Every little milestone",
    text: "Confirmed boarding and drop-off events.",
    color: "bg-[#ffedbd] text-[#955000]",
  },
  {
    icon: BellRing,
    title: "A little heads-up",
    text: "Helpful notifications along the journey.",
    color: "bg-[#dbeffc] text-[#175f80]",
  },
];

export function BusTrackingSection() {
  return (
    <section
      id="parents"
      aria-labelledby="transport-title"
      className="relative isolate w-full overflow-hidden bg-[#fbf7f0] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 xl:px-20 xl:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-32 -z-10 size-96 rounded-full bg-[#ffedbd]/60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 -z-10 h-72 w-96 rotate-12 rounded-[45%_55%_62%_38%] bg-[#e4f2b5]/80"
      />
      <div className="mb-9 grid items-end gap-6 lg:mb-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#e8f3c6] px-4 py-2 text-xs font-black tracking-[.13em] text-[#486914]">
            <BusFront size={16} aria-hidden="true" /> SMART TRANSPORTATION
          </p>
          <SectionTitle
            id="transport-title"
            className="max-w-[780px] text-[clamp(40px,6vw,82px)] leading-[1.06] sm:text-[clamp(48px,5.7vw,82px)]"
          >
            Less waiting.
            <br />
            More{" "}
            <span className="relative inline-block">
              little moments.
              <svg
                aria-hidden="true"
                viewBox="0 0 320 17"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -bottom-2 left-0 h-3 w-full text-[#b1d32d]"
              >
                <path
                  d="M4 12Q140 -3 316 8M40 15Q160 8 275 13"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>
          </SectionTitle>
        </div>
        <div className="lg:pb-1">
          <p className="max-w-xl text-base leading-relaxed text-brand-muted sm:text-xl">
            No more waiting outside. Know when the school bus is approaching,
            follow its journey and receive updates when your child boards or
            leaves the bus.
          </p>
          <AppButton
            href="#contact"
            className="mt-6 w-full bg-[#c94c00] px-5 text-sm hover:bg-[#aa4000] sm:w-auto sm:px-7 sm:text-base"
          >
            Discover smart transportation <ArrowRight size={18} />
          </AppButton>
        </div>
      </div>
      <TransportJourney />
      <SchoolDayStrip />
      <div className="mt-8 grid gap-4 md:grid-cols-3 lg:mt-10 lg:gap-8">
        {benefits.map(({ icon: Icon, title, text, color }) => (
          <article
            key={title}
            className="flex items-start gap-4 rounded-3xl bg-white/65 p-4 sm:p-5"
          >
            <div
              className={`grid size-12 shrink-0 place-items-center rounded-2xl ${color}`}
            >
              <Icon size={23} aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-rounded text-lg font-bold text-brand-ink">
                {title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-brand-muted">
                {text}
              </p>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-6 flex items-start gap-2 text-sm leading-relaxed text-[#62574f]">
        <ShieldCheck
          size={19}
          className="mt-0.5 shrink-0 text-[#527c18]"
          aria-hidden="true"
        />{" "}
        Wladi follows the school bus route, not a child&apos;s personal GPS
        location.
      </p>
    </section>
  );
}
