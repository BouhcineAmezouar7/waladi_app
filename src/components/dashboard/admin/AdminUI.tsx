"use client";
import { useRef, useState, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight, Info, Search, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { LocalText } from "@/data/admin-dashboard";
export const primary = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#c95700] px-4 py-2 text-sm font-bold text-white hover:bg-[#a74400] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a74400] disabled:opacity-50";
export const secondary = "inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-[#e5daca] bg-white px-3 py-2 text-sm font-bold text-[#496718] hover:bg-[#eff5d9] focus-visible:outline-2 focus-visible:outline-[#678b12] disabled:opacity-40";
export const field = "min-h-11 w-full min-w-0 rounded-xl border border-[#e5daca] bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#9bb63d]";
export function useAdminText() { const t = useTranslations("AdminDashboard"); const locale = useLocale(); const lang = locale.startsWith("ar") ? "ar" : "en"; const region = lang === "ar" ? "ar-MA" : "en-MA"; return { t, lang, text: (v: LocalText) => v[lang], num: (n: number) => new Intl.NumberFormat(region).format(n), date: (v: string) => new Intl.DateTimeFormat(region, { dateStyle: "medium", timeZone: "Africa/Casablanca" }).format(new Date(v)), dateTime: (v: string) => new Intl.DateTimeFormat(region, { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Casablanca" }).format(new Date(v)) }; }
export function Panel({ title, action, children, className = "" }: {
    title?: ReactNode;
    action?: ReactNode;
    children: ReactNode;
    className?: string;
}) { return <section className={`min-w-0 rounded-[22px] border border-[#eadfce] bg-[#fffdf9] p-4 shadow-[0_3px_9px_#50311b07] sm:p-5 ${className}`}>{(title || action) && <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><h2 className="font-rounded text-lg font-bold sm:text-xl">{title}</h2>{action}</div>}{children}</section>; }
export function Page({ description, children, action }: {
    description?: string;
    children: ReactNode;
    action?: ReactNode;
}) { return <div className="grid gap-5"><div className="flex flex-wrap items-center justify-between gap-3">{description && <p className="max-w-3xl text-sm leading-relaxed text-[#786b61]">{description}</p>}{action}</div>{children}</div>; }
export function Notice({ children }: {
    children: ReactNode;
}) { return <div className="flex items-start gap-2 rounded-xl bg-[#f4efd9] px-3 py-2.5 text-xs font-semibold leading-relaxed text-[#6b5930]"><Info size={16} className="mt-0.5 shrink-0" aria-hidden="true"/>{children}</div>; }
export function Pill({ value }: {
    value: string;
}) { const { t } = useAdminText(); const tone = ["suspended", "rejected", "high"].includes(value) ? "bg-[#fce3de] text-[#a13a2d]" : ["pending", "open", "inReview", "medium"].includes(value) ? "bg-[#fff0cf] text-[#94500d]" : "bg-[#edf4d2] text-[#426410]"; return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${tone}`}>{t(value)}</span>; }
export function ViewLink({ href, label }: {
    href: string;
    label: string;
}) { return <Link href={href} className="inline-flex items-center gap-1.5 rounded-full bg-[#eff5d9] px-3 py-2 text-xs font-bold text-[#486914] hover:bg-[#e3efc1]">{label}<ArrowUpRight size={14} className="rtl:-scale-x-100"/></Link>; }
export function ConfirmAction({ label, onConfirm, danger = false }: {
    label: string;
    onConfirm: () => void;
    danger?: boolean;
}) { const { t } = useAdminText(); const ref = useRef<HTMLDialogElement>(null); const trigger = useRef<HTMLButtonElement>(null); return <><button ref={trigger} type="button" className={danger ? `${secondary} text-[#a13a2d]` : secondary} onClick={() => ref.current?.showModal()}>{label}</button><dialog ref={ref} onClose={() => trigger.current?.focus()} onClick={e => { if (e.target === e.currentTarget)
    ref.current?.close(); }} aria-label={t("confirm")} className="m-auto w-[calc(100%_-_2rem)] max-w-[420px] rounded-3xl border border-[#eadfce] bg-[#fffdf9] p-6 text-[#281a13] backdrop:bg-[#281a13]/50"><h2 className="font-rounded text-xl font-bold">{t("confirm")}: {label}</h2><p className="my-4 text-sm leading-relaxed text-[#786b61]">{t("confirmDesc")}</p><div className="flex flex-wrap justify-end gap-2"><button type="button" className={secondary} onClick={() => ref.current?.close()}>{t("cancel")}</button><button type="button" className={primary} onClick={() => { ref.current?.close(); onConfirm(); }}>{t("confirm")}</button></div></dialog></>; }
export type Row = {
    id: string;
    search: string;
    status?: string;
    cells: ReactNode[];
};
export function Records({ headers, rows, statuses = [] }: {
    headers: string[];
    rows: Row[];
    statuses?: string[];
}) { const { t, num } = useAdminText(); const [query, setQuery] = useState(""); const [status, setStatus] = useState(""); const [page, setPage] = useState(1); const filtered = rows.filter(r => (!status || r.status === status) && r.search.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())); const total = Math.max(1, Math.ceil(filtered.length / 6)); const current = Math.min(page, total); return <><div className="mb-4 flex flex-wrap gap-2"><label className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-[#e5daca] bg-white px-3"><Search size={17} className="shrink-0 text-[#786b61]"/><input aria-label={t("searchRecords")} value={query} onChange={e => { setQuery(e.target.value); setPage(1); }} placeholder={t("searchRecords")} className="min-h-11 min-w-0 w-full text-sm outline-none"/></label>{statuses.length > 0 && <select aria-label={t("filter")} className={`${field} sm:w-auto`} value={status} onChange={e => { setStatus(e.target.value); setPage(1); }}><option value="">{t("all")}</option>{statuses.map(s => <option key={s} value={s}>{t(s)}</option>)}</select>}</div><div className="overflow-x-auto rounded-xl"><table className="w-full min-w-[560px] text-start text-sm"><thead className="bg-[#f7f0e4] text-[#6b5647]"><tr>{headers.map((h, i) => <th key={i} scope="col" className="px-3 py-3 text-start font-bold">{h}</th>)}</tr></thead><tbody>{filtered.slice((current - 1) * 6, current * 6).map(r => <tr key={r.id} className="border-b border-[#eee5d8] last:border-0 hover:bg-[#fbf8f2]">{r.cells.map((c, i) => <td key={i} className="px-3 py-3 align-middle">{c}</td>)}</tr>)}</tbody></table></div>{!filtered.length && <p className="p-8 text-center text-sm text-[#786b61]">{t("empty")}</p>}<div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#786b61]"><span>{t("count", { count: filtered.length })}</span><div className="flex items-center gap-2"><button aria-label={t("previous")} className={secondary} disabled={current === 1} onClick={() => setPage(current - 1)}><ChevronLeft size={17} className="rtl:rotate-180"/></button><span>{t("pageCount", { page: num(current), total: num(total) })}</span><button aria-label={t("next")} className={secondary} disabled={current === total} onClick={() => setPage(current + 1)}><ChevronRight size={17} className="rtl:rotate-180"/></button></div></div></>; }
export const tones = ["bg-[#eff5d9] text-[#527c18]", "bg-[#fff0cf] text-[#94500d]", "bg-[#e2f1f8] text-[#246581]", "bg-[#f3e8fa] text-[#78429c]", "bg-[#fce6d7] text-[#a74c18]"];
