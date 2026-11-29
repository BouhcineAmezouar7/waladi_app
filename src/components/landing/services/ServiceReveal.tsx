"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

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

// Sections may have been merged or renamed. Link only to a real section.
export function ServiceExploreLink({
  title,
  targets,
  className,
}: {
  title: string;
  targets: string[];
  className?: string;
}) {
  const [target, setTarget] = useState<string | null>(null);
  useEffect(() => {
    const resolve = () =>
      setTarget(
        [...targets, "contact"].find((id) => document.getElementById(id)) ??
          null,
      );
    resolve();
    // Account for sections streamed into the page after the first render.
    const observer = new MutationObserver(resolve);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [targets]);
  if (!target) return null;
  const label = target === "contact" ? "Ask about this" : "Explore feature";
  return (
    <a
      href={`#${target}`}
      aria-label={`${label}: ${title}`}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-full bg-white/85 py-2 pl-4 pr-2 text-xs font-extrabold transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
        className,
      )}
    >
      {label}
      <span className="grid size-7 place-items-center rounded-full bg-white motion-safe:transition-transform motion-safe:group-hover:-rotate-12">
        <ArrowUpRight size={17} strokeWidth={2.2} aria-hidden="true" />
      </span>
    </a>
  );
}
