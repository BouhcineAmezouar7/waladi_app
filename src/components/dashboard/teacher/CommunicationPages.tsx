"use client";
import { useState, type FormEvent } from "react";
import { Mail, Send, Bell, CheckCheck } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { notifications } from "@/data/teacher-dashboard";
import { useTeacherDemo } from "./TeacherDemoProvider";
import {
  Page,
  Panel,
  SearchField,
  secondary,
  primary,
  field,
  useTeacherText,
} from "./TeacherUI";
export function MessagesPage() {
  const { t, text } = useTeacherText();
  const { threads, unread } = useTeacherDemo();
  const [query, setQuery] = useState("");
  const [onlyUnread, setOnlyUnread] = useState(false);
  const filtered = threads.filter(
    (r) =>
      (!onlyUnread || unread.includes(r.id)) &&
      text(r.name).toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <Page module="messages">
      <Panel>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <div className="w-full sm:max-w-xs">
            <SearchField value={query} onChange={setQuery} />
          </div>
          <button
            aria-pressed={onlyUnread}
            onClick={() => setOnlyUnread(!onlyUnread)}
            className={`${secondary} ${onlyUnread ? "bg-[#eff5d9]" : ""}`}
          >
            {t("unread")}
          </button>
        </div>
        <div className="divide-y divide-[#eadfce]">
          {filtered.length ? (
            filtered.map((thread) => (
              <Link
                key={thread.id}
                href={`/teacher/messages/${thread.id}`}
                className="flex items-center gap-3 rounded-xl p-3 hover:bg-[#f7f1e7]"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#fff0cf] text-[#99500c]">
                  <Mail size={22} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold">{text(thread.name)}</span>
                  <span className="block truncate text-sm text-[#786b61]">
                    {thread.messages.at(-1)?.mine
                      ? thread.messages.at(-1)?.text
                      : text(thread.messages.at(-1)?.text ?? "")}
                  </span>
                </span>
                {unread.includes(thread.id) && (
                  <span className="rounded-full bg-[#eff5d9] px-2 py-1 text-xs font-bold text-[#486914]">
                    {t("unread")}
                  </span>
                )}
              </Link>
            ))
          ) : (
            <p className="p-5 text-sm">{t("empty")}</p>
          )}
        </div>
      </Panel>
    </Page>
  );
}
export function ConversationPage({ id }: { id: string }) {
  const { t, text } = useTeacherText();
  const { threads, reply, unread, setUnread } = useTeacherDemo();
  const [draft, setDraft] = useState("");
  const thread = threads.find((r) => r.id === id);
  function submit(e: FormEvent) {
    e.preventDefault();
    if (!draft.trim() || !thread) return;
    reply(id, draft.trim());
    setDraft("");
    setUnread((old) => old.filter((v) => v !== id));
  }
  return (
    <Page
      module="messages"
      action={
        <Link href="/teacher/messages" className={secondary}>
          {t("back")}
        </Link>
      }
    >
      {thread ? (
        <Panel
          title={text(thread.name)}
          action={
            unread.includes(id) ? (
              <button
                className={secondary}
                onClick={() => setUnread((old) => old.filter((v) => v !== id))}
              >
                {t("markRead")}
              </button>
            ) : undefined
          }
        >
          <div
            className="flex min-h-72 max-h-[55vh] flex-col gap-3 overflow-y-auto rounded-xl bg-[#fbf8f3] p-4"
            aria-live="polite"
          >
            {thread.messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl p-3 text-sm ${m.mine ? "self-end bg-[#eaf3c5] text-[#365115]" : "self-start border border-[#eadfce] bg-white"}`}
              >
                {m.mine ? m.text : text(m.text)}
              </div>
            ))}
          </div>
          <form
            onSubmit={submit}
            className="mt-4 flex flex-col gap-2 sm:flex-row"
          >
            <input
              className={`${field} min-w-0 flex-1`}
              aria-label={t("reply")}
              placeholder={t("reply")}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={2000}
            />
            <button disabled={!draft.trim()} className={primary} type="submit">
              <Send size={17} className="rtl:-scale-x-100" />
              {t("send")}
            </button>
          </form>
        </Panel>
      ) : (
        <Panel>{t("noAccess")}</Panel>
      )}
    </Page>
  );
}
export function NotificationsPage() {
  const { t, text } = useTeacherText();
  const { unreadNotifications, setUnreadNotifications } = useTeacherDemo();
  const [onlyUnread, setOnlyUnread] = useState(false);
  const visible = notifications.filter(
    (n) => !onlyUnread || unreadNotifications.includes(n.id),
  );
  return (
    <Page
      module="notifications"
      action={
        <button
          className={secondary}
          onClick={() => setUnreadNotifications([])}
        >
          <CheckCheck size={18} />
          {t("markAllRead")}
        </button>
      }
    >
      <Panel>
        <div className="mb-4 flex gap-2">
          <button
            aria-pressed={!onlyUnread}
            onClick={() => setOnlyUnread(false)}
            className={secondary}
          >
            {t("all")}
          </button>
          <button
            aria-pressed={onlyUnread}
            onClick={() => setOnlyUnread(true)}
            className={secondary}
          >
            {t("unread")}
          </button>
        </div>
        <div className="grid gap-3">
          {visible.length ? (
            visible.map((n) => (
              <article
                key={n.id}
                className={`flex flex-wrap items-center gap-3 rounded-2xl border border-[#eadfce] p-4 ${unreadNotifications.includes(n.id) ? "bg-[#eff5d9]" : "bg-white"}`}
              >
                <Bell size={22} className="text-[#678b12]" />
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold">{text(n.title)}</h3>
                  <p className="text-sm text-[#786b61]">{text(n.detail)}</p>
                </div>
                {unreadNotifications.includes(n.id) && (
                  <button
                    className={secondary}
                    onClick={() =>
                      setUnreadNotifications((old) =>
                        old.filter((v) => v !== n.id),
                      )
                    }
                  >
                    {t("markRead")}
                  </button>
                )}
              </article>
            ))
          ) : (
            <p className="p-5 text-sm">{t("empty")}</p>
          )}
        </div>
      </Panel>
    </Page>
  );
}
