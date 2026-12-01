"use client";

import type { ReactNode } from "react";
import { ArrowUpRight, Info } from "lucide-react";
import { Link } from "@/i18n/navigation";

export const primary =
  "inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-[#c95700] px-5 py-3 text-sm font-extrabold text-white hover:bg-[#a74400] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a74400] disabled:cursor-not-allowed disabled:opacity-50";
export const secondary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#dfd2c1] bg-white px-4 py-2 text-sm font-bold text-[#496718] hover:bg-[#eff5d9] focus-visible:outline-2 focus-visible:outline-[#678b12] disabled:opacity-50";
export const field =
  "min-h-12 w-full rounded-xl border border-[#dfd2c1] bg-white px-3 py-3 text-sm focus:outline-2 focus:outline-[#678b12]";

export function Panel({ title, action, children, className = "" }: { title?: ReactNode; action?: ReactNode; children: ReactNode; className?: string }) {
  return <section className={`min-w-0 rounded-[23px] border border-[#eadfce] bg-[#fffdf9] p-4 shadow-[0_3px_9px_#50311b07] sm:p-5 ${className}`}>{(title || action) && <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><h2 className="font-rounded text-lg font-bold sm:text-xl">{title}</h2>{action}</div>}{children}</section>;
}

export function ViewLink({ href, label }: { href: string; label: string }) {
  return <Link href={href} className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#eff5d9] px-3 py-2 text-xs font-bold text-[#486914] hover:bg-[#e3efc1]">{label}<ArrowUpRight size={15} className="rtl:-scale-x-100" aria-hidden="true" /></Link>;
}

export function Notice({ children }: { children: ReactNode }) {
  return <div className="flex items-start gap-2 rounded-xl bg-[#fff0cf] p-3 text-sm font-semibold text-[#734509]"><Info size={18} className="mt-0.5 shrink-0" aria-hidden="true" />{children}</div>;
}

export function Pill({ children, tone = "green" }: { children: ReactNode; tone?: "green" | "orange" | "neutral" }) {
  const colors = tone === "green" ? "bg-[#edf4d2] text-[#426410]" : tone === "orange" ? "bg-[#fff0cf] text-[#94500d]" : "bg-[#eee8df] text-[#645448]";
  return <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-extrabold ${colors}`}>{children}</span>;
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-xl border border-dashed border-[#dfd2c1] p-7 text-center text-sm text-[#786b61]">{children}</p>;
}
