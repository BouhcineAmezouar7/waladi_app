import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface AppButtonProps {
  children: ReactNode;
  href?: string;
  secondary?: boolean;
  className?: string;
}

export function AppButton({
  children,
  href = "#contact",
  secondary = false,
  className,
}: AppButtonProps) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex min-h-14 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-brand-orange px-7 text-[17px] font-black text-white shadow-button transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-brand-orange-dark hover:shadow-[0_16px_30px_rgba(255,121,0,.28)]",
        secondary && "border-[1.5px] border-[#9f8d82] bg-transparent text-brand-ink shadow-none hover:border-brand-ink hover:bg-white hover:shadow-none",
        className,
      )}
    >
      {children}
    </a>
  );
}
