"use client";

import type { ReactNode } from "react";
import { ArrowUpRight, Info, Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export const primary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#c95700] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#a74400] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a74400] disabled:opacity-50";
export const secondary =
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-[#e5daca] bg-white px-3 py-2 text-sm font-bold text-[#496718] hover:bg-[#eff5d9] focus-visible:outline-2 focus-visible:outline-[#678b12] disabled:opacity-40";
export const field =
  "min-h-11 w-full min-w-0 rounded-xl border border-[#e5daca] bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#9bb63d]";
export function useSchoolText() {
  const t = useTranslations("SchoolDashboard");
  const text = (value: string) =>
    value.startsWith("@") && t.has(`v_${value.slice(1)}`)
      ? t(`v_${value.slice(1)}`)
      : value;
  return { t, text };
}
export function Panel({
  title,
  action,
  children,
  className = "",
}: {
  title?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`min-w-0 rounded-[23px] border border-[#eadfce] bg-[#fffdf9] p-4 shadow-[0_3px_9px_#50311b07] sm:p-5 ${className}`}
    >
      {(title || action) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-rounded text-lg font-bold sm:text-xl">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
export function DemoNotice() {
  const { t } = useSchoolText();
  return (
    <div className="flex items-center gap-2 rounded-xl bg-[#f4efd9] px-3 py-2 text-xs font-medium text-[#6b5930]">
      <Info size={15} className="shrink-0" aria-hidden="true" />
      {t("demoDetail")}
    </div>
  );
}
export function Page({
  module,
  action,
  children,
}: {
  module: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  const { t } = useSchoolText();
  return (
    <div className="grid gap-5 pb-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <p className="max-w-2xl text-sm leading-relaxed text-[#786b61]">
          {t(`${module}Desc`)}
        </p>
        {action}
      </div>
      <DemoNotice />
      {children}
    </div>
  );
}
export function Pill({ value }: { value: string }) {
  const { text } = useSchoolText();
  const tone = ["@absent", "@rejected", "@maintenance", "@expired"].includes(
    value,
  )
    ? "bg-[#fce3de] text-[#a13a2d]"
    : [
          "@pending",
          "@late",
          "@draft",
          "@upcoming",
          "@inactive",
          "@parked",
        ].includes(value)
      ? "bg-[#fff0cf] text-[#94500d]"
      : "bg-[#edf4d2] text-[#426410]";
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${tone}`}
    >
      {text(value)}
    </span>
  );
}
export function ViewLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 rounded-full bg-[#eff5d9] px-3 py-1.5 text-xs font-bold text-[#486914] hover:bg-[#e3efc1]"
    >
      {label}
      <ArrowUpRight size={14} className="rtl:-scale-x-100" />
    </Link>
  );
}
export function SearchField({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const { t } = useSchoolText();
  return (
    <label className="flex min-w-0 items-center gap-2 rounded-xl border border-[#e5daca] bg-white px-3">
      <Search size={17} className="shrink-0 text-[#786b61]" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t("searchRecords")}
        aria-label={t("searchRecords")}
        className="min-h-11 min-w-0 w-full text-sm outline-none"
      />
    </label>
  );
}
export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  const { t } = useSchoolText();
  return (
    <div className="max-w-full overflow-x-auto overscroll-x-contain rounded-xl">
      <table className="w-full min-w-[460px] text-start text-sm">
        <thead className="bg-[#f7f0e4] text-[#6b5647]">
          <tr>
            {head.map((label, i) => (
              <th
                key={i}
                scope="col"
                className="px-3 py-3 text-start font-bold whitespace-nowrap"
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className="border-b border-[#eee5d8] last:border-0 hover:bg-[#fbf8f2]"
            >
              {row.map((cell, j) => (
                <td key={j} className="px-3 py-3 align-middle">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && (
        <p className="p-8 text-center text-sm text-[#786b61]">{t("empty")}</p>
      )}
    </div>
  );
}
