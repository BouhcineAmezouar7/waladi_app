import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export function SectionEyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("mb-4 text-[13px] font-black uppercase tracking-[.16em] text-[#5b7518] rtl:tracking-normal", className)}>
      {children}
    </p>
  );
}

interface SectionTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
}

export function SectionTitle({ children, className, ...props }: SectionTitleProps) {
  return (
    <h2
      className={cn("m-0 font-display text-[43px] font-extrabold leading-[.99] tracking-[-.045em] [&_span]:text-brand-orange sm:text-[clamp(48px,5vw,72px)]", className)}
      {...props}
    >
      {children}
    </h2>
  );
}

export const sectionLeadClass = "text-lg leading-relaxed text-brand-muted";
