"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "left" | "right" | "up";
  rotate?: number;
  amount?: number;
}

function offset(direction: RevealProps["direction"]) {
  if (direction === "left") return { x: -30, y: 0 };
  if (direction === "right") return { x: 30, y: 0 };
  return { x: 0, y: 24 };
}

export function RevealDiv({
  children,
  className,
  delay = 0,
  direction = "up",
  rotate,
  amount,
}: RevealProps) {
  const start = offset(direction);
  return (
    <motion.div
      className={className}
      initial={{
        opacity: 1,
        ...start,
        ...(rotate === undefined ? {} : { rotate }),
      }}
      whileInView={{
        x: 0,
        y: 0,
        ...(rotate === undefined ? {} : { rotate: 2 }),
      }}
      viewport={{ once: true, ...(amount === undefined ? {} : { amount }) }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

export function RevealArticle({
  children,
  className,
  delay = 0,
  amount,
}: RevealProps) {
  return (
    <motion.article
      className={className}
      initial={{ opacity: 1, scale: 0.985 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true, ...(amount === undefined ? {} : { amount }) }}
      transition={{ delay }}
    >
      {children}
    </motion.article>
  );
}

export function HeroCopyMotion({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={cn("relative z-[8] pb-8", className)}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      {children}
    </motion.div>
  );
}
