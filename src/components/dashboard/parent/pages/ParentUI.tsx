"use client";
import Image from "next/image";
import { useState, type ReactNode } from "react";
import { ArrowRight, Search, Info } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { parentChildren } from "@/data/parent-dashboard";
export type ChildId = (typeof parentChildren)[number]["id"];
export const button =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#c95700] px-4 py-2 text-sm font-bold text-white hover:bg-[#a84200] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a84200] disabled:opacity-50";
export const secondary =
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-[#e5daca] bg-white px-3 py-2 text-sm font-bold text-[#486914] hover:bg-[#eff5d9] focus-visible:outline-2 focus-visible:outline-[#678b12]";
export const field =
  "min-h-11 w-full rounded-xl border border-[#e5daca] bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#a2bf4d]";
export function Page({
  title,
  description,
  action,
  children,
}: {
  title: string;
  description: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  const p = useTranslations("ParentPages");
  return (
    <div className="grid gap-5 pb-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-[#627b24]">{p("workspace")}</p>
          <h2 className="mt-1 font-rounded text-3xl font-bold sm:text-4xl">
            {title}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-[#786b61]">
            {description}
          </p>
        </div>
        {action}
      </div>
      <div className="flex items-center gap-2 rounded-xl border border-[#e6dfb8] bg-[#f6f2d9] px-3 py-2 text-xs text-[#65562e]">
        <Info size={16} className="shrink-0" />
        {p("demo")}
      </div>
      {children}
    </div>
  );
}
export function Panel({
  title,
  action,
  children,
  className = "",
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`min-w-0 rounded-[24px] border border-[#eadfce] bg-[#fffdf9] p-4 shadow-[0_3px_10px_#50311b06] sm:p-6 ${className}`}
    >
      {(title || action) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          {title && <h3 className="font-rounded text-xl font-bold">{title}</h3>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
export function Pill({
  children,
  tone = "green",
}: {
  children: ReactNode;
  tone?: "green" | "orange" | "purple" | "red";
}) {
  return (
    <span
      className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-bold ${{ green: "bg-[#eff5d9] text-[#486914]", orange: "bg-[#fff0cf] text-[#9b500e]", purple: "bg-[#f4eafa] text-[#7850a1]", red: "bg-[#fde5e0] text-[#a1392a]" }[tone]}`}
    >
      {children}
    </span>
  );
}
export function Stat({
  label,
  value,
  detail,
}: {
  label: string;
  value: ReactNode;
  detail?: string;
}) {
  return (
    <Panel>
      <p className="text-sm font-bold text-[#786b61]">{label}</p>
      <p className="mt-2 font-rounded text-3xl font-bold text-[#486914]">
        {value}
      </p>
      {detail && <p className="mt-1 text-xs text-[#786b61]">{detail}</p>}
    </Panel>
  );
}
export function ChildPicker({
  value,
  onChange,
}: {
  value: ChildId;
  onChange: (id: ChildId) => void;
}) {
  const t = useTranslations("ParentDashboard");
  const p = useTranslations("ParentPages");
  return (
    <div
      role="group"
      aria-label={p("selectChild")}
      className="flex flex-wrap gap-2"
    >
      {parentChildren.map((c) => (
        <button
          key={c.id}
          type="button"
          aria-pressed={value === c.id}
          onClick={() => onChange(c.id)}
          className={`flex items-center gap-2 rounded-2xl border p-2 pe-4 text-sm font-bold ${value === c.id ? "border-[#9bb63d] bg-[#eff5d9]" : "border-[#e5daca] bg-white"}`}
        >
          <span
            className={`relative size-9 overflow-hidden rounded-full ${c.avatar}`}
          >
            <Image
              src={c.image}
              alt=""
              fill
              sizes="36px"
              className="object-cover"
            />
          </span>
          {t(`children.${c.id}`)}
        </button>
      ))}
    </div>
  );
}
export function useChild() {
  return useState<ChildId>("yassine");
}
export function SearchField({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const p = useTranslations("ParentPages");
  return (
    <label className="flex items-center gap-2 rounded-xl border border-[#e5daca] bg-white px-3">
      <Search size={18} className="text-[#786b61]" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={p("search")}
        placeholder={p("search")}
        className="min-h-11 min-w-0 w-full bg-transparent text-sm outline-none"
      />
    </label>
  );
}
export function Empty() {
  const p = useTranslations("ParentPages");
  return (
    <p className="rounded-xl bg-[#f7f1e7] p-6 text-center text-sm text-[#786b61]">
      {p("empty")}
    </p>
  );
}
export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className={secondary}>
      <ArrowRight size={16} className="rotate-180 rtl:rotate-0" />
      {label}
    </Link>
  );
}
export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="max-w-full overflow-x-auto overscroll-x-contain">
      <table className="w-full min-w-[420px] text-start text-sm">
        <thead className="bg-[#f7f1e7] text-[#675447]">
          <tr>
            {head.map((h) => (
              <th
                key={h}
                scope="col"
                className="px-4 py-3 text-start font-bold whitespace-nowrap"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-[#eee5d8] last:border-0">
              {r.map((c, j) => (
                <td key={j} className="px-4 py-3.5 align-middle">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
