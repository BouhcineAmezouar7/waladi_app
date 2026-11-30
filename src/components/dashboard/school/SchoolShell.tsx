"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  Bell,
  BookOpen,
  BusFront,
  CalendarDays,
  CalendarCheck,
  ChartColumn,
  ChevronDown,
  CircleHelp,
  ClipboardList,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Mail,
  Megaphone,
  Menu,
  School,
  Search,
  Settings,
  UsersRound,
  X,
  BriefcaseBusiness,
  Route,
  UserRoundPlus,
  MapPin,
  Inbox,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useSchoolDemo } from "./SchoolDemoProvider";
import { useSchoolText } from "./SchoolUI";

const nav = [
  { id: "overview", path: "", icon: LayoutDashboard },
  { id: "students", path: "/students", icon: UsersRound },
  { id: "parents", path: "/parents", icon: UsersRound },
  { id: "teachers", path: "/teachers", icon: GraduationCap },
  { id: "staff", path: "/staff", icon: BriefcaseBusiness },
  { id: "classes", path: "/classes", icon: School },
  { id: "subjects", path: "/subjects", icon: BookOpen },
  { id: "years", path: "/academic-years", icon: CalendarDays },
  { id: "attendance", path: "/attendance", icon: CalendarCheck },
  { id: "academics", path: "/academics", icon: ChartColumn },
  { id: "timetables", path: "/timetables", icon: CalendarDays },
  { id: "transport", path: "/transport", icon: BusFront },
  { id: "messages", path: "/messages", icon: Mail },
  { id: "announcements", path: "/announcements", icon: Megaphone },
  { id: "calendar", path: "/calendar", icon: CalendarDays },
  { id: "requests", path: "/requests", icon: Inbox },
  { id: "reports", path: "/reports", icon: ClipboardList },
  { id: "invitations", path: "/invitations", icon: UserRoundPlus },
  { id: "notifications", path: "/notifications", icon: Bell },
  { id: "settings", path: "/settings", icon: Settings },
] as const;
const transportNav = [
  { id: "buses", path: "/transport/buses", icon: BusFront },
  { id: "transportStaff", path: "/transport/staff", icon: UsersRound },
  { id: "routes", path: "/transport/routes", icon: Route },
  { id: "tracking", path: "/transport/tracking", icon: MapPin },
] as const;
export function SchoolShell({ children }: { children: ReactNode }) {
  const { t } = useSchoolText();
  const { unread, preferences } = useSchoolDemo();
  const pathname = usePathname().replace(/^\/(en|ar)(?=\/|$)/, "");
  const active =
    [...transportNav, ...nav].find(
      (n) =>
        n.path &&
        (pathname === `/school${n.path}` ||
          pathname.startsWith(`/school${n.path}/`)),
    )?.id ?? "overview";
  const [transportOpen, setTransportOpen] = useState<boolean | null>(null);
  const expanded =
    transportOpen ??
    (transportNav.some((n) => n.id === active) || active === "transport");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = () => dialog.current?.close();
  function item(n: (typeof nav)[number] | (typeof transportNav)[number]) {
    const selected = n.id === active;
    return (
      <Link
        key={n.id}
        href={`/school${n.path}`}
        onClick={close}
        aria-current={selected ? "page" : undefined}
        className={`flex min-h-9 items-center gap-2.5 rounded-[12px] px-3 py-2 text-sm font-bold ${selected ? "bg-[#678b12] text-white" : "text-[#48382d] hover:bg-[#eee5d7]"}`}
      >
        <n.icon size={19} className="shrink-0" aria-hidden="true" />
        <span className="flex-1">{t(n.id)}</span>
        {n.id === "messages" && unread.length > 0 && (
          <span className="rounded-full bg-[#c95700] px-1.5 text-xs text-white">
            {unread.length}
          </span>
        )}
      </Link>
    );
  }
  function sidebar() {
    return (
      <>
        <div className="flex justify-center pb-4 pt-2">
          <BrandLogo />
        </div>
        <div className="mb-3 flex items-center gap-2 rounded-2xl border border-[#eadfce] bg-[#fffdf8] p-2.5">
          <School size={28} className="shrink-0 text-[#c95700]" />
          <div className="min-w-0">
            <p className="truncate text-sm font-black">
              {preferences.name === "Lycée Al Manar"
                ? t("school")
                : preferences.name}
            </p>
            <p className="text-xs text-[#786b61]">{t("city")}</p>
          </div>
        </div>
        <nav aria-label={t("navigation")} className="grid gap-0.5">
          {nav.map((n) =>
            n.id === "transport" ? (
              <div key={n.id}>
                <div className="flex items-center">
                  {" "}
                  <div className="min-w-0 flex-1">{item(n)}</div>
                  <button
                    type="button"
                    onClick={() => setTransportOpen(!expanded)}
                    aria-label={t("transport")}
                    aria-expanded={expanded}
                    className="grid size-9 place-items-center"
                  >
                    <ChevronDown
                      size={16}
                      className={expanded ? "rotate-180" : ""}
                    />
                  </button>
                </div>
                {expanded && (
                  <div className="ms-3 border-s border-[#dfd3c4] ps-2">
                    {transportNav.map(item)}
                  </div>
                )}
              </div>
            ) : (
              item(n)
            ),
          )}
        </nav>
        <div className="mt-auto pt-5">
          <Link
            href="/#contact"
            onClick={close}
            className="flex items-center gap-2 rounded-xl border border-[#eadfce] bg-[#f8efdd] p-3"
          >
            <CircleHelp size={23} className="text-[#c95700]" />
            <span>
              <strong className="block text-sm">{t("support")}</strong>
              <small className="text-xs text-[#786b61]">
                {t("supportText")}
              </small>
            </span>
          </Link>
          <Link
            href="/"
            className="mt-2 flex items-center gap-2 px-3 py-2 text-xs font-bold text-[#a14b16]"
          >
            <LogOut size={16} />
            {t("leave")}
          </Link>
        </div>
      </>
    );
  }
  const results = [...nav, ...transportNav].filter((n) =>
    t(n.id).toLocaleLowerCase().includes(query.toLocaleLowerCase().trim()),
  );
  return (
    <div className="min-h-dvh bg-[#fbf8f3] text-[#281a13] lg:grid lg:grid-cols-[235px_minmax(0,1fr)] 2xl:grid-cols-[258px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-dvh flex-col overflow-y-auto border-e border-[#eee3d4] bg-[#f7f1e7] p-3 lg:flex">
        {sidebar()}
      </aside>
      <dialog
        ref={dialog}
        aria-label={t("navigation")}
        onClose={() => trigger.current?.focus()}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="fixed inset-y-0 start-0 end-auto m-0 h-[100dvh] max-h-[100dvh] w-[min(320px,90vw)] max-w-none overflow-y-auto bg-[#f7f1e7] p-4 text-[#281a13] backdrop:bg-[#281a13]/50 lg:hidden"
      >
        <div className="flex min-h-full flex-col">
          <button
            onClick={close}
            aria-label={t("close")}
            className="ms-auto grid size-10 place-items-center rounded-xl bg-white"
          >
            <X size={20} />
          </button>
          {sidebar()}
        </div>
      </dialog>
      <div className="min-w-0 px-4 pb-6 sm:px-6">
        <header className="flex flex-wrap items-center justify-between gap-3 py-5">
          <div className="flex min-w-0 flex-1 basis-[280px] items-center gap-3">
            <button
              ref={trigger}
              onClick={() => dialog.current?.showModal()}
              aria-label={t("openMenu")}
              className="grid size-11 shrink-0 place-items-center rounded-xl border border-[#eadfce] bg-white lg:hidden"
            >
              <Menu size={21} />
            </button>
            <div>
              <h1 className="font-rounded text-[clamp(1.45rem,2.3vw,2rem)] font-bold leading-tight ltr:tracking-tight">
                {active === "overview" ? t("greeting") : t(active)}
                {active === "overview" && <span aria-hidden="true"> 👋</span>}
              </h1>
              <p className="mt-1 text-sm text-[#786b61]">
                {active === "overview" ? t("subtitle") : t("demo")}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="relative hidden sm:block"
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget))
                  setSearchOpen(false);
              }}
            >
              <label className="flex h-11 items-center gap-2 rounded-full border border-[#eadfce] bg-white px-3">
                <Search size={17} />
                <input
                  aria-label={t("search")}
                  placeholder={t("search")}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  onFocus={() => setSearchOpen(true)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setSearchOpen(false);
                  }}
                  className="w-32 text-sm outline-none xl:w-40"
                />
              </label>
              {searchOpen && (
                <div className="absolute end-0 top-full z-30 mt-2 max-h-80 w-56 overflow-y-auto rounded-xl border border-[#eadfce] bg-white p-2 shadow-lg">
                  {results.length ? (
                    results.map((n) => (
                      <Link
                        key={n.id}
                        href={`/school${n.path}`}
                        onClick={() => {
                          setSearchOpen(false);
                          setQuery("");
                        }}
                        className="block rounded-lg px-3 py-2 text-sm hover:bg-[#eff5d9]"
                      >
                        {t(n.id)}
                      </Link>
                    ))
                  ) : (
                    <p className="p-2 text-sm">{t("noResults")}</p>
                  )}
                </div>
              )}
            </div>
            <span className="hidden h-11 items-center gap-2 rounded-full border border-[#eadfce] bg-white px-3 text-xs font-bold 2xl:flex">
              <CalendarDays size={16} />
              {t("date")}
            </span>
            <Link
              href="/school/notifications"
              aria-label={t("notifications")}
              className="relative grid size-11 place-items-center rounded-full border border-[#eadfce] bg-white"
            >
              <Bell size={20} />
              {unread.length > 0 && (
                <span className="absolute -end-1 -top-1 rounded-full bg-[#c95700] px-1.5 text-xs font-bold text-white">
                  {unread.length}
                </span>
              )}
            </Link>
            <LanguageSwitcher />
            <details className="relative">
              <summary
                aria-label={t("profile")}
                className="flex h-11 cursor-pointer list-none items-center gap-2 rounded-full border border-[#eadfce] bg-white pe-2 ps-1 [&::-webkit-details-marker]:hidden"
              >
                <span className="grid size-9 place-items-center rounded-full bg-[#e5edbf] font-bold text-[#496718]">
                  A
                </span>
                <ChevronDown size={15} />
              </summary>
              <div className="absolute end-0 z-30 mt-2 w-48 rounded-xl border border-[#eadfce] bg-white p-3 shadow-lg">
                <p className="text-sm font-bold">{t("profile")}</p>
                <Link href="/school/settings" className="mt-3 block text-sm">
                  {t("settings")}
                </Link>
                <Link href="/" className="mt-3 block text-sm text-[#a14b16]">
                  {t("leave")}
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
