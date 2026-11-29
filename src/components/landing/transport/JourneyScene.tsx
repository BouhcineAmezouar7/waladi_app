"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { journeySteps } from "./journey-data";

export function JourneyScene({ step }: { step: number }) {
  const reduced = useReducedMotion();
  const current = journeySteps[step];
  return (
    <div className="relative isolate flex min-w-0 flex-col overflow-hidden rounded-[32px_32px_12px_32px] bg-[#dcecaa] p-4 sm:p-6 lg:p-8">
      <div aria-hidden="true" className="absolute -right-14 -top-16 -z-10 size-64 rounded-full bg-[#f5dc70]" />
      <div aria-hidden="true" className="absolute -bottom-12 -left-20 -z-10 h-52 w-80 rotate-12 rounded-full bg-[#c5df72]" />
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-white/90 px-3 py-2 text-xs font-black text-[#486914]">The morning adventure</span>
        <span className="rounded-full border border-[#53731d]/25 px-3 py-1.5 text-[11px] font-bold text-[#385719]">Illustrative route</span>
      </div>
      <div className="relative mt-2 aspect-[1.65] w-full sm:aspect-[1.85] lg:aspect-[1.75]" aria-hidden="true">
        <motion.div initial={reduced ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: reduced ? 0 : 0.65 }} className="absolute inset-0">
          <Image src="/images/services/school-route.png" alt="" fill sizes="(max-width: 1023px) 90vw, 52vw" className="object-contain drop-shadow-[0_12px_12px_rgba(65,85,30,0.12)]" />
        </motion.div>
        <motion.svg viewBox="0 0 64 64" className="absolute left-[3%] top-[12%] w-[9%] text-[#f18b24]" initial={false} animate={reduced ? {} : { rotate: [-9, 7, -9], y: [0, -5, 0] }} transition={{ duration: 2.2, repeat: 1, ease: "easeInOut" }}><path d="M32 4l5 20 20 8-20 6-5 21-7-21L5 32l20-8Z" fill="currentColor" /><circle cx="28" cy="29" r="2" fill="#563416"/><circle cx="37" cy="29" r="2" fill="#563416"/><path d="M28 36q5 5 10 0" fill="none" stroke="#563416" strokeWidth="2" strokeLinecap="round"/></motion.svg>
        <svg aria-hidden="true" viewBox="0 0 65 55" className="absolute bottom-[8%] right-[3%] w-[9%] text-white"><path d="M9 42Q23 35 21 17M24 49Q42 44 44 29M5 24 9 7" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" /></svg>
      </div>
      <div className="relative mt-auto rounded-[24px] bg-[#fffdf4] px-3 pb-4 pt-2 sm:px-5">
        <div className="relative aspect-[4.3] min-h-[86px] w-full" aria-hidden="true">
          <svg viewBox="0 0 1000 232.56" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <path d="M130 142Q310 142 480 84T850 112" stroke="#e7e9cb" strokeWidth="50" strokeLinecap="round" fill="none" />
            <path d="M130 142Q310 142 480 84T850 112" stroke="#89a93e" strokeWidth="5" strokeLinecap="round" strokeDasharray="9 16" fill="none" />
            {journeySteps.map((stop, index) => <circle key={stop.title} cx={stop.x * 10} cy={stop.y * 2.3256} r="15" fill={index <= step ? "#87b12f" : "#ffffff"} stroke={index <= step ? "#fff" : "#a3b46e"} strokeWidth="5" />)}
          </svg>
          <motion.div initial={false} animate={{ left: `${current.x}%`, top: `${current.y}%` }} transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 85, damping: 17 }} className="absolute z-10 w-[21%] max-w-[130px] -translate-x-1/2 -translate-y-[85%]">
            <div className="relative aspect-[1.35] w-full"><Image src="/images/services/school-bus.png" alt="" fill sizes="130px" className="object-contain drop-shadow-[0_4px_3px_rgba(50,35,10,0.17)]" /></div>
          </motion.div>
        </div>
        <div className="grid grid-cols-3 gap-1 text-center text-[11px] font-black text-[#596843] sm:text-sm"><span>Pickup stop</span><span>On the road</span><span>School</span></div>
      </div>
    </div>
  );
}
