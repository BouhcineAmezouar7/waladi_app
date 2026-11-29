"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { JourneyScene } from "./JourneyScene";
import { SchoolDayStrip } from "./SchoolDayStrip";
import type { TransportStep } from "./journey-data";

export function TransportJourney() {
  const t = useTranslations("Transportation");
  const journeySteps = t.raw("steps") as TransportStep[];
  const [step, setStep] = useState(0);
  const reduced = useReducedMotion();
  const current = journeySteps[step];
  const isLast = step === journeySteps.length - 1;
  return (
    <div className="min-w-0 rounded-[34px] border border-[#ebdfcc] bg-white p-3 shadow-[0_14px_45px_#5637150d] sm:rounded-[48px] sm:p-5">
      <JourneyScene step={step} />
      <div className="mt-3 rounded-[24px] bg-[#fff7e5] p-4 sm:mt-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[10px] font-black tracking-[.1em] text-[#72583c] sm:text-xs">
          <span className="flex items-center gap-2">
            <span
              className="size-2 rounded-full bg-[#82aa2f]"
              aria-hidden="true"
            />{" "}
            {t("interactiveDemo")}
          </span>
          <span>
            {t("busNumber")} · <bdi>{step + 1}/{journeySteps.length}</bdi>
          </span>
        </div>
        <div className="min-h-[108px]" aria-live="polite" aria-atomic="true">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, y: -5 }}
              transition={{ duration: reduced ? 0 : 0.18 }}
              className="grid items-center gap-3 sm:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]"
            >
              <div>
                <p className="text-xs font-bold text-[#72583c]">
                  {current.caption}
                </p>
                <h3 className="mt-1 font-display text-[clamp(2.1rem,4vw,3.3rem)] font-extrabold leading-none tracking-tight text-[#b64b00]">
                  {current.headline}
                </h3>
              </div>
              <div>
                <p className="font-rounded text-lg font-bold leading-tight text-brand-ink">
                  {current.message}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-brand-muted sm:text-sm">
                  {current.detail}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <SchoolDayStrip step={step} onStepChange={setStep} />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="max-w-[220px] text-[11px] leading-relaxed text-[#72583c]">
            {t("sampleNotice")}
          </p>
          <button
            type="button"
            onClick={() =>
              setStep((previous) => (previous + 1) % journeySteps.length)
            }
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#c94c00] px-4 py-2 text-xs font-black text-white transition-colors hover:bg-[#a94000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a94000] motion-reduce:transition-none sm:text-sm"
          >
            {isLast ? t("replay") : t("next")}
            {isLast ? (
              <RotateCcw size={16} aria-hidden="true" />
            ) : (
              <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
