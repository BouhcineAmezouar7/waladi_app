"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function ServiceReveal({ children, className, index }: { children: ReactNode; className?: string; index: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.article className={className} initial={false} whileInView={reduceMotion ? undefined : { opacity: [0.84, 1], y: [12, 0] }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.48, delay: Math.min(index * 0.07, 0.28), ease: "easeOut" }}>
      {children}
    </motion.article>
  );
}
