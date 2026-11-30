"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { AuthRoleDefinition } from "@/types/auth";
import { cn } from "@/lib/cn";

interface AuthRoleCardProps {
  role: AuthRoleDefinition;
  title: string;
  description: string;
  compact?: boolean;
  onSelect: () => void;
  buttonRef?: React.Ref<HTMLButtonElement>;
}

export function AuthRoleCard({
  role,
  title,
  description,
  compact,
  onSelect,
  buttonRef,
}: AuthRoleCardProps) {
  const reduced = useReducedMotion();
  return (
    <motion.button
      ref={buttonRef}
      type="button"
      onClick={onSelect}
      whileHover={
        reduced
          ? undefined
          : { y: -5, rotate: compact ? 0 : role.id === "teacher" ? 0.8 : -0.5 }
      }
      whileTap={reduced ? undefined : { scale: 0.98 }}
      className={cn(
        "group relative flex min-w-0 overflow-hidden border-2 border-[#eadfce] bg-white text-start transition-colors hover:border-[#ff7900] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#ff7900]",
        compact
          ? "col-span-1 min-h-24 items-center gap-3 rounded-[24px] p-3 min-[390px]:col-span-2 lg:col-span-2 lg:col-start-2"
          : "min-h-[190px] flex-col rounded-[28px] p-4",
      )}
    >
      <span
        className={cn(
          "relative grid shrink-0 place-items-center overflow-hidden",
          role.palette,
          compact ? "size-20 rounded-[19px]" : "h-24 w-full rounded-[20px]",
        )}
      >
        <Image
          src={role.image}
          alt=""
          fill
          sizes={compact ? "80px" : "180px"}
          className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
        />
      </span>
      <span className={cn("min-w-0", compact ? "pe-8" : "mt-3")}>
        <span className="block font-rounded text-base font-bold text-[#281a13]">
          {title}
        </span>
        <span className="mt-1 block text-xs font-semibold leading-relaxed text-[#756357]">
          {description}
        </span>
      </span>
      <span className="absolute end-3 bottom-3 grid size-8 place-items-center rounded-full bg-[#fff3e5] text-[#d45d00] transition-colors group-hover:bg-[#ff7900] group-hover:text-white">
        <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
      </span>
    </motion.button>
  );
}
