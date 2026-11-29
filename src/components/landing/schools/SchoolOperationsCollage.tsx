"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  BusFront,
  CalendarCheck,
  Check,
  MessageCircleMore,
  Sparkles,
} from "lucide-react";
import { attendanceBars } from "@/data/landing";

function AttendancePreview({ reduce }: { reduce: boolean }) {
  return (
    <div className="min-w-0 rounded-[26px] border border-[#e9e1cf] bg-white p-4 shadow-[0_12px_30px_rgba(65,42,16,.07)] sm:p-5">
      <div className="flex items-center gap-2 text-xs font-extrabold text-[#607b22]">
        <CalendarCheck size={17} aria-hidden="true" /> Attendance overview
      </div>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="font-display text-5xl font-extrabold leading-none tracking-tight text-[#45671b]">
            94%
          </p>
          <p className="mt-1 text-xs font-bold text-brand-muted">
            Students present
          </p>
        </div>
        <span className="rounded-full bg-[#edf5cf] px-3 py-1.5 text-xs font-extrabold text-[#45671b]">
          486 students
        </span>
      </div>
      <div
        aria-hidden="true"
        className="mt-5 flex h-[90px] items-end gap-1.5 border-b border-[#e6dfd1] pb-1"
      >
        {attendanceBars.map((height, index) => (
          <motion.i
            key={index}
            className="flex-1 origin-bottom rounded-t-md bg-[#b3d24b] last:bg-[#779e20]"
            style={{ height: `${height}%` }}
            initial={reduce ? false : { scaleY: 0.15 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: reduce ? 0 : 0.6,
              delay: reduce ? 0 : index * 0.055,
            }}
          />
        ))}
      </div>
      <p className="mt-2 text-[11px] font-semibold text-brand-muted">
        Illustrative attendance trend
      </p>
    </div>
  );
}

function SchoolPortrait({ reduce }: { reduce: boolean }) {
  return (
    <div className="relative isolate min-h-[300px] overflow-hidden rounded-[110px_110px_28px_28px] bg-[#e7efad] sm:min-h-[390px] xl:min-h-[430px]">
      <div
        aria-hidden="true"
        className="absolute inset-x-[8%] bottom-[-13%] -z-10 aspect-square rounded-full bg-[#c5db64]"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 100 65"
        fill="none"
        className="absolute left-5 top-10 z-10 w-16 text-[#b64b12] sm:w-20"
      >
        <path
          d="M14 49 3 35M32 33 25 8M52 29 60 5"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
      <motion.div
        className="absolute inset-x-0 bottom-0 top-8"
        initial={reduce ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: reduce ? 0 : 0.65 }}
      >
        <Image
          src="/images/school/teacher.png"
          alt="A school administrator holding a tablet"
          fill
          className="object-contain object-bottom"
          sizes="(max-width: 639px) 85vw, (max-width: 1279px) 45vw, 32vw"
        />
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="absolute right-4 top-6 z-10 text-[#e37b17]"
        initial={false}
        whileInView={
          reduce ? { rotate: 0 } : { rotate: [-8, 12, -8], y: [0, -6, 0] }
        }
        viewport={{ once: true }}
        transition={{ duration: reduce ? 0 : 3, repeat: reduce ? 0 : 1 }}
      >
        <Sparkles size={35} strokeWidth={1.8} />
      </motion.div>
    </div>
  );
}

export function SchoolOperationsCollage() {
  const reduce = useReducedMotion() ?? false;
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduce ? 0 : 0.65 }}
      className="relative min-w-0 rounded-[36px_36px_36px_12px] border border-[#efdfba] bg-[#fffdf7] p-3 shadow-[0_24px_60px_rgba(116,82,26,.08)] sm:p-5"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 px-1">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[.15em] text-[#78664e]">
            School workspace
          </p>
          <p className="font-rounded text-xl font-bold text-brand-ink">
            A day at school
          </p>
        </div>
        <span className="rounded-full border border-[#ded6c4] px-3 py-1.5 text-[10px] font-black uppercase tracking-wide text-[#78664e]">
          Demo preview
        </span>
      </div>
      <div className="grid min-w-0 gap-3 sm:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] sm:gap-4">
        <SchoolPortrait reduce={reduce} />
        <div className="grid min-w-0 content-center gap-3 sm:gap-4">
          <AttendancePreview reduce={reduce} />
          <div className="relative isolate min-w-0 overflow-hidden rounded-[24px] bg-[#fff0c4] p-4 sm:p-5">
            <div className="relative z-10 max-w-[65%]">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#805514]">
                <BusFront size={17} aria-hidden="true" /> Transport
              </span>
              <p className="mt-2 font-rounded text-2xl font-bold leading-tight text-brand-ink">
                12 active buses
              </p>
              <p className="mt-1 text-xs leading-relaxed text-brand-muted">
                School route status
              </p>
            </div>
            <div
              aria-hidden="true"
              className="absolute bottom-1 right-0 -z-10 h-[90%] w-[40%]"
            >
              <Image
                src="/images/services/school-route.png"
                alt=""
                fill
                className="object-contain object-right-bottom"
                sizes="160px"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-3 flex min-w-0 items-center gap-3 rounded-[22px_22px_8px_22px] bg-[#fbe4d6] p-4 sm:mt-4 sm:p-5">
        <span className="grid size-11 shrink-0 place-items-center rounded-[15px] bg-white text-[#b64b12]">
          <MessageCircleMore size={23} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-black uppercase tracking-wider text-[#965333]">
            Example parent message
          </p>
          <p className="mt-1 text-sm font-extrabold text-brand-ink">
            “The bus arrived safely. Thank you!”
          </p>
        </div>
        <Check
          aria-hidden="true"
          size={20}
          className="hidden shrink-0 text-[#55751b] sm:block"
        />
      </div>
    </motion.div>
  );
}
