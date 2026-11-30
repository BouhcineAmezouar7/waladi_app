"use client";
import { useRef, useState, type FormEvent } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Link } from "@/i18n/navigation";
import {
  schoolConfigs,
  type SchoolConfig,
  type SchoolModule,
  type SchoolRecord,
} from "@/data/school-dashboard";
import { useSchoolDemo } from "./SchoolDemoProvider";
import {
  Page,
  Panel,
  Pill,
  SearchField,
  Table,
  field,
  primary,
  secondary,
  useSchoolText,
} from "./SchoolUI";

export function RecordManager({
  module,
  create = false,
}: {
  module: SchoolModule;
  create?: boolean;
}) {
  const { t, text } = useSchoolText();
  const { records, upsert, remove } = useSchoolDemo();
  const config: SchoolConfig = schoolConfigs[module];
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<SchoolRecord | null>(null);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const deleteDialog = useRef<HTMLDialogElement>(null);
  const blank = (): SchoolRecord =>
    Object.fromEntries([
      ["id", ""],
      ...config.fields.map((f) => [f.key, ""]),
    ]) as SchoolRecord;
  // Query-driven quick actions initialize an inline form without requiring a browser effect.
  const [quickOpen, setQuickOpen] = useState(create);
  const draft = editing ?? (quickOpen ? blank() : null);
  function open(record?: SchoolRecord) {
    setQuickOpen(false);
    setEditing(record ? { ...record } : blank());
    setError("");
    dialog.current?.showModal();
  }
  function close() {
    dialog.current?.close();
    setQuickOpen(false);
    setEditing(null);
    setError("");
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!draft) return;
    const form = new FormData(e.currentTarget);
    const next: SchoolRecord = {
      id: draft.id || `${module}-${crypto.randomUUID()}`,
    };
    for (const f of config.fields) {
      const v = String(form.get(f.key) ?? "").trim();
      if (!v) {
        setError(t("required"));
        return;
      }
      next[f.key] =
        f.kind !== "select" && v === text(draft[f.key] ?? "")
          ? draft[f.key]
          : v;
    }
    upsert(module, next);
    close();
  }
  const statuses = config.fields.find((f) => f.key === "status")?.options;
  const filtered = records[module].filter(
    (r) =>
      (!status || r.status === status) &&
      config.fields.some((f) =>
        text(r[f.key] ?? "")
          .toLocaleLowerCase()
          .includes(query.trim().toLocaleLowerCase()),
      ),
  );
  const pages = Math.max(1, Math.ceil(filtered.length / 8));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * 8, current * 8);
  function editor(record: SchoolRecord) {
    return (
      <form key={record.id || "new"} onSubmit={submit} className="grid gap-4">
        <h2 className="font-rounded text-2xl font-bold">
          {t(record.id ? "editRecord" : "newRecord")}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {config.fields.map((f) => {
            const value = record[f.key] ?? "";
            const initial = f.kind === "select" ? value : text(value);
            return (
              <label
                key={f.key}
                className={`grid gap-1.5 text-sm font-bold ${f.kind === "textarea" ? "sm:col-span-2" : ""}`}
              >
                {t(f.key)}
                {f.kind === "select" ? (
                  <select
                    name={f.key}
                    defaultValue={initial}
                    required
                    className={field}
                  >
                    <option value="">—</option>
                    {f.options?.map((o) => (
                      <option value={o} key={o}>
                        {text(o)}
                      </option>
                    ))}
                  </select>
                ) : f.kind === "textarea" ? (
                  <textarea
                    name={f.key}
                    defaultValue={initial}
                    required
                    rows={4}
                    className={field}
                  />
                ) : (
                  <input
                    name={f.key}
                    type={f.kind ?? "text"}
                    defaultValue={initial}
                    required
                    className={field}
                    min={f.kind === "number" ? 0 : undefined}
                    max={
                      f.key === "score"
                        ? 20
                        : f.key === "rate"
                          ? 100
                          : undefined
                    }
                    step={f.key === "score" ? 0.1 : undefined}
                    dir={
                      ["email", "tel", "number", "date", "time"].includes(
                        f.kind ?? "",
                      )
                        ? "ltr"
                        : undefined
                    }
                  />
                )}
              </label>
            );
          })}
        </div>
        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}
        <div className="flex flex-wrap justify-end gap-2">
          <button type="button" onClick={close} className={secondary}>
            {t("cancel")}
          </button>
          <button type="submit" className={primary}>
            {t("save")}
          </button>
        </div>
      </form>
    );
  }
  return (
    <Page
      module={module}
      action={
        <button onClick={() => open()} className={primary}>
          <Plus size={18} />
          {t("add")}
        </button>
      }
    >
      {quickOpen && !editing && draft && <Panel>{editor(draft)}</Panel>}
      <Panel>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <div className="w-full sm:max-w-xs">
            <SearchField
              value={query}
              onChange={(v) => {
                setQuery(v);
                setPage(1);
              }}
            />
          </div>
          {statuses && (
            <select
              aria-label={t("status")}
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
              className={`${field} w-full sm:w-auto`}
            >
              <option value="">{t("all")}</option>
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {text(s)}
                </option>
              ))}
            </select>
          )}
          <p className="ms-auto text-sm text-[#786b61]">
            {t("recordCount", { n: filtered.length })}
          </p>
        </div>
        <Table
          head={[...config.fields.map((f) => t(f.key)), t("actions")]}
          rows={visible.map((r) => [
            ...config.fields.map((f) =>
              f.key === "status" ? (
                <Pill key={f.key} value={r[f.key]} />
              ) : f.key === "name" && module === "students" ? (
                <Link
                  key={f.key}
                  href={`/school/students/${r.id}`}
                  className="font-bold text-[#486914] hover:underline"
                >
                  {text(r[f.key])}
                </Link>
              ) : (
                <span
                  key={f.key}
                  className="wrap-break-word"
                  dir={
                    ["email", "tel", "number", "date", "time"].includes(
                      f.kind ?? "",
                    )
                      ? "ltr"
                      : undefined
                  }
                >
                  {text(r[f.key] ?? "")}
                  {f.key === "rate" ? "%" : ""}
                </span>
              ),
            ),
            <div key="actions" className="flex gap-1">
              <button
                type="button"
                onClick={() => open(r)}
                aria-label={t("edit")}
                className="grid size-9 place-items-center rounded-lg bg-[#eff5d9] text-[#486914]"
              >
                <Pencil size={16} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeleting(r.id);
                  deleteDialog.current?.showModal();
                }}
                aria-label={t("delete")}
                className="grid size-9 place-items-center rounded-lg bg-[#fce7e0] text-[#a13a2d]"
              >
                <Trash2 size={16} />
              </button>
            </div>,
          ])}
        />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#786b61]">
          <span>{t("pageCount", { page: current, total: pages })}</span>
          <div className="flex gap-2">
            <button
              className={secondary}
              disabled={current === 1}
              onClick={() => setPage(current - 1)}
            >
              {t("previousPage")}
            </button>
            <button
              className={secondary}
              disabled={current === pages}
              onClick={() => setPage(current + 1)}
            >
              {t("nextPage")}
            </button>
          </div>
        </div>
      </Panel>
      <dialog
        ref={dialog}
        aria-label={t("editRecord")}
        onClose={() => {
          setEditing(null);
          setError("");
        }}
        className="m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100vw-1.5rem)] max-w-[620px] overflow-y-auto overscroll-contain rounded-3xl bg-[#fffdf9] p-4 text-[#281a13] shadow-xl backdrop:bg-[#281a13]/45 sm:p-7"
      >
        {editing && editor(editing)}
      </dialog>
      <dialog
        ref={deleteDialog}
        aria-label={t("confirmDelete")}
        onClose={() => setDeleting(null)}
        className="m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100vw-1.5rem)] max-w-[400px] overflow-y-auto rounded-2xl bg-[#fffdf9] p-5 text-[#281a13] backdrop:bg-[#281a13]/45"
      >
        <h2 className="font-rounded text-xl font-bold">{t("confirmDelete")}</h2>
        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <button
            onClick={() => deleteDialog.current?.close()}
            className={secondary}
          >
            {t("cancel")}
          </button>
          <button
            onClick={() => {
              if (deleting) remove(module, deleting);
              deleteDialog.current?.close();
            }}
            className={primary}
          >
            {t("delete")}
          </button>
        </div>
      </dialog>
    </Page>
  );
}
export function StudentDetail({ id }: { id: string }) {
  const { t, text } = useSchoolText();
  const { records } = useSchoolDemo();
  const r = records.students.find((s) => s.id === id);
  return (
    <Page
      module="students"
      action={
        <Link href="/school/students" className={secondary}>
          {t("back")}
        </Link>
      }
    >
      {r ? (
        <Panel title={text(r.name)}>
          <dl className="grid gap-4 sm:grid-cols-2">
            {(schoolConfigs.students as SchoolConfig).fields.map((f) => (
              <div key={f.key} className="rounded-xl bg-[#f7f1e7] p-4">
                <dt className="text-xs font-bold text-[#786b61]">{t(f.key)}</dt>
                <dd className="mt-2 font-bold">
                  {f.key === "status" ? (
                    <Pill value={r[f.key]} />
                  ) : (
                    text(r[f.key])
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Panel>
      ) : (
        <Panel>{t("noResults")}</Panel>
      )}
    </Page>
  );
}
