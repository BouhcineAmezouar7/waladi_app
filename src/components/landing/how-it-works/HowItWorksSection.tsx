"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton } from "@/components/ui/AppButton";
import { FloatingArtwork } from "@/components/ui/FloatingArtwork";
import {
  SectionEyebrow,
  SectionTitle,
} from "@/components/ui/SectionTypography";

const artwork = [
  {
    src: "/images/how-it-works/account-mother-daughter.png",
    shape: "bg-[#d9ec83] rounded-[48%_52%_40%_60%/55%_38%_62%_45%] -rotate-6",
    image: "inset-x-[5%] top-0 bottom-0",
    fit: "object-bottom",
    number: "bg-[#b9d739] text-[#344600]",
  },
  {
    src: "/images/how-it-works/home-school-route.png",
    shape: "bg-[#ffdc79] rounded-[44%_56%_58%_42%/44%_53%_47%_56%] rotate-6",
    image: "inset-x-0 top-[5%] bottom-[5%]",
    fit: "object-center",
    number: "bg-[#ffcc56] text-[#69430c]",
  },
  {
    src: "/images/how-it-works/how-it-works-bus.png",
    shape: "bg-[#cbe8f7] rounded-[58%_42%_48%_52%/47%_57%_43%_53%] -rotate-6",
    image: "inset-x-[8%] top-[12%] bottom-[8%]",
    fit: "object-center",
    number: "bg-[#b9deef] text-[#22526a]",
  },
] as const;

type Step = { number: string; title: string; description: string; alt: string };

function JourneyStep({ step, index }: { step: Step; index: number }) {
  const reduced = useReducedMotion();
  const art = artwork[index % artwork.length]!;

  return (
    <li className="group relative grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] items-center gap-4 sm:grid-cols-[minmax(0,.85fr)_minmax(0,1fr)] sm:gap-8 lg:flex lg:flex-col lg:items-center lg:gap-0 lg:text-center">
      <div className="relative isolate mx-auto aspect-[1.12] w-full lg:max-w-[350px]">
        <div
          aria-hidden="true"
          className={`absolute inset-x-[7%] inset-y-[8%] ${art.shape}`}
        />
        <motion.div
          initial={false}
          whileInView={reduced ? undefined : { y: [10, 0], scale: [0.97, 1] }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, delay: index * 0.1, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <FloatingArtwork
            className={`absolute ${art.image}`}
            delay={index * 0.3}
            duration={4.4 + index * 0.25}
          >
            <Image
              src={art.src}
              alt={step.alt}
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 42vw, 44vw"
              className={`object-contain ${art.fit} motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-[1.04]`}
            />
          </FloatingArtwork>
        </motion.div>
        <span
          aria-hidden="true"
          className={`absolute -left-1 top-1 grid size-10 -rotate-12 place-items-center rounded-[15px] border-2 border-white font-rounded text-lg font-black shadow-[0_4px_0_#49301b12] sm:size-14 sm:text-2xl lg:left-[4%] lg:top-[3%] ${art.number}`}
        >
          {String(step.number).replace(/^0+/, "").padStart(2, "0")}
        </span>
        {index % 3 === 0 ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 50 50"
            className="pointer-events-none absolute right-0 top-[9%] w-[16%] -rotate-12 text-[#e96919]"
          >
            <path
              d="M7 30 18 36M24 9 27 25M43 16 35 28"
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </svg>
        ) : index % 3 === 1 ? (
          <Sparkles
            aria-hidden="true"
            className="absolute right-[3%] top-[5%] size-7 text-[#a7650d] sm:size-10"
            strokeWidth={1.8}
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute right-[3%] top-[8%] grid size-8 rotate-12 place-items-center rounded-full bg-white text-[#5b8a22] shadow-sm sm:size-12"
          >
            <Check className="size-5 sm:size-7" strokeWidth={3} />
          </span>
        )}
      </div>
      <div className="relative min-w-0 py-2 lg:mt-6 lg:px-4 lg:py-0">
        <h3 className="font-rounded text-xl font-bold leading-[1.12] tracking-[-.025em] text-brand-ink sm:text-2xl xl:text-[29px]">
          {step.title}
        </h3>
        <p className="mt-2 max-w-[330px] text-sm leading-relaxed text-brand-muted sm:text-base lg:mx-auto lg:mt-3">
          {step.description}
        </p>
      </div>
    </li>
  );
}

export function HowItWorksSection() {
  const t = useTranslations("HowItWorks");
  const journeySteps = t.raw("steps") as Step[];
  const reduced = useReducedMotion();

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="relative isolate w-full overflow-hidden bg-[#fffaf1] px-5 py-16 text-brand-ink sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-0 -z-10 size-64 rounded-full bg-[#fff0c4]/70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 -right-28 -z-10 size-80 rounded-full bg-[#eaf6c5]/75"
      />
      <div className="relative flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <SectionEyebrow className="mb-4 text-[#607b20]">
            {t("eyebrow")}
          </SectionEyebrow>
          <SectionTitle
            id="how-title"
            className="max-w-4xl text-[clamp(38px,5vw,70px)] leading-[1.06]"
          >
            {t("titleLine1")}
            <br />
            <span className="relative inline-block">
              {t("titleLine2")}
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 440 18"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -bottom-2 left-0 h-3 w-full overflow-visible text-[#b5cf32]"
              >
                <motion.path
                  d="M5 12Q110 0 220 9T435 6"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  fill="none"
                  initial={reduced ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: reduced ? 0 : 0.8 }}
                />
              </motion.svg>
            </span>
          </SectionTitle>
        </div>
        <p className="max-w-sm text-base leading-relaxed text-brand-muted sm:text-lg lg:pb-1">
          {t("description")}
        </p>
      </div>
      <div className="relative mt-9 rounded-[32px] bg-[#fff0cf] px-4 py-7 sm:mt-12 sm:rounded-[44px] sm:px-8 sm:py-9 lg:px-10 lg:py-10">
        {/* One continuous journey, not three separate dashboard cards. */}
        {journeySteps.length === 3 && (
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 150"
            preserveAspectRatio="none"
            className="pointer-events-none absolute left-[12%] top-[clamp(100px,12vw,190px)] hidden h-28 w-[76%] lg:block"
          >
            <path
              d="M10 85C185 85 235 18 400 60S645 130 800 68 1040 15 1190 65"
              stroke="#fffaf0"
              strokeWidth="22"
              strokeLinecap="round"
              fill="none"
            />
            <motion.path
              d="M10 85C185 85 235 18 400 60S645 130 800 68 1040 15 1190 65"
              stroke="#df9548"
              strokeWidth="4"
              strokeDasharray="8 13"
              strokeLinecap="round"
              fill="none"
              initial={false}
              whileInView={reduced ? undefined : { strokeDashoffset: [42, 0] }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: "easeOut" }}
            />
          </svg>
        )}
        <ol className="relative grid gap-8 sm:gap-10 lg:grid-cols-3 lg:gap-8">
          {journeySteps.map((step, index) => (
            <JourneyStep key={step.number} step={step} index={index} />
          ))}
        </ol>
      </div>
      <div className="mt-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center lg:mt-9">
        <p className="flex items-center gap-2 font-rounded text-base font-bold text-[#697c28]">
          <Sparkles aria-hidden="true" size={19} /> {t("closing")}
        </p>
        <AppButton
          href="#contact"
          className="group w-full whitespace-normal text-center sm:w-auto"
        >
          {t("cta")}{" "}
          <ArrowRight
            aria-hidden="true"
            size={19}
            className="shrink-0 rtl:rotate-180 motion-safe:transition-transform motion-safe:group-hover:translate-x-1 rtl:motion-safe:group-hover:-translate-x-1"
          />
        </AppButton>
      </div>
    </section>
  );
}
