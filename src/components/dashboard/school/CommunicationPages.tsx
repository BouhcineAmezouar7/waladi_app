"use client";
import { useState } from "react";
import { Bell, Mail, Send } from "lucide-react";
import { useSchoolDemo } from "./SchoolDemoProvider";
import {
  Page,
  Panel,
  SearchField,
  field,
  primary,
  secondary,
  useSchoolText,
} from "./SchoolUI";
export function MessagesPage() {
  const { t, text } = useSchoolText();
  const { threads, reply, unread, setUnread } = useSchoolDemo();
  const [selected, setSelected] = useState("1");
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const thread = threads.find((s) => s.id === selected);
  return (
    <Page module="messages">
      <div className="grid min-w-0 gap-4 xl:grid-cols-[280px_minmax(0,1fr)]">
        <Panel title={t("inbox")}>
          <SearchField value={query} onChange={setQuery} />
          <div className="mt-3 grid gap-2">
            {threads
              .filter((s) =>
                text(s.name)
                  .toLocaleLowerCase()
                  .includes(query.toLocaleLowerCase()),
              )
              .map((s) => (
                <button
                  key={s.id}
                  onClick={() => {
                    setSelected(s.id);
                    setMessage("");
                    setUnread((old) => old.filter((id) => id !== s.id));
                  }}
                  className={`flex items-center gap-3 rounded-xl p-3 text-start ${selected === s.id ? "bg-[#eff5d9]" : "bg-[#f7f1e7]"}`}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-[#486914]">
                    <Mail size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <strong className="block text-sm">{text(s.name)}</strong>
                    <span className="block truncate text-xs text-[#786b61]">
                      {text(s.messages.at(-1)?.text ?? "")}
                    </span>
                  </span>
                  {unread.includes(s.id) && (
                    <span className="size-2 rounded-full bg-[#c95700]" />
                  )}
                </button>
              ))}
          </div>
        </Panel>
        <Panel title={thread ? text(thread.name) : t("selectConversation")}>
          <div className="flex min-h-64 flex-col gap-3 rounded-2xl bg-[#f7f1e7] p-4">
            {thread?.messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm ${m.mine ? "self-end bg-[#e6efc1]" : "self-start bg-white"}`}
              >
                {text(m.text)}
              </div>
            ))}
          </div>
          {thread && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (message.trim()) {
                  reply(thread.id, message.trim());
                  setUnread((old) => old.filter((id) => id !== thread.id));
                  setMessage("");
                }
              }}
              className="mt-4 flex flex-col gap-2 sm:flex-row"
            >
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t("reply")}
                aria-label={t("reply")}
                className={`${field} w-full sm:min-w-0 sm:flex-1`}
              />
              <button
                className={`${primary} w-full sm:w-auto`}
                disabled={!message.trim()}
              >
                <Send size={17} className="rtl:-scale-x-100" />
                {t("send")}
              </button>
            </form>
          )}
        </Panel>
      </div>
    </Page>
  );
}
export function NotificationsPage() {
  const { t, text } = useSchoolText();
  const { threads, unread, setUnread } = useSchoolDemo();
  const [only, setOnly] = useState(false);
  return (
    <Page
      module="notifications"
      action={
        <button className={primary} onClick={() => setUnread([])}>
          {t("readAll")}
        </button>
      }
    >
      <Panel
        action={
          <button
            aria-pressed={only}
            onClick={() => setOnly(!only)}
            className={secondary}
          >
            {t(only ? "all" : "unread")}
          </button>
        }
      >
        {threads
          .filter((s) => !only || unread.includes(s.id))
          .map((s) => (
            <button
              key={s.id}
              onClick={() =>
                setUnread((old) =>
                  old.includes(s.id)
                    ? old.filter((id) => id !== s.id)
                    : [...old, s.id],
                )
              }
              className="flex w-full items-center gap-3 border-b border-[#eee5d8] p-3 text-start last:border-0 hover:bg-[#f7f1e7]"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#fff0cf] text-[#99500c]">
                <Bell size={18} />
              </span>
              <span className="min-w-0 flex-1">
                <strong className="block text-sm">{text(s.name)}</strong>
                <span className="text-sm text-[#786b61]">
                  {text(s.messages[0].text)}
                </span>
              </span>
              <span className="text-xs font-bold text-[#486914]">
                {t(unread.includes(s.id) ? "unread" : "read")}
              </span>
            </button>
          ))}
        {only && !unread.length && (
          <p className="p-4 text-center text-sm">{t("empty")}</p>
        )}
      </Panel>
    </Page>
  );
}
