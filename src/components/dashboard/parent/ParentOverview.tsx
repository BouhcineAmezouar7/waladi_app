"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import {
  ArrowRight,
  Bell,
  BookOpen,
  BusFront,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  CheckCircle2,
  GraduationCap,
  House,
  MapPin,
  Megaphone,
  MessageCircleMore,
  Sparkles,
  UsersRound,
} from "lucide-react";
import {
  parentChildren,
  parentUpdates,
  parentAcademics,
  parentEvents,
} from "@/data/parent-dashboard";

const tones = {
  green: "bg-[#eff5d9] text-[#486914]",
  orange: "bg-[#fff0cf] text-[#9b500e]",
  purple: "bg-[#f4eafa] text-[#7850a1]",
};
const updateIcons = {
  arrived: CheckCircle2,
  boarding: BusFront,
  homework: BookOpen,
};

function Panel({
  id,
  title,
  icon,
  action,
  children,
  className = "",
}: {
  id?: string;
  title: string;
  icon: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`min-w-0 scroll-mt-6 rounded-[24px] border border-[#eadfce] bg-[#fffdf9] p-4 shadow-[0_3px_10px_#50311b06] sm:p-5 ${className}`}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-rounded text-lg font-bold leading-tight sm:text-xl">
          {icon}
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function RouteMap() {
  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className="relative min-h-28 min-w-0 overflow-hidden rounded-2xl bg-[#f0eadf]"
    >
      <svg
        viewBox="0 0 300 150"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
      >
        <path
          d="M-20 38L95 70 177 -10M-20 120L80 80 170 110 320 50M40 -10L78 80 55 160M195 -10L178 60 230 160M260 -10L280 75 310 100"
          stroke="#fffdf7"
          strokeWidth="12"
          fill="none"
        />
        <path
          d="M90 50Q130 104 164 85T242 120"
          stroke="#729b20"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="90" cy="50" r="6" fill="#e87010" />
        <circle cx="242" cy="120" r="6" fill="#729b20" />
      </svg>
      <span className="absolute start-[23%] top-[9%] grid size-10 place-items-center rounded-full border-2 border-white bg-[#e76e09] text-white shadow-sm">
        <BusFront size={20} />
      </span>
      <span className="absolute end-[11%] bottom-[10%] grid size-9 place-items-center rounded-full border-2 border-white bg-[#678b12] text-white shadow-sm">
        <House size={17} />
      </span>
    </div>
  );
}

export function ParentOverview() {
  const t = useTranslations("ParentDashboard");
  const [selected, setSelected] =
    useState<keyof typeof parentAcademics>("yassine");
  const [notifications, setNotifications] = useState(false);
  const [showTransport, setShowTransport] = useState(false);
  const [messageOpen, setMessageOpen] = useState(false);
  return (
    <div id="overview" className="grid min-w-0 gap-4 scroll-mt-4 sm:gap-5">
      <div className="relative isolate grid min-h-44 overflow-hidden rounded-[28px] bg-linear-to-r from-[#fff1cb] to-[#e6efc1] px-5 py-6 sm:grid-cols-[1.15fr_1fr] sm:px-8 lg:min-h-40">
        <div className="relative z-10 self-center">
          <span className="mb-2 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#557418]">
            <Sparkles size={14} />
            {t("demo")}
          </span>
          <h2 className="max-w-md font-rounded text-[clamp(1.7rem,3vw,2.5rem)] font-bold leading-tight">
            {t("banner.title")}{" "}
            <span className="text-[#c95b07]">{t("banner.highlight")}</span>
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#62574f]">
            {t("banner.description")}
          </p>
        </div>
        <div
          aria-hidden="true"
          className="relative mt-3 min-h-36 sm:absolute sm:inset-y-0 sm:end-3 sm:mt-0 sm:w-[43%]"
        >
          <div className="absolute inset-x-[12%] bottom-[-20%] top-[10%] rounded-[48%_52%_43%_57%] bg-[#cfe08b]" />
          <Image
            src="/images/dashboard/family.webp"
            alt=""
            fill
            loading="eager"
            sizes="(max-width: 639px) 80vw, 36vw"
            className="object-contain object-bottom"
          />
        </div>
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.1fr_1fr] sm:gap-5">
        <Panel
          id="children"
          title={t("nav.children")}
          icon={<UsersRound className="size-5 text-[#9c5b1f]" />}
          action={
            <span className="rounded-full bg-[#eff5d9] px-3 py-1.5 text-xs font-bold text-[#486914]">
              {t("childCount", { count: parentChildren.length })}
            </span>
          }
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {parentChildren.map((child) => (
              <button
                type="button"
                key={child.id}
                aria-pressed={selected === child.id}
                onClick={() => setSelected(child.id)}
                className={`flex min-w-0 items-center gap-3 rounded-[20px] border p-3 text-start transition-colors ${child.color} ${selected === child.id ? "border-[#9bb63d]" : "border-transparent hover:border-[#d9cbb5]"}`}
              >
                <span
                  className={`relative size-[76px] shrink-0 overflow-hidden rounded-full ${child.avatar} sm:size-[82px]`}
                >
                  <Image
                    src={child.image}
                    alt=""
                    fill
                    sizes="82px"
                    className="object-cover"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-rounded text-xl font-bold">
                    {t(`children.${child.id}`)}
                  </span>
                  <span className="mt-1 flex items-center gap-1 text-xs text-[#736456]">
                    <GraduationCap size={15} />
                    {t("grade", { grade: child.grade })}
                  </span>
                  <span
                    className={`mt-2 inline-flex max-w-full items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-bold ${child.status === "atSchool" ? tones.green : tones.orange}`}
                  >
                    <span
                      className={`size-2 shrink-0 rounded-full ${child.status === "atSchool" ? "bg-[#729b20]" : "bg-[#df710c]"}`}
                    />
                    {t(`status.${child.status}`)}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </Panel>
        <Panel
          id="transport"
          title={t("transport.title")}
          icon={<BusFront className="size-5 text-[#a85b18]" />}
          action={
            <button
              type="button"
              aria-expanded={showTransport}
              onClick={() => setShowTransport(!showTransport)}
              className="rounded-full bg-[#eff5d9] px-3 py-1.5 text-xs font-bold text-[#486914]"
            >
              {t(showTransport ? "less" : "details")}{" "}
              <ArrowRight className="inline size-3 rtl:rotate-180" />
            </button>
          }
        >
          <div className="grid gap-3 rounded-[20px] bg-[#faf3e7] p-3 sm:grid-cols-[1fr_1fr] sm:items-stretch">
            <div className="flex min-w-0 items-center gap-2">
              <div className="relative h-20 w-20 shrink-0">
                <Image
                  src="/images/services/school-bus.png"
                  alt=""
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="text-xs text-[#736456]">
                  {t("transport.arriving")}
                </p>
                <p className="font-rounded text-3xl font-bold leading-tight text-[#567b16]">
                  {t("transport.eta", { minutes: 8 })}
                </p>
                <p className="mt-1 flex items-center gap-1 text-xs font-bold">
                  <MapPin size={14} className="text-[#d65e0a]" />
                  {t("transport.pickup")} <bdi>08:10</bdi>
                </p>
              </div>
            </div>
            <RouteMap />
          </div>
          {showTransport && (
            <p className="mt-3 rounded-xl bg-[#eff5d9] p-3 text-sm text-[#486914]">
              {t("transport.detail")}
            </p>
          )}
          <p className="mt-2 text-[11px] text-[#786b61]">
            {t("transport.disclaimer")}
          </p>
        </Panel>
      </div>
      <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3 sm:gap-5">
        <Panel
          id="updates"
          title={t("updates.title")}
          icon={<Megaphone className="size-5 text-[#c96012]" />}
          action={
            <span className="grid size-7 place-items-center rounded-full bg-[#d95c00] text-xs font-bold text-white">
              3
            </span>
          }
        >
          <div className="grid gap-2">
            {parentUpdates.map(({ id, tone, time }) => {
              const Icon = updateIcons[id];
              return (
                <div
                  key={id}
                  className={`flex items-center gap-3 rounded-xl p-3 ${tones[tone]}`}
                >
                  <Icon size={20} className="shrink-0" />
                  <div className="min-w-0 flex-1 text-sm font-bold">
                    {t(`updates.${id}`)}
                  </div>
                  <bdi className="text-xs font-semibold">
                    {time === "yesterday" ? t("yesterday") : time}
                  </bdi>
                </div>
              );
            })}
          </div>
        </Panel>
        <Panel
          id="academics"
          title={t("academics.title")}
          icon={
            <ChartNoAxesColumnIncreasing className="size-5 text-[#a85b18]" />
          }
          action={
            <span className="rounded-full bg-[#eff5d9] px-3 py-1.5 text-xs font-bold text-[#486914]">
              {t("academics.term")}
            </span>
          }
        >
          <p className="mb-3 text-xs font-bold text-[#786b61]">
            {t(`children.${selected}`)}
          </p>
          <div className="space-y-4">
            {parentAcademics[selected].map(({ subject, score }) => (
              <div key={subject} className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#f5eddf] text-[#9c5b1f]">
                  <BookOpen size={19} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="mb-1.5 flex justify-between gap-2 text-sm font-bold">
                    <span>{t(`subjects.${subject}`)}</span>
                    <bdi>{score}%</bdi>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={t(`subjects.${subject}`)}
                    aria-valuenow={score}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="h-2.5 overflow-hidden rounded-full bg-[#eee7da]"
                  >
                    <div
                      style={{ width: `${score}%` }}
                      className="h-full rounded-full bg-[#729b20] motion-safe:transition-all"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#786b61]">{t("academics.hint")}</p>
        </Panel>
        <Panel
          id="calendar"
          title={t("events.title")}
          icon={<CalendarDays className="size-5 text-[#c96012]" />}
          className="md:col-span-2 2xl:col-span-1"
        >
          <div className="grid gap-2">
            {parentEvents.map(({ id, day, tone }) => (
              <article
                key={id}
                className="flex items-center gap-3 border-b border-[#f0e9dd] pb-2 last:border-0 last:pb-0"
              >
                <div
                  className={`grid size-12 shrink-0 place-content-center rounded-xl text-center ${tones[tone]}`}
                >
                  <span className="text-[10px] font-bold">
                    {t("events.month")}
                  </span>
                  <bdi className="font-rounded text-xl font-bold leading-none">
                    {day}
                  </bdi>
                </div>
                <div>
                  <h3 className="text-sm font-bold">
                    {t(`events.${id}.title`)}
                  </h3>
                  <p className="mt-1 text-xs text-[#786b61]">
                    {t(`events.${id}.detail`)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Panel>
      </div>
      <div className="grid gap-4 xl:grid-cols-2 sm:gap-5">
        <Panel
          id="messages"
          title={t("messages.title")}
          icon={<MessageCircleMore className="size-5 text-[#9c5b1f]" />}
          action={
            <button
              type="button"
              aria-expanded={messageOpen}
              onClick={() => setMessageOpen(!messageOpen)}
              className="rounded-full bg-[#eff5d9] px-3 py-1.5 text-xs font-bold text-[#486914]"
            >
              {t(messageOpen ? "less" : "details")}
            </button>
          }
        >
          <div className="flex items-center gap-3">
            <span className="relative size-12 shrink-0 overflow-hidden rounded-full bg-[#e5edbf]">
              <Image
                src="/images/dashboard/teacher.webp"
                alt=""
                fill
                sizes="48px"
                className="object-cover"
              />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-bold">{t("messages.teacher")}</p>
              <p
                className={`mt-1 text-sm text-[#786b61] ${messageOpen ? "" : "truncate"}`}
              >
                {t("messages.preview")}
              </p>
            </div>
            <bdi className="text-xs text-[#786b61]">10:24</bdi>
          </div>
          {messageOpen && (
            <p className="mt-3 border-t border-[#eadfce] pt-3 text-sm text-[#62574f]">
              {t("messages.detail")}
            </p>
          )}
        </Panel>
        <section className="flex flex-wrap items-center gap-4 rounded-[24px] bg-[#ffefc6] p-5">
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[#ffdc7c] text-[#a55a0e]">
            <Bell size={30} fill="#ffc133" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="font-rounded text-lg font-bold">
              {t("notifications.title")}
            </h2>
            <p className="mt-1 text-sm text-[#72583c]">
              {t(
                notifications
                  ? "notifications.enabled"
                  : "notifications.description",
              )}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={notifications}
            aria-label={t("notifications.toggle")}
            onClick={() => setNotifications(!notifications)}
            className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${notifications ? "bg-[#678b12]" : "bg-[#c5ad83]"}`}
          >
            <span
              className={`absolute top-1 size-5 rounded-full bg-white shadow-sm motion-safe:transition-all ${notifications ? "end-1" : "start-1"}`}
            />
          </button>
        </section>
      </div>
    </div>
  );
}
