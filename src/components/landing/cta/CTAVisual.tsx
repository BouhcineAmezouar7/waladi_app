"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { FloatingArtwork } from "@/components/ui/FloatingArtwork";

export function CTAVisual() {
  const t = useTranslations("CTA");
  const reduced = useReducedMotion();

  return (
    <div className="relative min-h-[360px] self-end sm:min-h-[410px] lg:min-h-[560px]">
      <div className="absolute bottom-[-28%] left-1/2 size-[420px] -translate-x-1/2 rounded-full bg-[#cdec48] sm:size-[560px]" />
      <FloatingArtwork
        className="absolute inset-0 z-10"
        distance={5}
        duration={5.1}
      >
        <Image
          src="/images/cta/celebrating-children.png"
          alt={t("photoAlt")}
          fill
          className="object-contain object-bottom"
          sizes="(max-width: 1024px) 80vw, 660px"
        />
      </FloatingArtwork>
      <motion.div
        aria-hidden="true"
        className="absolute right-[2%] top-[8%] z-20 size-24 sm:size-32"
        animate={
          reduced
            ? { y: 0, rotate: 8 }
            : { y: [0, -9, 0], rotate: [6, 12, 6] }
        }
        transition={{
          duration: 3.8,
          repeat: reduced ? 0 : Infinity,
          ease: "easeInOut",
        }}
      >
        <Image
          src="/images/generated/celebration-rosette.png"
          alt=""
          fill
          className="object-contain drop-shadow-[0_8px_7px_#7c310026]"
          sizes="140px"
        />
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="absolute bottom-[3%] left-[-4%] z-20 h-24 w-36 sm:h-32 sm:w-48"
        animate={
          reduced
            ? { y: 0, rotate: -8 }
            : { y: [0, -7, 0], rotate: [-10, -5, -10] }
        }
        transition={{
          duration: 4.4,
          delay: 0.4,
          repeat: reduced ? 0 : Infinity,
          ease: "easeInOut",
        }}
      >
        <Image
          src="/images/generated/graduation-cap-diploma.png"
          alt=""
          fill
          className="object-contain drop-shadow-[0_8px_7px_#7c310026]"
          sizes="200px"
        />
      </motion.div>
    </div>
  );
}
