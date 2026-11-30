"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Bell,
  BookOpen,
  BusFront,
  CalendarDays,
  CalendarCheck,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircleMore,
  Search,
  Settings,
  UsersRound,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

const navigation = [
  { id: "overview", icon: LayoutDashboard, target: "overview" },
  { id: "children", icon: UsersRound, target: "children" },
  { id: "transport", icon: BusFront, target: "transport" },
  { id: "academics", icon: GraduationCap, target: "academics" },
  { id: "attendance", icon: CalendarCheck, target: null },
  { id: "homework", icon: BookOpen, target: null },
  { id: "timetable", icon: CalendarDays, target: null },
  { id: "messages", icon: MessageCircleMore, target: "messages" },
  { id: "calendar", icon: CalendarDays, target: "calendar" },
  { id: "notifications", icon: Bell, target: "updates" },
  { id: "settings", icon: Settings, target: null },
] as const;

export function DashboardShell({ children }: { children: ReactNode }) {
  const t = useTranslations("ParentDashboard");
  const [active, setActive] = useState("overview");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const mobile = useRef<HTMLDialogElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const search = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.slice(1);
      setActive(
        navigation.find((item) => item.target === id)?.id ?? "overview",
      );
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    const dismiss = (e: PointerEvent) => {
      if (!search.current?.contains(e.target as Node)) setSearchOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);

  function closeMenu() {
    mobile.current?.close();
  }
  function navContent() {
    return (
      <>
        <div className="flex items-center justify-center px-3 pb-8 pt-3">
          <BrandLogo />
        </div>
        <nav aria-label={t("navigation")} className="flex flex-col gap-1.5">
          {navigation.map(({ id, icon: Icon, target }) => {
            const selected = active === id;
            const style = `flex min-h-11 items-center gap-3 rounded-[14px] px-3.5 py-2.5 text-sm font-extrabold transition-colors ${selected ? "bg-[#678b12] text-white" : "text-[#48382d] hover:bg-[#eee5d7]"}`;
            return target ? (
              <a
                key={id}
                href={`#${target}`}
                aria-current={selected ? "location" : undefined}
                onClick={() => {
                  setActive(id);
                  closeMenu();
                }}
                className={style}
              >
                <Icon size={20} aria-hidden="true" />
                <span className="flex-1">{t(`nav.${id}`)}</span>
                {id === "messages" && (
                  <span className="size-2 rounded-full bg-[#ed7008]" />
                )}
              </a>
            ) : (
              <span
                key={id}
                title={t("planned")}
                className={`${style} cursor-default opacity-55 hover:bg-transparent`}
              >
                <Icon size={20} aria-hidden="true" />
                <span className="flex-1">{t(`nav.${id}`)}</span>
                <span className="text-[9px] font-bold">{t("soon")}</span>
              </span>
            );
          })}
        </nav>
        <div className="mt-auto pt-8">
          <Link
            href="/#contact"
            className="flex items-center gap-3 rounded-2xl border border-[#ebdfc8] bg-[#f8efdd] p-3 text-[#48382d] hover:bg-[#f1e5ca]"
            onClick={closeMenu}
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#fffdf7] text-[#a75213]">
              <CircleHelp size={21} />
            </span>
            <span className="min-w-0 flex-1">
              <strong className="block text-sm">{t("support")}</strong>
              <small className="text-xs text-[#78685b]">
                {t("supportText")}
              </small>
            </span>
            <ChevronRight size={16} className="rtl:rotate-180" />
          </Link>
          <Link
            href="/"
            className="mt-3 flex items-center gap-2 px-3 py-2 text-xs font-bold text-[#925126]"
            onClick={closeMenu}
          >
            <LogOut size={16} />
            {t("leaveDemo")}
          </Link>
        </div>
      </>
    );
  }
  const filtered = navigation.filter(
    (item) =>
      item.target &&
      t(`nav.${item.id}`)
        .toLocaleLowerCase()
        .includes(query.trim().toLocaleLowerCase()),
  );
  return (
    <div id="top" className="min-h-dvh bg-[#fbf8f3] text-[#281a13] lg:grid lg:grid-cols-[248px_minmax(0,1fr)] 2xl:grid-cols-[270px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-dvh flex-col overflow-y-auto border-e border-[#eee3d4] bg-[#f7f1e7] p-4 lg:flex">
        {navContent()}
      </aside>
      <dialog
        ref={mobile}
        onClose={() => openButton.current?.focus()}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeMenu();
        }}
        className="fixed inset-y-0 start-0 end-auto m-0 h-dvh max-h-none w-[min(320px,90vw)] max-w-none bg-[#f7f1e7] p-4 text-[#281a13] backdrop:bg-[#281a13]/45 lg:hidden"
      >
        <div className="flex min-h-full flex-col">
          <button
            type="button"
            onClick={closeMenu}
            aria-label={t("closeMenu")}
            className="ms-auto grid size-10 place-items-center rounded-xl bg-white"
          >
            <X size={21} />
          </button>
          {navContent()}
        </div>
      </dialog>
      <div className="min-w-0 px-4 pb-6 sm:px-6 xl:px-8">
        <header className="flex flex-wrap items-center justify-between gap-3 py-5 sm:py-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              ref={openButton}
              type="button"
              onClick={() => mobile.current?.showModal()}
              aria-label={t("openMenu")}
              className="grid size-11 shrink-0 place-items-center rounded-xl border border-[#eadfce] bg-white lg:hidden"
            >
              <Menu size={22} />
            </button>
            <div>
              <h1 className="font-rounded text-[clamp(1.45rem,2.3vw,2.25rem)] font-bold leading-tight tracking-tight rtl:tracking-normal">
                {t("greeting")} <span aria-hidden="true">👋</span>
              </h1>
              <p className="mt-1 text-sm text-[#786b61]">{t("subtitle")}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div ref={search} className="relative hidden sm:block">
              <div className="flex h-11 items-center gap-2 rounded-2xl border border-[#eadfce] bg-white px-3">
                <Search size={18} className="text-[#745a48]" />
                <input
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  onFocus={() => setSearchOpen(true)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setSearchOpen(false);
                  }}
                  placeholder={t("search")}
                  aria-label={t("search")}
                  className="w-28 bg-transparent text-sm outline-none xl:w-36"
                />
              </div>
              {searchOpen && (
                <div className="absolute end-0 top-full z-30 mt-2 w-56 rounded-2xl border border-[#eadfce] bg-white p-2 shadow-lg">
                  {filtered.length ? (
                    filtered.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.target}`}
                        onClick={() => {
                          setSearchOpen(false);
                          setActive(item.id);
                          setQuery("");
                        }}
                        className="block rounded-xl px-3 py-2 text-sm hover:bg-[#eef4d9]"
                      >
                        {t(`nav.${item.id}`)}
                      </a>
                    ))
                  ) : (
                    <p className="p-2 text-sm text-[#786b61]">
                      {t("noResults")}
                    </p>
                  )}
                </div>
              )}
            </div>
            <span className="hidden h-11 items-center gap-2 rounded-2xl border border-[#eadfce] bg-white px-3 text-xs font-bold 2xl:flex">
              <CalendarDays size={17} className="text-[#9f551c]" />
              {t("demoDate")}
            </span>
            <a
              href="#updates"
              aria-label={t("nav.notifications")}
              className="relative grid size-11 place-items-center rounded-2xl border border-[#eadfce] bg-white"
            >
              <Bell size={20} />
              <span className="absolute -end-1 -top-1 grid size-5 place-items-center rounded-full bg-[#d95c00] text-[10px] font-bold text-white">
                3
              </span>
            </a>
            <LanguageSwitcher />
            <details className="relative">
              <summary
                aria-label={t("profile")}
                className="flex h-11 cursor-pointer list-none items-center gap-2 rounded-2xl border border-[#eadfce] bg-white pe-2 ps-1 [&::-webkit-details-marker]:hidden"
              >
                <span className="grid size-9 place-items-center rounded-full bg-[#e5edbf] text-sm font-black text-[#446515]">
                  A
                </span>
                <ChevronDown size={15} />
              </summary>
              <div className="absolute end-0 top-full z-30 mt-2 w-44 rounded-2xl border border-[#eadfce] bg-white p-3 shadow-lg">
                <p className="text-sm font-bold">{t("profile")}</p>
                <p className="text-xs text-[#786b61]">{t("demo")}</p>
                <Link
                  href="/"
                  className="mt-3 block text-sm font-bold text-[#aa4a12]"
                >
                  {t("leaveDemo")}
                </Link>
              </div>
            </details>
          </div>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
