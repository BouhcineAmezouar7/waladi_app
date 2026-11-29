"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { BusFront, CalendarCheck, MessageCircleMore } from "lucide-react";
import { attendanceBars } from "@/data/landing";

export function SchoolOperationsCollage() {
  const reduced = useReducedMotion();

  return (
    <div className="relative isolate flex min-w-0 flex-col justify-end px-3 pb-3 sm:px-6 sm:pb-6 lg:pl-0 lg:pr-5 lg:pt-5 xl:pr-7 xl:pt-7">
      {/* The portrait is one visual scene. Only its decorative layers are absolute. */}
      <div className="relative isolate aspect-[1.18] min-w-0 overflow-hidden rounded-t-[26px] bg-[#f8e9bd] sm:aspect-[1.42] sm:rounded-t-[38px] lg:aspect-[1.15] xl:aspect-[1.24]">
        <div
          aria-hidden="true"
          className="absolute left-[13%] top-[8%] h-[110%] w-[72%] rounded-t-full bg-[#fbd16a]"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 70 70"
          fill="none"
          className="absolute left-[8%] top-[10%] z-10 w-[12%] text-[#a44c15]"
        >
          <path
            d="M5 41 22 47M17 10l14 18M51 4l-5 22"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>
        <motion.div
          initial={reduced ? false : { opacity: 0.65, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduced ? 0 : 0.65, ease: "easeOut" }}
          className="absolute inset-x-[12%] bottom-0 top-[5%] z-[2]"
        >
          <Image
            src="/images/school/teacher.png"
            alt="A school administrator holding a tablet"
            fill
            className="object-contain object-bottom"
            sizes="(max-width: 1023px) 75vw, 35vw"
          />
        </motion.div>
        <motion.div
          aria-hidden="true"
          initial={false}
          whileInView={
            reduced ? { rotate: 0 } : { rotate: [-7, 5, -7], y: [0, -5, 0] }
          }
          viewport={{ once: true }}
          transition={{ duration: reduced ? 0 : 2.8, ease: "easeInOut" }}
          className="pointer-events-none absolute right-[5%] top-[9%] z-[3] w-[24%] max-w-[130px] -rotate-6"
        >
          <svg
            viewBox="0 0 120 120"
            className="w-full overflow-visible"
            fill="none"
          >
            <path
              d="m60 4 12 13 17-4 5 17 17 5-4 17 9 8-9 12 4 17-17 5-5 17-17-4-12 9-12-9-17 4-5-17-17-5 4-17L4 60l9-8-4-17 17-5 5-17 17 4Z"
              fill="#fffdf3"
              stroke="#d9be70"
              strokeWidth="1.5"
            />
            <path
              d="m43 59 12 12 23-29"
              stroke="#517124"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="60"
              y="90"
              textAnchor="middle"
              fontSize="10"
              fontWeight="bold"
              fill="#517124"
            >
              TOGETHER
            </text>
          </svg>
        </motion.div>
      </div>
      {/* One integrated status ribbon, not a second dashboard made of cards. */}
      <div className="relative z-10 rounded-b-[26px] bg-[#fffdf6] px-4 py-4 sm:rounded-b-[38px] sm:px-5 sm:py-5">
        <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[.13em] text-[#766653]">
          School workspace · Illustrative preview
        </p>
        <div className="grid grid-cols-2 gap-3 divide-x divide-[#e7ddca]">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#50731b]">
              <CalendarCheck
                size={16}
                className="shrink-0"
                aria-hidden="true"
              />{" "}
              Attendance
            </div>
            <div className="mt-2 flex items-end gap-2">
              <strong className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-none tracking-tight text-[#283d1d]">
                94%
              </strong>
              <div
                aria-hidden="true"
                className="hidden h-8 min-w-0 flex-1 items-end gap-0.5 sm:flex"
              >
                {attendanceBars.map((height, index) => (
                  <motion.span
                    key={index}
                    className="min-w-0 flex-1 origin-bottom rounded-t-sm bg-[#a6c44b]"
                    style={{ height: `${Math.min(100, Math.max(0, height))}%` }}
                    initial={reduced ? false : { scaleY: 0.25 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: reduced ? 0 : 0.45,
                      delay: reduced ? 0 : Math.min(index * 0.04, 0.35),
                    }}
                  />
                ))}
              </div>
            </div>
            <p className="mt-1 text-xs text-[#62574f]">
              Students present · 486 students
            </p>
          </div>
          <div className="min-w-0 pl-3 sm:pl-5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#9b510d]">
              <BusFront size={16} className="shrink-0" aria-hidden="true" />{" "}
              Transport
            </div>
            <strong className="mt-2 block font-display text-[clamp(2rem,3.4vw,3rem)] leading-none tracking-tight text-[#283d1d]">
              12
            </strong>
            <p className="mt-1 text-xs text-[#62574f]">Active school buses</p>
          </div>
        </div>
        <div className="mt-4 flex items-start gap-2.5 border-t border-[#e7ddca] pt-3">
          <MessageCircleMore
            size={18}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-[#b64b12]"
          />
          <div className="min-w-0 text-xs leading-relaxed text-[#62574f]">
            <span className="font-bold text-[#281a13]">
              Example parent message:{" "}
            </span>
            “The bus arrived safely. Thank you!”
          </div>
        </div>
      </div>
    </div>
  );
}
