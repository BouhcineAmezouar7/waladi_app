"use client";
import { useState } from "react";
import Image from "next/image";
import {
  Bell,
  CalendarDays,
  Send,
  ArrowRight,
  CheckCircle2,
  MessageCircleMore,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useParentDemo } from "../ParentDemoState";
import { parentEvents, parentUpdates } from "@/data/parent-dashboard";
import {
  Page,
  Panel,
  Pill,
  BackLink,
  SearchField,
  Empty,
  button,
  secondary,
  field,
} from "./ParentUI";
export const conversationIds = ["teacher", "school"] as const;
export type ConversationId = (typeof conversationIds)[number];
export function MessagesPage() {
  const t = useTranslations("ParentDashboard");
  const p = useTranslations("ParentPages");
  const [query, setQuery] = useState("");
  const items = conversationIds.filter((id) =>
    `${p(`conversations.${id}.name`)} ${p(`conversations.${id}.text`)}`
      .toLocaleLowerCase()
      .includes(query.trim().toLocaleLowerCase()),
  );
  return (
    <Page title={t("nav.messages")} description={p("descriptions.messages")}>
      <Panel
        title={p("inbox")}
        action={<SearchField value={query} onChange={setQuery} />}
      >
        <div className="grid gap-3">
          {items.map((id) => (
            <Link
              key={id}
              href={`/parent/messages/${id}`}
              className="flex items-center gap-3 rounded-xl border border-[#e9dfce] bg-white p-4 hover:bg-[#eff5d9]"
            >
              {id === "teacher" ? (
                <span className="relative size-12 shrink-0 overflow-hidden rounded-full">
                  <Image
                    src="/images/dashboard/teacher.webp"
                    alt=""
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </span>
              ) : (
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#fff0cf] text-[#9b500e]">
                  <MessageCircleMore size={22} />
                </span>
              )}
              <div className="min-w-0 flex-1">
                <strong>{p(`conversations.${id}.name`)}</strong>
                <p className="truncate text-sm text-[#786b61]">
                  {p(`conversations.${id}.text`)}
                </p>
              </div>
              <ArrowRight size={19} className="shrink-0 rtl:rotate-180" />
            </Link>
          ))}
          {!items.length && <Empty />}
        </div>
      </Panel>
    </Page>
  );
}
export function ConversationPage({ id }: { id: ConversationId }) {
  const t = useTranslations("ParentDashboard");
  const p = useTranslations("ParentPages");
  const [draft, setDraft] = useState("");
  const [replies, setReplies] = useState<string[]>([]);
  return (
    <Page
      title={p(`conversations.${id}.name`)}
      description={p("descriptions.conversation")}
      action={<BackLink href="/parent/messages" label={t("nav.messages")} />}
    >
      <Panel>
        <div className="flex min-h-72 flex-col gap-4">
          <div className="max-w-[85%] self-start rounded-2xl rounded-ss-sm bg-[#f7f1e7] p-4 text-sm">
            {p(`conversations.${id}.text`)}
          </div>
          {replies.map((reply, i) => (
            <div
              key={i}
              className="max-w-[85%] self-end whitespace-pre-wrap break-words rounded-2xl rounded-se-sm bg-[#eff5d9] p-4 text-sm"
            >
              <p>{reply}</p>
              <p className="mt-1 text-xs text-[#486914]">{p("localReply")}</p>
            </div>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (draft.trim()) {
              setReplies((old) => [...old, draft.trim()]);
              setDraft("");
            }
          }}
          className="mt-4 flex flex-col gap-2 border-t border-[#eadfce] pt-4 sm:flex-row"
        >
          <input
            className={`${field} w-full sm:min-w-0 sm:flex-1`}
            value={draft}
            maxLength={500}
            onChange={(e) => setDraft(e.target.value)}
            aria-label={p("reply")}
            placeholder={p("reply")}
          />
          <button
            type="submit"
            disabled={!draft.trim()}
            className={`${button} w-full sm:w-auto`}
          >
            <Send size={18} className="rtl:rotate-180" />
            {p("addReply")}
          </button>
        </form>
      </Panel>
    </Page>
  );
}
export function CalendarPage() {
  const t = useTranslations("ParentDashboard");
  const p = useTranslations("ParentPages");
  const [selected, setSelected] = useState<number | null>(null);
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const events = parentEvents.filter(
    (e) => selected === null || selected === e.day,
  );
  return (
    <Page title={t("nav.calendar")} description={p("descriptions.calendar")}>
      <div className="grid gap-5 xl:grid-cols-[1.2fr_1fr]">
        <Panel
          title={p("calendarMonth")}
          action={
            <button
              type="button"
              onClick={() => setSelected(null)}
              className={secondary}
            >
              {p("all")}
            </button>
          }
        >
          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {[0, 1, 2, 3, 4, 5, 6].map((d) => (
              <div
                key={d}
                className="py-2 text-center text-[10px] font-bold text-[#786b61] sm:text-xs"
              >
                {p(`week.${d}`)}
              </div>
            ))}
            <div />
            {days.map((day) => (
              <button
                key={day}
                type="button"
                aria-pressed={selected === day}
                onClick={() => setSelected(day)}
                className={`relative aspect-square rounded-xl text-sm font-bold ${selected === day ? "bg-[#678b12] text-white" : "bg-[#f7f1e7] hover:bg-[#eff5d9]"}`}
              >
                {day}
                {parentEvents.some((e) => e.day === day) && (
                  <span className="absolute bottom-1 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-[#e77912]" />
                )}
              </button>
            ))}
          </div>
        </Panel>
        <Panel title={t("events.title")}>
          <div className="grid gap-3">
            {events.map((e) => (
              <article
                key={e.id}
                className="flex items-start gap-3 rounded-xl bg-[#f7f1e7] p-4"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#fff0cf] text-[#9b500e]">
                  <CalendarDays size={19} />
                  <bdi className="text-xs font-bold">{e.day}</bdi>
                </span>
                <div>
                  <h4 className="font-bold">{t(`events.${e.id}.title`)}</h4>
                  <p className="mt-1 text-sm text-[#786b61]">
                    {t(`events.${e.id}.detail`)}
                  </p>
                </div>
              </article>
            ))}
            {!events.length && <Empty />}
          </div>
        </Panel>
      </div>
    </Page>
  );
}
export function NotificationsPage() {
  const t = useTranslations("ParentDashboard");
  const p = useTranslations("ParentPages");
  const { read, markRead, markAllRead } = useParentDemo();
  const [onlyUnread, setOnlyUnread] = useState(false);
  const visible = parentUpdates.filter(
    (n) => !onlyUnread || !read.includes(n.id),
  );
  return (
    <Page
      title={t("nav.notifications")}
      description={p("descriptions.notifications")}
      action={
        <button className={secondary} type="button" onClick={markAllRead}>
          <CheckCircle2 size={18} />
          {p("markAllRead")}
        </button>
      }
    >
      <Panel
        title={p("unreadCount", { count: parentUpdates.length - read.length })}
        action={
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={onlyUnread}
              onChange={(e) => setOnlyUnread(e.target.checked)}
              className="accent-[#678b12]"
            />
            {p("unreadOnly")}
          </label>
        }
      >
        <div className="grid gap-3">
          {visible.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => markRead(n.id)}
              className={`flex items-center gap-3 rounded-xl border p-4 text-start ${read.includes(n.id) ? "border-[#eadfce] bg-white" : "border-[#dfe8bd] bg-[#eff5d9]"}`}
            >
              <Bell size={21} className="shrink-0 text-[#678b12]" />
              <span className="flex-1 font-bold">
                {t(`updates.${n.id}`)}
                <span className="mt-1 block text-xs font-normal text-[#786b61]">
                  {n.time === "yesterday" ? t("yesterday") : n.time}
                </span>
              </span>
              <Pill tone={read.includes(n.id) ? "green" : "orange"}>
                {p(read.includes(n.id) ? "read" : "unread")}
              </Pill>
            </button>
          ))}
          {!visible.length && <Empty />}
        </div>
      </Panel>
    </Page>
  );
}
