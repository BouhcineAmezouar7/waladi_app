"use client";
import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import {
  Bell,
  Trophy,
  UserRound,
  Sparkles,
  BookOpen,
  CalendarDays,
  CalendarCheck,
  ChartColumn,
  ChevronDown,
  CircleHelp,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Search,
  Settings,
  X,
  Layers,
  FileText,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { homework } from "@/data/student-dashboard";
import { useStudentDemo } from "./StudentDemoProvider";
import { useStudentText } from "./StudentUI";
const nav = [
  { id: "overview", path: "", icon: LayoutDashboard },
  { id: "classes", path: "/classes", icon: Layers },
  { id: "homework", path: "/homework", icon: BookOpen },
  { id: "grades", path: "/grades", icon: ChartColumn },
  { id: "exams", path: "/exams", icon: FileText },
  { id: "timetable", path: "/timetable", icon: CalendarDays },
  { id: "attendance", path: "/attendance", icon: CalendarCheck },
  { id: "resources", path: "/resources", icon: GraduationCap },
  { id: "achievements", path: "/achievements", icon: Trophy },
  { id: "messages", path: "/messages", icon: Mail },
  { id: "calendar", path: "/calendar", icon: CalendarDays },
  { id: "notifications", path: "/notifications", icon: Bell },
  { id: "profile", path: "/profile", icon: UserRound },
  { id: "assistant", path: "/assistant", icon: Sparkles },
  { id: "settings", path: "/settings", icon: Settings },
] as const;
export function StudentShell({ children }: { children: ReactNode }) {
  const { t } = useStudentText();
  const { unread, unreadNotifications, profile, done } = useStudentDemo();
  const pathname = usePathname().replace(/^\/(en|ar)(?=\/|$)/, "");
  const active =
    pathname === "/student/subjects"
      ? "classes"
      : (nav.find(
          (n) =>
            n.path &&
            (pathname === `/student${n.path}` ||
              pathname.startsWith(`/student${n.path}/`)),
        )?.id ?? "overview");
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const close = () => dialog.current?.close();
  const name = profile.name || t("studentName");
  function sidebar() {
    return (
      <>
        <div className="flex justify-center py-4">
          <BrandLogo />
        </div>
        <div className="mb-3 flex items-center gap-3 rounded-2xl border border-[#eadfce] bg-[#fffdf9] p-3">
          <Image
            src="/images/dashboard/student/student-avatar.webp"
            alt=""
            width={44}
            height={44}
            className="size-11 rounded-full object-cover"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-black">{name}</p>
            <p className="text-xs text-[#786b61]">
              {t("className")} · {t("school")}
            </p>
          </div>
        </div>
        <nav aria-label={t("menu")} className="grid gap-1">
          {nav.map((n) => (
            <Link
              key={n.id}
              href={`/student${n.path}`}
              onClick={close}
              aria-current={active === n.id ? "page" : undefined}
              className={`flex min-h-10 items-center gap-3 rounded-xl px-3 py-2 text-sm font-bold ${active === n.id ? "bg-[#678b12] text-white" : "text-[#48382d] hover:bg-[#eee5d7]"}`}
            >
              <n.icon size={19} aria-hidden="true" className="shrink-0" />
              <span className="flex-1">{t(n.id)}</span>
              {n.id === "homework" &&
                homework.some((h) => !done.includes(h.id)) && (
                  <span className="rounded-full bg-[#c95700] px-2 text-xs text-white">
                    {homework.filter((h) => !done.includes(h.id)).length}
                  </span>
                )}
              {n.id === "messages" && unread.length > 0 && (
                <span className="rounded-full bg-[#c95700] px-2 text-xs text-white">
                  {unread.length}
                </span>
              )}
            </Link>
          ))}
        </nav>
        <div className="mt-auto pt-5">
          <Link
            href="/#contact"
            onClick={close}
            className="flex items-center gap-2 rounded-xl border border-[#eadfce] bg-[#f8efdd] p-3"
          >
            <CircleHelp size={24} className="text-[#c95700]" />
            <span>
              <strong className="block text-sm">{t("support")}</strong>
              <small className="text-xs text-[#786b61]">
                {t("supportText")}
              </small>
            </span>
          </Link>
          <Link
            href="/"
            className="mt-2 flex items-center gap-2 px-3 py-2 text-sm text-[#a14b16]"
          >
            <LogOut size={17} />
            {t("leave")}
          </Link>
        </div>
      </>
    );
  }
  const matches = nav.filter((n) =>
    t(n.id).toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()),
  );
  return (
    <div className="min-h-dvh bg-[#fbf8f3] text-[#281a13] lg:grid lg:grid-cols-[235px_minmax(0,1fr)] 2xl:grid-cols-[258px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-dvh flex-col overflow-y-auto border-e border-[#eee3d4] bg-[#f7f1e7] p-3 lg:flex">
        {sidebar()}
      </aside>
      <dialog
        ref={dialog}
        onClose={() => trigger.current?.focus()}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        aria-label={t("menu")}
        className="fixed inset-y-0 start-0 end-auto m-0 h-[100dvh] max-h-[100dvh] w-[min(320px,90vw)] max-w-none overflow-y-auto bg-[#f7f1e7] p-4 text-[#281a13] backdrop:bg-[#281a13]/50"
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
              aria-label={t("menu")}
              className="grid size-11 shrink-0 place-items-center rounded-xl border border-[#eadfce] bg-white lg:hidden"
            >
              <Menu size={21} />
            </button>
            <div>
              <h1 className="font-rounded text-[clamp(1.45rem,2.3vw,2rem)] font-bold leading-tight">
                {active === "overview" ? t("greeting") : t(active)}
              </h1>
              <p className="mt-1 text-sm text-[#786b61]">
                {active === "overview" ? t("subtitle") : t("demo")}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="relative"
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
                  className="w-28 text-sm outline-none xl:w-36"
                />
              </label>
              {searchOpen && (
                <div className="absolute end-0 top-full z-30 mt-2 max-h-80 w-56 overflow-y-auto rounded-xl border border-[#eadfce] bg-white p-2 shadow-lg">
                  {matches.length ? (
                    matches.map((n) => (
                      <Link
                        key={n.id}
                        href={`/student${n.path}`}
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
                    <p className="p-3 text-sm">{t("empty")}</p>
                  )}
                </div>
              )}
            </div>
            <span className="hidden h-11 items-center gap-2 rounded-full border border-[#eadfce] bg-white px-3 text-xs font-bold 2xl:flex">
              <CalendarDays size={16} />
              {t("dateSample")}
            </span>
            <Link
              href="/student/notifications"
              aria-label={t("notifications")}
              className="relative grid size-11 place-items-center rounded-full border border-[#eadfce] bg-white"
            >
              <Bell size={20} />
              {unreadNotifications.length > 0 && (
                <span className="absolute -end-1 -top-1 rounded-full bg-[#c95700] px-1.5 text-xs font-bold text-white">
                  {unreadNotifications.length}
                </span>
              )}
            </Link>
            <LanguageSwitcher />
            <details className="relative">
              <summary
                aria-label={t("profile")}
                className="flex h-11 cursor-pointer list-none items-center gap-2 rounded-full border border-[#eadfce] bg-white pe-2 ps-1 [&::-webkit-details-marker]:hidden"
              >
                <Image
                  src="/images/dashboard/student/student-avatar.webp"
                  alt=""
                  width={36}
                  height={36}
                  className="size-9 rounded-full"
                />
                <ChevronDown size={15} />
              </summary>
              <div className="absolute end-0 z-30 mt-2 w-48 rounded-xl border border-[#eadfce] bg-white p-3 shadow-lg">
                <p className="text-sm font-bold">{name}</p>
                <Link href="/student/profile" className="mt-3 block text-sm">
                  {t("profile")}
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
