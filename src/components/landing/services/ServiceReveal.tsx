"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function ServiceReveal({
  children,
  className,
  index,
}: {
  children: ReactNode;
  className?: string;
  index: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.article
      className={className}
      initial={false}
      whileInView={reduced ? undefined : { opacity: [0.85, 1], y: [10, 0] }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.07, 0.28),
        ease: "easeOut",
      }}
    >
      {children}
    </motion.article>
  );
}
