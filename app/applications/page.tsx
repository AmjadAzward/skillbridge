"use client";
import { T, useLanguage } from "@/components/language";
import { useState } from "react";
import Link from "next/link";
import { useWorkspaceValue } from "@/components/account";
import {
  applicationDates,
  calendar,
  newApplication,
  day,
  stages,
  webLink,
  type Application,
  type Stage,
} from "@/lib/tools";
export default function Applications() {
  const { t } = useLanguage();
  const [items, save] = useWorkspaceValue<Application[]>("applications", []);
  const [draft, setDraft] = useState<Application | null>(null);
  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const follow = (a: Application) =>
    a.followUp && a.followUp <= day() && !["Rejected", "Withdrawn"].includes(a.stage);
  const due = (a: Application) => follow(a) || (a.stage === "Saved" && a.deadline && a.deadline <= day());
  const results = items.filter(
    (a) =>
      (!filter || (filter === "Due" ? due(a) : a.stage === filter)) &&
      [a.title, a.company, a.notes].join(" ").toLowerCase().includes(search.trim().toLowerCase()),
  );
  function update(a: Application) {
    save([{ ...a, updated: day() }, ...items.filter((item) => item.id !== a.id)]);
  }
  function edit(item: Application) {
    setDraft(item);
    setError("");
    window.scrollTo(0, 0);
  }
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow mb-2">{t("Job search")}</p>
          <h1 className="heading">
            <T v={"Application tracker"} />
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/trends" className="secondary-action">
            <T v={"Find jobs"} />
          </Link>
          {!draft && (
            <button className="action" disabled={items.length >= 100} onClick={() => edit(newApplication())}>
              <T v={"Add application"} />
            </button>
          )}
        </div>
      </div>
      <p className="hint">
        {items.length} {t("of 100 records ·")} {items.filter(due).length}{" "}
        {t("records due. Dashboard reminders include overdue items and the next seven days.")}
      </p>
      {applicationDates(items).some((r) => r.date >= day()) && (
        <section className="panel space-y-3">
          <h2 className="font-bold">{t("Calendar reminders")}</h2>
          <p className="hint">
            {t(
              "Import the file into your calendar and enable alerts. Changes here do not update imported events.",
            )}
          </p>
          <p className="hint">
            {t(
              "Includes company and job titles. Alerts are set for 9 am local time on the day before and the day of each upcoming deadline or follow-up.",
            )}
          </p>
          <button
            className="secondary-action"
            onClick={() => {
              const url = URL.createObjectURL(
                new Blob([calendar(items, new Date(), t)], { type: "text/calendar;charset=utf-8" }),
              );
              const a = document.createElement("a");
              a.href = url;
              a.download = "skillbridge-reminders.ics";
              a.click();
              setTimeout(() => URL.revokeObjectURL(url), 30000);
            }}
          >
            {t("Download calendar")}
          </button>
        </section>
      )}
      {draft && (
        <form
          className="panel grid gap-4 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            const cleaned = {
              ...draft,
              title: draft.title.trim(),
              company: draft.company.trim(),
              url: draft.url.trim(),
            };
            if (!cleaned.title || !cleaned.company) {
              setError("Enter a company and role.");
              return;
            }
            if (cleaned.url && !webLink(cleaned.url)) {
              setError("Use a complete HTTP or HTTPS job link.");
              return;
            }
            update(cleaned);
            setDraft(null);
            setFilter("");
            setSearch("");
          }}
        >
          {(["company", "title", "url"] as const).map((key) => (
            <label key={key} className="font-semibold">
              <T v={key === "company" ? "Company" : key === "title" ? "Job title" : "Job link (optional)"} />
              <input
                className="field"
                type={key === "url" ? "url" : "text"}
                maxLength={key === "url" ? 1000 : 150}
                required={key !== "url"}
                value={draft[key]}
                onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}
              />
            </label>
          ))}
          <label className="font-semibold">
            <T v={"Stage"} />
            <select
              className="field"
              value={draft.stage}
              onChange={(e) => setDraft({ ...draft, stage: e.target.value as Stage })}
            >
              {stages.map((s) => (
                <option value={s} key={s}>
                  {t(s)}
                </option>
              ))}
            </select>
          </label>
          <label className="min-w-0 font-semibold">
            <T v={"Application deadline"} />
            <input
              className="field"
              type="date"
              value={draft.deadline ?? ""}
              onChange={(e) => setDraft({ ...draft, deadline: e.target.value })}
            />
          </label>
          <label className="min-w-0 font-semibold">
            <T v={"Follow-up date"} />
            <input
              type="date"
              className="field"
              value={draft.followUp}
              onChange={(e) => setDraft({ ...draft, followUp: e.target.value })}
            />
          </label>
          <label className="font-semibold sm:col-span-2">
            <T v={"Private notes"} />
            <textarea
              className="field"
              rows={3}
              maxLength={1000}
              value={draft.notes}
              onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
            />
          </label>
          {error && <p role="alert">{t(error)}</p>}
          <div className="flex flex-wrap gap-2 sm:col-span-2">
            <button className="action">
              <T v="Save application" />
            </button>
            <button type="button" className="secondary-action" onClick={() => setDraft(null)}>
              <T v={"Cancel"} />
            </button>
          </div>
        </form>
      )}
      <div className="grid gap-2 sm:grid-cols-[1fr_14rem]">
        <input
          aria-label={t("Search applications")}
          className="field"
          type="search"
          placeholder={t("Search companies, titles or notes")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="field"
          aria-label={t("Filter by stage")}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">{t("All stages")}</option>
          <option value="Due">{t("Due now")}</option>
          {stages.map((s) => (
            <option value={s} key={s}>
              {t(s)}
            </option>
          ))}
        </select>
      </div>
      {!results.length && (
        <p className="panel text-center">
          {items.length
            ? t("No records match these filters.")
            : t("Save a remote job or add an application to start tracking it.")}
        </p>
      )}
      {results.map((a) => (
        <article key={a.id} className="panel space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="eyebrow">{a.company}</p>
              <h2 className="mt-2 text-xl font-bold">{a.title}</h2>
            </div>
            <select
              className="rounded-xl border bg-background p-3"
              aria-label={t("Stage for ") + a.title}
              disabled={!!draft}
              value={a.stage}
              onChange={(e) => update({ ...a, stage: e.target.value as Stage })}
            >
              {stages.map((s) => (
                <option value={s} key={s}>
                  {t(s)}
                </option>
              ))}
            </select>
          </div>
          <p className="hint">
            {t("Updated")} {a.updated}
            {a.deadline && (
              <span>
                {" "}
                {t("· Apply by")} {a.deadline}
                {a.stage === "Saved" && a.deadline <= day() ? t(" (due)") : ""}
              </span>
            )}
            {a.followUp && (
              <span className={follow(a) ? "font-semibold text-primary" : ""}>
                {" "}
                {t("· Follow up")} {a.followUp}
                {follow(a) ? t(" (due)") : ""}
              </span>
            )}
          </p>
          <p className="whitespace-pre-wrap">{a.notes}</p>
          <div className="flex flex-wrap items-center gap-3">
            {webLink(a.url) && (
              <a href={a.url} target="_blank" rel="noreferrer" className="secondary-action">
                {t("Job post ↗")}
              </a>
            )}
            <button disabled={!!draft} className="secondary-action" onClick={() => edit(a)}>
              <T v={"Edit"} />
            </button>
            <button
              disabled={!!draft}
              className="min-h-11 px-2 text-sm font-semibold text-red-600"
              onClick={() => {
                if (confirm(t("Remove this application?"))) save(items.filter((item) => item.id !== a.id));
              }}
            >
              <T v={"Delete"} />
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
