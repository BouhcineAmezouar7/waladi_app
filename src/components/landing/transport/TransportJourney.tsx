"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BusFront, Check, ChevronRight, Clock3, RotateCcw, School } from "lucide-react";
import { JourneyScene } from "./JourneyScene";
import { journeySteps } from "./journey-data";

const icons = [Clock3, BusFront, School];

export function TransportJourney() {
  const [step, setStep] = useState(0);
  const reduced = useReducedMotion();
  const current = journeySteps[step];
  const isLast = step === journeySteps.length - 1;
  return (
    <div className="grid w-full gap-3 rounded-[38px] border border-[#eadfce] bg-white p-3 shadow-[0_12px_40px_rgba(86,55,21,0.06)] sm:gap-5 sm:rounded-[48px] sm:p-5 lg:grid-cols-[1.35fr_1fr] lg:p-6">
      <JourneyScene step={step} />
      <div className="flex min-w-0 flex-col rounded-[12px_32px_32px_32px] bg-[#fff7e5] p-4 sm:p-7 xl:p-9">
        <div className="flex flex-wrap items-center justify-between gap-2"><span className="flex items-center gap-2 text-xs font-black tracking-wide text-[#66523c]"><span className="size-2 rounded-full bg-[#7ca72b]" aria-hidden="true" /> INTERACTIVE DEMO</span><span className="text-xs font-bold text-[#66523c]">School Bus 02</span></div>
        <div aria-live="polite" aria-atomic="true" className="mt-4 min-h-[144px] sm:mt-6 sm:min-h-[164px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={step} initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? {} : { opacity: 0, y: -6 }} transition={{ duration: reduced ? 0 : 0.18 }}>
              <p className="text-sm font-bold text-[#72583c]">{current.caption}</p>
              <h3 className="mt-1 font-display text-[clamp(38px,5vw,66px)] font-extrabold leading-none tracking-tight text-[#b64b00]">{current.headline}</h3>
              <p className="mt-3 font-rounded text-xl font-bold text-brand-ink">{current.message}</p>
              <p className="mt-1 text-sm leading-relaxed text-brand-muted">{current.detail}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-4 grid gap-2" role="group" aria-label="Select an example transport event">
          {journeySteps.map((item, index) => {
            const Icon = icons[index];
            const active = step === index;
            return <button key={item.title} type="button" aria-pressed={active} onClick={() => setStep(index)} className={`group flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527c18] motion-reduce:transition-none ${active ? "border-[#9fbd45] bg-[#edf5d0]" : "border-transparent bg-white hover:border-[#d7e3b0]"}`}>
              <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${active ? "bg-[#cfe77f] text-[#385719]" : "bg-[#f4ebd9] text-[#715331]"}`}>{index < step ? <Check size={20} aria-hidden="true" /> : <Icon size={20} aria-hidden="true" />}</span>
              <span className="min-w-0 flex-1"><span className="block text-sm font-black text-brand-ink sm:text-base">{item.title}</span><span className="block text-xs text-brand-muted">{item.time}</span></span>
              <ChevronRight size={17} aria-hidden="true" className="shrink-0 text-[#716550] transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" />
            </button>;
          })}
        </div>
        <div className="mt-auto pt-5">
          <button type="button" onClick={() => setStep(isLast ? 0 : step + 1)} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#c94c00] px-5 py-3 text-sm font-black text-white transition-colors hover:bg-[#a94000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a94000] motion-reduce:transition-none sm:w-auto">{isLast ? "Replay journey" : "Next little moment"}{isLast ? <RotateCcw size={17} aria-hidden="true" /> : <ArrowRight size={17} aria-hidden="true" />}</button>
          <p className="mt-3 text-xs leading-relaxed text-[#72583c]">Sample times and statuses only. No live GPS connection.</p>
        </div>
      </div>
    </div>
  );
}
