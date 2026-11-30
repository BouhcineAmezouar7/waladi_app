"use client";

import { motion, useReducedMotion } from "framer-motion";

export function DoodleRays({ className = "" }: { className?: string }) {
  const reduced = useReducedMotion();
  return (
    <svg
      className={`pointer-events-none ${className}`}
      viewBox="0 0 70 70"
      fill="none"
      aria-hidden="true"
    >
      {["M53 31 45 5", "M35 43 13 23", "M29 61 4 56"].map((d, i) => (
        <motion.path
          key={d}
          d={d}
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
          initial={reduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            delay: reduced ? 0 : 0.6 + i * 0.1,
            duration: reduced ? 0 : 0.4,
          }}
        />
      ))}
    </svg>
  );
}

export function FlightDoodle({ className = "" }: { className?: string }) {
  const reduced = useReducedMotion();
  return (
    <svg
      className={`pointer-events-none ${className}`}
      viewBox="0 0 240 120"
      fill="none"
      aria-hidden="true"
    >
      <motion.path
        d="M5 94C38 114 91 100 83 73C71 39 30 62 57 89C90 124 153 86 188 39"
        stroke="#789b21"
        strokeWidth="2.5"
        strokeDasharray="3 7"
        strokeLinecap="round"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 1 }}
      />
      <motion.g
        initial={reduced ? false : { x: -12, y: 12, opacity: 0 }}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{ delay: reduced ? 0 : 0.8, duration: reduced ? 0 : 0.7 }}
      >
        <path
          d="M176 27 235 5 213 60 201 38Z"
          fill="#fff0c4"
          stroke="#e78014"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M235 5 201 38 197 53 209 45"
          stroke="#e78014"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </motion.g>
    </svg>
  );
}

export function PlayfulHeroWave() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-[-1px] z-0 h-16 sm:h-24 lg:h-28"
      aria-hidden="true"
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 112"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0 48C160-19 223 98 367 67S567 24 720 66 1013 95 1144 62 1320 10 1440 44V112H0Z"
          fill="#e8f3bc"
        />
        <path
          d="M0 86C151 23 234 122 379 83S576 51 720 86 1004 113 1141 80 1321 36 1440 67V112H0Z"
          fill="#fff"
        />
      </svg>
    </div>
  );
}

export function HeroSkyline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 380 170"
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M0 160H34V138H51V121H75V160H97V145H129V160H173V91H182V65H192V46H199V28H205V46H212V65H223V91H232V160H254V132H279V160H316V146H347V160H380V170H0Z"
        fill="#f4bc85"
      />
      <path
        d="M190 88H215M184 104H224M182 120H227M196 51H208"
        stroke="#fff3de"
        strokeWidth="3"
      />
      <path d="M198 112v-8q4-9 8 0v8M194 159v-18q8-16 16 0v18" fill="#ffe2bd" />
      <g stroke="#eeb078" strokeWidth="5" strokeLinecap="round">
        <path d="M299 160q0-36 15-60m0 0q-14-15-30-12m30 12q-1-22 11-26m-11 26q16-17 30-9m-30 9q16-4 26 9" />
        <path d="M84 160q0-22-9-40m0 0q-15-9-24-3m24 3q1-16 11-19m-11 19q14-11 25-2" />
      </g>
    </svg>
  );
}
