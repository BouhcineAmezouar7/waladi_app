import Image from "next/image";
import { journeySteps } from "@/data/landing";
import {
  SectionEyebrow,
  SectionTitle,
} from "@/components/ui/SectionTypography";
import { RevealArticle } from "@/components/ui/MotionElements";

const art = [
  {
    src: "/images/family/siblings.png",
    alt: "Two children representing a family account",
    className: "object-contain object-bottom p-2",
  },
  {
    src: "/images/services/school-route.png",
    alt: "A home and school connected together",
    className: "object-contain p-4",
  },
  {
    src: "/images/services/school-bus.png",
    alt: "A yellow school bus",
    className: "object-contain p-6",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="relative overflow-hidden bg-[#fffaf1] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 xl:px-20 xl:py-28"
    >
      <div className="mx-auto max-w-4xl text-center">
        <SectionEyebrow>SIMPLE FROM THE START</SectionEyebrow>
        <SectionTitle id="how-title" className="text-[clamp(44px,5.5vw,80px)]">
          Three little steps. <span>One connected day.</span>
        </SectionTitle>
      </div>
      <div className="relative mt-14 grid gap-12 lg:grid-cols-3 lg:gap-4">
        <svg
          className="absolute left-[10%] top-32 hidden h-28 w-[80%] text-brand-orange lg:block"
          viewBox="0 0 1000 110"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0 65C180 -20 295 115 490 45S790 100 1000 28"
            stroke="currentColor"
            strokeWidth="5"
            strokeDasharray="10 13"
            strokeLinecap="round"
          />
        </svg>
        {journeySteps.map((step, index) => (
          <RevealArticle
            key={step.number}
            delay={index * 0.12}
            className={`relative z-10 ${index === 1 ? "lg:mt-24" : index === 2 ? "lg:mt-7" : ""}`}
          >
            <span className="absolute -left-1 -top-8 z-20 font-display text-7xl font-extrabold leading-none text-brand-orange/20 sm:text-8xl">
              {step.number}
            </span>
            <div
              className={`relative mx-auto h-64 max-w-[370px] overflow-hidden ${index === 0 ? "rounded-[54%_46%_38%_62%] bg-[#d7ee70]" : index === 1 ? "rounded-[44%_56%_58%_42%] bg-[#ffedbd]" : "rounded-[58%_42%_48%_52%] bg-[#dbeffc]"}`}
            >
              <Image
                src={art[index].src}
                alt={art[index].alt}
                fill
                className={art[index].className}
                sizes="370px"
              />
            </div>
            <div className="relative mx-auto -mt-4 max-w-[330px] rounded-[8px_24px_24px_24px] bg-white p-5 shadow-[0_16px_35px_rgba(73,49,24,.10)]">
              <span className="text-[10px] font-black tracking-[.16em] text-[#779f00]">
                STEP {step.number}
              </span>
              <h3 className="mt-1 font-rounded text-xl font-bold">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                {step.description}
              </p>
            </div>
          </RevealArticle>
        ))}
      </div>
    </section>
  );
}
