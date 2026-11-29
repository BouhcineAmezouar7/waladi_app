"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface FloatingArtworkProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  duration?: number;
  rotate?: number;
}

export function FloatingArtwork({
  children,
  className,
  delay = 0,
  distance = 7,
  duration = 4.2,
  rotate = 1.5,
}: FloatingArtworkProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={cn("will-change-transform", className)}
      animate={
        reduced
          ? { y: 0, rotate: 0 }
          : { y: [0, -distance, 0], rotate: [0, rotate, 0] }
      }
      transition={{
        duration: reduced ? 0 : duration,
        delay: reduced ? 0 : delay,
        repeat: reduced ? 0 : Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}
