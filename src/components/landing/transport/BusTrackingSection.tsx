import {
  ArrowRight,
  BellRing,
  BusFront,
  ScanLine,
  ShieldCheck,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton } from "@/components/ui/AppButton";
import {
  SectionEyebrow,
  SectionTitle,
} from "@/components/ui/SectionTypography";
import { TransportJourney } from "./TransportJourney";

const benefitStyles = [
  {
    icon: BusFront,
    color: "bg-[#e6f1b6] text-[#416616]",
  },
  {
    icon: ScanLine,
    color: "bg-[#ffebaf] text-[#864700]",
  },
  {
    icon: BellRing,
    color: "bg-[#d9eefb] text-[#175f80]",
  },
];

export function BusTrackingSection() {
  const t = useTranslations("Transportation");
  const benefits = t.raw("benefits") as { title: string; text: string }[];
  return (
    <section
      id="parents"
      aria-labelledby="transport-title"
      className="relative isolate w-full overflow-hidden bg-[#fbf7f0] px-5 py-16 text-brand-ink sm:px-9 sm:py-20 lg:px-[5.5vw] lg:py-24 2xl:px-[6vw]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-36 -z-10 size-96 rounded-full bg-[#fff0c4]/65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-40 -z-10 size-[460px] rounded-full bg-[#eaf6c5]/60"
      />
      <div className="grid min-w-0 items-center gap-9 lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] lg:gap-10 xl:gap-16">
        <div className="min-w-0">
          <SectionEyebrow className="mb-5 flex items-center gap-2 text-[#5b7518]">
            <BusFront size={17} aria-hidden="true" /> {t("eyebrow")}
          </SectionEyebrow>
          <SectionTitle
            id="transport-title"
            className="text-[clamp(2.5rem,8vw,4.4rem)] leading-[1.04] sm:text-[clamp(3rem,5vw,4.7rem)]"
          >
            {t("titleLine1")}
            <br />
            <span className="relative inline-block">
              {t("titleLine2")}
              <svg
                aria-hidden="true"
                viewBox="0 0 320 18"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -bottom-2 left-0 h-3 w-full text-[#b1cf2b]"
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
          <p className="mt-7 max-w-xl text-base leading-relaxed text-brand-muted sm:text-lg">
            {t("description")}
          </p>
          <ul className="mt-7 grid gap-4">
            {benefits.map(({ title, text }, index) => {
              const { icon: Icon, color } = benefitStyles[index]!;
              return <li key={title} className="flex items-center gap-3 sm:gap-4">
                <span
                  className={`grid size-12 shrink-0 place-items-center rounded-[17px] ${color}`}
                >
                  <Icon size={23} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-rounded text-lg font-bold leading-tight">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-brand-muted">
                    {text}
                  </p>
                </div>
              </li>;
            })}
          </ul>
          <AppButton
            href="#contact"
            className="group mt-8 min-h-14 w-full whitespace-normal bg-[#c94c00] px-5 text-center text-sm hover:bg-[#a94000] sm:w-auto sm:text-base"
          >
            {t("cta")}{" "}
            <ArrowRight
              size={19}
              className="shrink-0 rtl:rotate-180 motion-safe:transition-transform motion-safe:group-hover:translate-x-1 rtl:motion-safe:group-hover:-translate-x-1"
            />
          </AppButton>
          <p className="mt-5 flex max-w-lg items-start gap-2 text-xs leading-relaxed text-brand-muted sm:text-sm">
            <ShieldCheck
              size={19}
              className="shrink-0 text-[#527c18]"
              aria-hidden="true"
            />{" "}
            {t("privacy")}
          </p>
        </div>
        <TransportJourney />
      </div>
    </section>
  );
}
