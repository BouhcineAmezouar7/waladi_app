"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const stars = [
  {
    position: "start-[13%] top-[16%] w-[8%] text-[#f8a529]",
    delay: 0.25,
  },
  {
    position: "end-[15%] top-[19%] w-[6%] text-[#89ad20]",
    delay: 0.45,
  },
  {
    position: "start-[25%] top-[5%] w-[4%] text-[#e9a12d]",
    delay: 0.65,
  },
];

export function NotFoundArtwork() {
  const reduced = useReducedMotion();

  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className="relative isolate mx-auto aspect-[680/510] w-full max-w-[760px] select-none"
    >
      <Image
        src="/images/errors/route-landscape.svg"
        alt=""
        fill
        sizes="(min-width: 1024px) 52vw, 90vw"
        className="object-contain"
      />
      <motion.span
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.6 }}
        className="absolute inset-x-0 top-[16%] text-center font-rounded text-[clamp(5.8rem,15vw,13rem)] font-black leading-none tracking-[-.07em] text-[#a1c33b]"
      >
        404
      </motion.span>
      <motion.svg
        viewBox="0 0 680 510"
        fill="none"
        className="pointer-events-none absolute inset-0 size-full"
      >
        <motion.path
          d="M82 244C28 196 116 155 155 217S235 272 244 220"
          stroke="#e87b24"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="6 9"
          initial={
            reduced ? false : { opacity: 0, strokeDashoffset: 48 }
          }
          animate={{ opacity: 1, strokeDashoffset: 0 }}
          transition={{
            duration: reduced ? 0 : 1.15,
            delay: reduced ? 0 : 0.25,
          }}
        />
      </motion.svg>
      <motion.div
        initial={reduced ? false : { x: -24, opacity: 0, rotate: -8 }}
        animate={{ x: 0, opacity: 1, rotate: -4 }}
        transition={{
          duration: reduced ? 0 : 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute bottom-[13%] left-[20%] z-10 aspect-[440/280] w-[61%]"
      >
        <motion.div
          animate={
            reduced
              ? undefined
              : { y: [0, -6, 0], rotate: [0, 1.5, 0] }
          }
          transition={{
            duration: 2.3,
            delay: 0.85,
            repeat: 1,
            ease: "easeInOut",
          }}
          className="relative size-full"
        >
          <Image
            src="/images/errors/lost-school-bus.svg"
            alt=""
            fill
            sizes="(min-width: 1024px) 32vw, 55vw"
            className="object-contain"
          />
        </motion.div>
      </motion.div>
      <motion.div
        initial={
          reduced ? false : { scale: 0.75, opacity: 0, rotate: 10 }
        }
        animate={{ scale: 1, opacity: 1, rotate: 5 }}
        transition={{
          duration: reduced ? 0 : 0.5,
          delay: reduced ? 0 : 0.35,
        }}
        className="absolute right-[6%] bottom-[17%] z-20 aspect-[3/4] w-[19%]"
      >
        <Image
          src="/images/errors/wrong-turn-sign.svg"
          alt=""
          fill
          sizes="150px"
          className="object-contain"
        />
      </motion.div>
      {stars.map(({ position, delay }) => (
        <motion.svg
          key={position}
          viewBox="0 0 48 48"
          className={`absolute ${position}`}
          initial={reduced ? false : { scale: 0, rotate: -15 }}
          animate={
            reduced
              ? { scale: 1, rotate: 0 }
              : { scale: [0, 1.15, 1], rotate: [-15, 8, 0] }
          }
          transition={{
            duration: reduced ? 0 : 0.6,
            delay: reduced ? 0 : delay,
          }}
        >
          <path
            d="M24 2Q26 19 46 24Q26 27 24 46Q20 28 2 24Q21 20 24 2Z"
            fill="currentColor"
          />
        </motion.svg>
      ))}
    </div>
  );
}
