"use client";
import Image from "next/image";
import {
  BusFront,
  CalendarCheck,
  CheckCircle2,
  Clock3,
  MapPin,
  Route,
  ShieldAlert,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { bus, stops, notifications } from "@/data/driver-dashboard";
import { Link } from "@/i18n/navigation";
import { useDriverDemo } from "./DriverDemoProvider";
import { Panel, Pill, ViewLink, primary, useDriverText } from "./DriverUI";
import { RouteMap, StopList } from "./DriverRoute";
export function DriverOverview() {
  const t = useDriverText();
  const { phase, completed, stopIndex, unread } = useDriverDemo();
  const reduced = useReducedMotion();
  return (
    <div className="grid gap-4">
      <motion.section
        initial={reduced ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.35 }}
        className="relative isolate grid min-h-44 items-center overflow-hidden rounded-[28px] bg-[#eef3d6] p-5 sm:grid-cols-[1.2fr_.8fr] sm:p-7"
      >
        <div className="absolute -end-14 -top-28 -z-10 size-80 rounded-full bg-[#dbe99d]" />
        <div>
          <p className="mb-2 text-xs font-extrabold text-[#536b2c]">
            {t("driverRole")} · {bus.number}
          </p>
          <h2 className="max-w-xl font-rounded text-[clamp(1.8rem,3.4vw,3rem)] font-black leading-tight">
            {t("heroTitle")}{" "}
            <span className="text-[#c95700]">{t("heroAccent")}</span>
          </h2>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#62574f]">
            {t("heroDesc")}
          </p>
          <Link href="/driver/trip" className={`${primary} mt-4`}>
            {t("openTrip")}
            <Route size={19} />
          </Link>
        </div>
        <Image
          src="/images/dashboard/driver/bus.svg"
          alt=""
          width={440}
          height={280}
          className="mx-auto max-h-44 w-full max-w-[300px] object-contain sm:max-h-56"
        />
      </motion.section>
      <div className="grid grid-cols-1 gap-3 min-[390px]:grid-cols-2 xl:grid-cols-4">
        {[
          {
            icon: BusFront,
            label: t("bus"),
            value: bus.number,
            tone: "bg-[#fff0cf] text-[#99500c]",
          },
          {
            icon: MapPin,
            label: t("completedStops"),
            value: `${completed}/${stops.length}`,
            tone: "bg-[#eff5d9] text-[#527c18]",
          },
          {
            icon: CalendarCheck,
            label: t("plannedRidersLabel"),
            value: "18",
            tone: "bg-[#e2f1f8] text-[#246581]",
          },
          {
            icon: Clock3,
            label: t("firstPickup"),
            value: stops[0].time,
            tone: "bg-[#f3e8fa] text-[#78429c]",
          },
        ].map((s) => (
          <div
            key={s.label}
            className={`flex flex-wrap items-center gap-3 rounded-2xl p-4 ${s.tone}`}
          >
            <s.icon size={25} />
            <div>
              <p
                dir="ltr"
                className="font-rounded text-2xl font-black text-[#281a13]"
              >
                {s.value}
              </p>
              <p className="text-xs font-bold">{s.label}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.1fr_.9fr]">
        <Panel
          title={t("assignedRoute")}
          action={<ViewLink href="/driver/route" label={t("viewRoute")} />}
        >
          <RouteMap />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-[#786b61]">{t("nextStop")}</p>
              <p className="font-bold">
                {phase === "finished"
                  ? t("tripFinished")
                  : t(stops[stopIndex].name)}
              </p>
            </div>
            <Pill>{t("phase." + phase)}</Pill>
          </div>
        </Panel>
        <Panel
          title={t("stops")}
          action={<ViewLink href="/driver/stops" label={t("viewAll")} />}
        >
          <StopList />
        </Panel>
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <Panel
          title={t("notifications")}
          action={
            <ViewLink href="/driver/notifications" label={t("viewAll")} />
          }
        >
          <div className="divide-y divide-[#eee5d8]">
            {notifications.slice(0, 2).map((n) => (
              <div key={n.id} className="flex items-start gap-3 py-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#eff5d9] text-[#678b12]">
                  <CheckCircle2 size={20} />
                </span>
                <div className="flex-1">
                  <p className="text-sm font-bold">
                    {t(n.title)}{" "}
                    {unread.includes(n.id) && (
                      <span
                        aria-label={t("unread")}
                        className="inline-block size-2 rounded-full bg-[#c95700]"
                      />
                    )}
                  </p>
                  <p className="mt-1 text-xs text-[#786b61]">{t(n.detail)}</p>
                </div>
                <span className="text-xs text-[#786b61]">{n.time}</span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title={t("quickActions")}>
          <div className="grid grid-cols-2 gap-3">
            {[
              {
                href: "/driver/trip",
                label: "openTrip",
                icon: Route,
                color: "bg-[#eff5d9] text-[#496718]",
              },
              {
                href: "/driver/bus",
                label: "bus",
                icon: BusFront,
                color: "bg-[#fff0cf] text-[#99500c]",
              },
              {
                href: "/driver/history",
                label: "history",
                icon: CalendarCheck,
                color: "bg-[#e2f1f8] text-[#246581]",
              },
              {
                href: "/driver/incidents",
                label: "incidents",
                icon: ShieldAlert,
                color: "bg-[#fce6d7] text-[#a74c18]",
              },
            ].map((a) => (
              <Link
                key={a.href}
                href={a.href}
                className={`flex min-h-24 flex-col items-center justify-center gap-2 rounded-2xl p-3 text-center text-sm font-bold hover:brightness-95 ${a.color}`}
              >
                <a.icon size={24} />
                {t(a.label)}
              </Link>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
