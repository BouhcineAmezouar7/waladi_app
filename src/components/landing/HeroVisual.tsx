"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Heart, Sparkles } from "lucide-react";
import {
  DoodleRays,
  FlightDoodle,
  HeroSkyline,
} from "@/components/illustrations/HeroDoodles";
import { HeroPhonePreview } from "./HeroPhonePreview";

const decorations = [
  {
    name: "star",
    position: "left-[26%] top-[1%] w-[11%] aspect-square",
    delay: 0.25,
    rotate: -12,
  },
  {
    name: "backpack",
    position: "right-[0%] top-[1%] w-[15%] aspect-square",
    delay: 0.4,
    rotate: 9,
  },
  {
    name: "book",
    position: "right-[-1%] top-[40%] w-[16%] aspect-square",
    delay: 0.55,
    rotate: 7,
  },
  {
    name: "pencil",
    position: "bottom-[4%] left-[0%] w-[11%] aspect-square",
    delay: 0.45,
    rotate: -6,
  },
];

export function HeroVisual() {
  const reduced = useReducedMotion();
  return (
    <div className="relative isolate mx-auto aspect-[1.12] w-full max-w-[780px] min-w-0 [container-type:inline-size] sm:max-lg:max-w-[680px] lg:ml-[-2%] lg:w-[106%] lg:max-w-none 2xl:max-w-[1000px]">
      {/* Independent layers, no fixed desktop dimensions or parent selector overrides. */}
      <motion.div
        aria-hidden="true"
        initial={reduced ? false : { scale: 0.86, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: reduced ? 0 : 0.8, ease: "easeOut" }}
        className="absolute bottom-[4%] left-[5%] top-[15%] w-[88%] rotate-[-7deg] bg-[#c5e13c] [border-radius:51%_49%_39%_61%/48%_40%_60%_52%]"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[3%] left-[19%] h-[64%] w-[56%] rotate-12 bg-[#e3f29b] [border-radius:60%_40%_62%_38%/52%_61%_39%_48%]"
      />
      <HeroSkyline className="absolute bottom-[2%] right-[-3%] z-[1] h-[29%] w-[34%] opacity-70" />
      <FlightDoodle className="absolute -left-[1%] top-[5%] z-[2] w-[33%]" />

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 22, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: reduced ? 0 : 0.75,
          delay: reduced ? 0 : 0.15,
          ease: "easeOut",
        }}
        className="absolute bottom-[5%] left-[0%] z-[3] h-[76%] w-[59%]"
      >
        <Image
          src="/images/hero/mother-child.png"
          alt="Smiling mother and her school-age son with his backpack"
          fill
          priority
          sizes="(min-width: 1024px) 32vw, 57vw"
          className="object-contain object-bottom"
        />
      </motion.div>

      <motion.div
        initial={reduced ? false : { opacity: 0, x: 24, y: 20, rotate: 12 }}
        animate={{ opacity: 1, x: 0, y: 0, rotate: 5 }}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 19,
          delay: reduced ? 0 : 0.22,
          ...(reduced ? { duration: 0, type: "tween" as const } : {}),
        }}
        className="absolute right-[13%] top-[6%] z-[5] w-[44%] origin-bottom [font-size:2.12cqw]"
      >
        <HeroPhonePreview />
      </motion.div>

      {decorations.map(({ name, position, delay, rotate }) => (
        <motion.div
          key={name}
          aria-hidden="true"
          className={`pointer-events-none absolute z-[6] ${position}`}
          initial={
            reduced ? false : { opacity: 0, scale: 0.6, rotate: rotate - 10 }
          }
          animate={{ opacity: 1, scale: 1, rotate }}
          transition={{
            duration: reduced ? 0 : 0.5,
            delay: reduced ? 0 : delay,
            ease: "backOut",
          }}
        >
          <motion.div
            className="relative size-full"
            animate={
              reduced
                ? { y: 0, rotate: 0 }
                : { y: [0, -7, 0], rotate: [0, 4, 0] }
            }
            transition={{
              duration: 1.9,
              repeat: reduced ? 0 : 1,
              delay: reduced ? 0 : delay + 0.5,
              ease: "easeInOut",
            }}
          >
            <Image
              src={`/images/decorations/${name}.png`}
              alt=""
              fill
              sizes="(min-width: 1024px) 9vw, 15vw"
              className="object-contain drop-shadow-[0_5px_3px_#71471b15]"
            />
          </motion.div>
        </motion.div>
      ))}
      <DoodleRays className="absolute left-[11%] top-[29%] z-[4] w-[8%] text-[#ff7900]" />
      <Sparkles
        aria-hidden="true"
        className="absolute bottom-[18%] right-[3%] z-[3] h-auto w-[6%] text-[#91af1b]"
      />
      <Heart
        aria-hidden="true"
        className="absolute left-[2%] top-[49%] z-[4] h-auto w-[4%] -rotate-12 fill-[#ffb671] text-[#ffb671]"
      />

      <motion.div
        aria-hidden="true"
        initial={reduced ? false : { opacity: 0, x: -15, rotate: -9 }}
        animate={{ opacity: 1, x: 0, rotate: -5 }}
        transition={{ duration: reduced ? 0 : 0.55, delay: reduced ? 0 : 0.95 }}
        className="absolute bottom-[6%] left-[28%] z-[8] flex items-center gap-[1.2cqw] rounded-[2cqw] border-[2px] border-white bg-[#fffdf8] px-[1.8cqw] py-[1.3cqw] text-[#281a13] shadow-[0_8px_22px_#49301b20] [font-size:1.85cqw]"
      >
        <span className="grid size-[4.3cqw] shrink-0 place-items-center rounded-full bg-[#deefac] text-[#507a00]">
          <Check className="size-[2.7cqw]" strokeWidth={3} />
        </span>
        <span className="leading-tight">
          <b className="block">Boarding confirmed!</b>
          <small className="text-[.8em] text-[#62574f]">
            One less thing to worry about.
          </small>
        </span>
      </motion.div>
    </div>
  );
}
