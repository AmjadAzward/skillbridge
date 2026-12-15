"use client";
import { useLanguage } from "@/components/language";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useWorkspaceValue } from "./account";
import { newApplication, type Application } from "@/lib/tools";
import { usePlan } from "./plan";
import { jobMatch } from "@/lib/study";
import type { Skill } from "@/lib/career";
type Job = { title: string; company: string; url: string; location: string; date: string; skills: Skill[] };
export function Jobs() {
  const { t } = useLanguage();

  const [plan] = usePlan();
  const [records, saveRecords] = useWorkspaceValue<Application[]>("applications", []);
  const [jobs, setJobs] = useState<Job[] | null>(null);
  const [query, setQuery] = useState("");
  const [count, setCount] = useState(6);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    fetch("/api/jobs")
      .then(async (r) => {
        if (!r.ok) throw Error();
        setJobs((await r.json()).jobs);
      })
      .catch(() => setFailed(true));
  }, []);
  const match = (job: Job) => jobMatch(job.skills, plan ? [...plan.known, ...plan.done] : []);
  const matches = (job: Job) => match(job).matched;
  const results = (jobs ?? [])
    .filter((j) =>
      [j.title, j.company, j.location, ...j.skills]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    )
    .sort(
      (a, b) => (match(b).percent ?? -1) - (match(a).percent ?? -1) || matches(b).length - matches(a).length,
    );
  return (
    <section className="space-y-4">
      <div className="flex flex-wrap justify-between gap-3">
        <h1 className="heading">{t("Remote jobs")}</h1>
        <Link href="/applications" className="secondary-action">
          {t("My tracker (")}
          {records.length})
        </Link>
      </div>
      <p className="hint">
        {t("From")}{" "}
        <a className="underline" target="_blank" rel="noreferrer" href="https://remotive.com/">
          Remotive
        </a>
        {t(
          ". Listings are delayed by at least 24 hours. Check location and availability on the original post.",
        )}{" "}
        {plan
          ? t("Sorted by your known and practiced skills.")
          : t("Build a plan to rank jobs by your skills.")}
      </p>
      <div className="flex flex-wrap gap-3">
        <input
          type="search"
          aria-label={t("Find remote jobs")}
          className="field flex-1 basis-56"
          placeholder={t("Skill, role or location")}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setCount(6);
          }}
        />
        <a href="#compare" className="secondary-action">
          {t("Compare descriptions ↓")}
        </a>
      </div>
      {failed ? (
        <p role="alert">
          {t("Could not refresh listings.")}{" "}
          <a className="underline" href="https://remotive.com/remote-jobs">
            {t("Browse Remotive")}
          </a>
        </p>
      ) : !jobs ? (
        <p role="status">{t("Loading jobs…")}</p>
      ) : !results.length ? (
        <p>{t("No matching jobs in the current feed.")}</p>
      ) : null}
      {results.slice(0, count).map((job) => (
        <article key={job.url} className="panel space-y-2">
          <p className="hint">
            {job.company} · {t(job.location)} · {job.date}
          </p>
          <h2 className="text-xl font-bold">{job.title}</h2>
          {plan && job.skills.length > 0 ? (
            <div className="rounded-xl bg-primary/5 p-3">
              <strong className="text-primary">
                {match(job).percent}
                {t("% skill match")}
              </strong>{" "}
              · {matches(job).length}/{job.skills.length} {t("known or practiced")}
              <div className="my-2 h-2 rounded-full bg-secondary">
                <div className="h-2 rounded-full bg-primary" style={{ width: match(job).percent + "%" }} />
              </div>
              {match(job).missing.length > 0 && (
                <p className="hint">
                  {t("Gaps ·")} {match(job).missing.map(t).join(", ")}
                </p>
              )}
            </div>
          ) : !plan ? (
            <Link className="hint underline" href="/profile">
              {t("Set up your skills to see a match percentage")}
            </Link>
          ) : (
            <p className="hint">{t("No recognized skills to compare.")}</p>
          )}
          {job.skills.length > 0 && (
            <p className="hint">
              {t("Detected skills ·")} {job.skills.map(t).join(", ")}
            </p>
          )}
          {matches(job).length > 0 && (
            <p className="text-sm font-medium">
              {t("Your matches ·")} {matches(job).map(t).join(", ")}
            </p>
          )}
          <a
            href={job.url}
            target="_blank"
            rel="noreferrer"
            className="inline-block font-semibold text-primary"
          >
            {t("View job on Remotive ↗")}
          </a>
          <div>
            {records.some((a) => a.url === job.url) ? (
              <Link href="/applications" className="secondary-action">
                {t("Saved · Open tracker")}
              </Link>
            ) : (
              <button
                className="secondary-action"
                disabled={records.length >= 100}
                onClick={() =>
                  saveRecords([
                    newApplication(job.company.trim().slice(0, 150), job.title.trim().slice(0, 150), job.url),
                    ...records,
                  ])
                }
              >
                {records.length >= 100 ? t("Tracker full") : t("Save job")}
              </button>
            )}
          </div>
        </article>
      ))}
      {results.length > count && (
        <button className="secondary-action" onClick={() => setCount(count + 6)}>
          {t("Show more jobs")}
        </button>
      )}
    </section>
  );
}
