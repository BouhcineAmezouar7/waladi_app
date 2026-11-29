"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

interface HeroDecoration {
  name: string;
  src: string;
  position: string;
  rotate: number;
  delay: number;
  floatDistance?: number;
  driftDistance?: number;
  duration?: number;
}

const decorations: HeroDecoration[] = [
  {
    name: "cream and orange paper plane",
    src: "/images/decorations/paper-plane-cream-orange.png",
    position: "left-[-2%] top-[4%] w-[24%]",
    rotate: 12,
    delay: 0.28,
    floatDistance: 9,
    driftDistance: 7,
    duration: 4.6,
  },
  {
    name: "star",
    src: "/images/decorations/star.png",
    position: "left-[36%] top-[1%] w-[11%]",
    rotate: -13,
    delay: 0.38,
    duration: 3.2,
  },
  {
    name: "backpack",
    src: "/images/decorations/backpack.png",
    position: "right-[1%] top-[3%] w-[16%]",
    rotate: 12,
    delay: 0.48,
    duration: 3.7,
  },
  {
    name: "kite",
    src: "/images/decorations/kite-orange-lime.png",
    position: "right-[28%] top-[-1%] w-[12%]",
    rotate: 8,
    delay: 0.58,
    floatDistance: 8,
    driftDistance: -5,
    duration: 4.1,
  },
  {
    name: "book",
    src: "/images/decorations/book.png",
    position: "right-[-1%] bottom-[17%] w-[15%]",
    rotate: -9,
    delay: 0.67,
    duration: 3.5,
  },
  {
    name: "pencil",
    src: "/images/decorations/pencil.png",
    position: "bottom-[5%] left-[2%] w-[11%]",
    rotate: -20,
    delay: 0.76,
    duration: 3.4,
  },
  {
    name: "lime paper plane",
    src: "/images/decorations/paper-plane-lime.png",
    position: "bottom-[1%] right-[1%] w-[20%]",
    rotate: -12,
    delay: 0.86,
    floatDistance: 10,
    driftDistance: -8,
    duration: 5,
  },
];

export function HeroDecorations() {
  const reduced = useReducedMotion();

  return decorations.map(
    ({
      name,
      src,
      position,
      rotate,
      delay,
      floatDistance = 7,
      driftDistance = 3,
      duration = 3.6,
    }) => (
      <motion.div
        key={name}
        aria-hidden="true"
        className={`pointer-events-none absolute z-[6] aspect-square ${position}`}
        initial={
          reduced ? false : { opacity: 0, scale: 0.58, rotate: rotate - 10 }
        }
        animate={{ opacity: 1, scale: 1, rotate }}
        transition={{
          duration: reduced ? 0 : 0.58,
          delay: reduced ? 0 : delay,
          ease: "backOut",
        }}
      >
        <motion.div
          className="relative size-full"
          animate={
            reduced
              ? { x: 0, y: 0, rotate: 0 }
              : {
                  x: [0, driftDistance, 0],
                  y: [0, -floatDistance, 0],
                  rotate: [0, 3, 0],
                }
          }
          transition={{
            duration,
            repeat: reduced ? 0 : Infinity,
            delay: reduced ? 0 : delay + 0.55,
            ease: "easeInOut",
          }}
        >
          <Image
            src={src}
            alt=""
            fill
            sizes="(min-width: 1024px) 11vw, 20vw"
            className="object-contain drop-shadow-[0_6px_5px_#71471b24]"
          />
        </motion.div>
      </motion.div>
    ),
  );
}
