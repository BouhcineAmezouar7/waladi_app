"use client";
import { useRef, type ReactNode } from "react";
import Image from "next/image";
import {
  Bell,
  BusFront,
  CircleHelp,
  ClipboardList,
  History,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  Navigation,
  Route,
  Settings,
  ShieldAlert,
  X,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useDriverDemo } from "./DriverDemoProvider";
import { Notice, useDriverText } from "./DriverUI";
const nav = [
  { id: "overview", path: "", icon: LayoutDashboard },
  { id: "route", path: "/route", icon: Route },
  { id: "trip", path: "/trip", icon: Navigation },
  { id: "stops", path: "/stops", icon: MapPin },
  { id: "history", path: "/history", icon: History },
  { id: "bus", path: "/bus", icon: BusFront },
  { id: "incidents", path: "/incidents", icon: ShieldAlert },
  { id: "notifications", path: "/notifications", icon: Bell },
  { id: "settings", path: "/settings", icon: Settings },
] as const;
export function DriverShell({ children }: { children: ReactNode }) {
  const t = useDriverText();
  const { phase, unread } = useDriverDemo();
  const path = usePathname().replace(/^\/(en|ar)(?=\/|$)/, "");
  const active =
    nav.find(
      (n) =>
        n.path &&
        (path === `/driver${n.path}` || path.startsWith(`/driver${n.path}/`)),
    )?.id ?? "overview";
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = () => dialog.current?.close();
  function sidebar() {
    return (
      <>
        <div className="flex justify-center py-4">
          <BrandLogo />
        </div>
        <div className="mb-4 flex items-center gap-3 rounded-2xl border border-[#eadfce] bg-[#fffdf9] p-3">
          <Image
            src="/images/dashboard/driver/driver.webp"
            alt=""
            width={48}
            height={48}
            className="size-12 rounded-xl object-cover"
          />
          <div>
            <p className="font-bold">{t("driverName")}</p>
            <p className="text-xs text-[#786b61]">{t("driverRole")} · B-03</p>
          </div>
        </div>
        <nav aria-label={t("menu")} className="grid gap-1">
          {nav.map((n) => (
            <Link
              key={n.id}
              href={`/driver${n.path}`}
              onClick={close}
              aria-current={active === n.id ? "page" : undefined}
              className={`flex min-h-12 items-center gap-3 rounded-xl px-3 py-2 text-sm font-bold ${active === n.id ? "bg-[#678b12] text-white" : "text-[#48382d] hover:bg-[#eee5d7]"}`}
            >
              <n.icon size={21} aria-hidden="true" />
              <span className="flex-1">{t(n.id)}</span>
              {n.id === "notifications" && unread.length > 0 && (
                <span className="rounded-full bg-[#c95700] px-2 text-xs text-white">
                  {unread.length}
                </span>
              )}
            </Link>
          ))}
        </nav>
        <div className="mt-auto grid gap-2 pt-5">
          <Link
            href="/driver/incidents"
            onClick={close}
            className="flex items-center gap-3 rounded-xl bg-[#fff0cf] p-3 text-sm font-bold text-[#734509]"
          >
            <CircleHelp size={23} />
            {t("support")}
          </Link>
          <Link
            href="/"
            className="flex min-h-11 items-center gap-2 px-3 text-sm font-bold text-[#a14b16]"
          >
            <LogOut size={18} />
            {t("leave")}
          </Link>
        </div>
      </>
    );
  }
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
            className="ms-auto grid size-12 place-items-center rounded-xl bg-white"
          >
            <X />
          </button>
          {sidebar()}
        </div>
      </dialog>
      <div className="min-w-0 px-4 pb-8 sm:px-6">
        <header className="flex flex-wrap items-center justify-between gap-3 py-5">
          <div className="flex min-w-0 flex-1 basis-[280px] items-center gap-3">
            <button
              ref={trigger}
              onClick={() => dialog.current?.showModal()}
              aria-label={t("menu")}
              className="grid size-12 shrink-0 place-items-center rounded-xl border border-[#eadfce] bg-white lg:hidden"
            >
              <Menu size={23} />
            </button>
            <div>
              <h1 className="font-rounded text-[clamp(1.4rem,2.3vw,2rem)] font-bold leading-tight">
                {active === "overview" ? t("greeting") : t(active)}
              </h1>
              <p className="mt-1 text-sm text-[#786b61]">{t("subtitle")}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <Link
              href="/driver/notifications"
              aria-label={t("notifications")}
              className="relative grid size-12 place-items-center rounded-full border border-[#eadfce] bg-white"
            >
              <Bell size={21} />
              {unread.length > 0 && (
                <span className="absolute -end-1 -top-1 rounded-full bg-[#c95700] px-1.5 text-xs text-white">
                  {unread.length}
                </span>
              )}
            </Link>
            <Link href="/driver/settings" aria-label={t("settings")}>
              <Image
                src="/images/dashboard/driver/driver.webp"
                alt=""
                width={44}
                height={44}
                className="size-11 rounded-full border border-[#eadfce]"
              />
            </Link>
          </div>
        </header>
        <div className="mb-4">
          <Notice>{t("demoNotice")}</Notice>
        </div>
        {phase === "moving" && (
          <div
            className="mb-4 rounded-xl bg-[#281a13] p-4 text-sm font-bold text-white"
            role="status"
          >
            {t("movingNotice")}{" "}
            {active !== "trip" && (
              <Link href="/driver/trip" className="ms-2 underline">
                {t("trip")}
              </Link>
            )}
          </div>
        )}
        <main>
          {phase === "moving" && active !== "trip" ? (
            <div className="rounded-3xl border border-[#eadfce] bg-white p-6">
              <ClipboardList className="mb-3 text-[#c95700]" size={32} />
              <h2 className="text-xl font-bold">{t("parkFirst")}</h2>
              <p className="my-3 text-sm">{t("movingNotice")}</p>
              <Link
                href="/driver/trip"
                className="font-bold text-[#c95700] underline"
              >
                {t("trip")}
              </Link>
            </div>
          ) : (
            children
          )}
        </main>
      </div>
    </div>
  );
}
