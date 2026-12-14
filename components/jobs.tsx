"use client";
import { useEffect, useState } from "react";
import { usePlan } from "./plan";
import type { Skill } from "@/lib/career";
type Job = { title: string; company: string; url: string; location: string; date: string; skills: Skill[] };
export function Jobs() {
  const [plan] = usePlan();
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
  const matches = (job: Job) =>
    job.skills.filter((skill) => plan?.known.includes(skill) || plan?.done.includes(skill));
  const results = (jobs ?? [])
    .filter((j) =>
      [j.title, j.company, j.location, ...j.skills]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    )
    .sort((a, b) => matches(b).length - matches(a).length);
  return (
    <section className="space-y-4">
      <h1 className="heading">Remote jobs</h1>
      <p className="hint">
        From{" "}
        <a className="underline" target="_blank" rel="noreferrer" href="https://remotive.com/">
          Remotive
        </a>
        . Listings are delayed by at least 24 hours. Check location and availability on the original post.{" "}
        {plan ? "Sorted by your known and practiced skills." : "Build a plan to rank jobs by your skills."}
      </p>
      <div className="flex flex-wrap gap-3">
        <input
          type="search"
          aria-label="Find remote jobs"
          className="field flex-1 basis-56"
          placeholder="Skill, role or location"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setCount(6);
          }}
        />
        <a href="#compare" className="secondary-action">
          Compare descriptions ↓
        </a>
      </div>
      {failed ? (
        <p role="alert">
          Could not refresh listings.{" "}
          <a className="underline" href="https://remotive.com/remote-jobs">
            Browse Remotive
          </a>
        </p>
      ) : !jobs ? (
        <p role="status">Loading jobs…</p>
      ) : !results.length ? (
        <p>No matching jobs in the current feed.</p>
      ) : null}
      {results.slice(0, count).map((job) => (
        <article key={job.url} className="panel space-y-2">
          <p className="hint">
            {job.company} · {job.location} · {job.date}
          </p>
          <h2 className="text-xl font-bold">{job.title}</h2>
          {job.skills.length > 0 && <p className="hint">Detected skills · {job.skills.join(", ")}</p>}
          {matches(job).length > 0 && (
            <p className="text-sm font-medium">Your matches · {matches(job).join(", ")}</p>
          )}
          <a
            href={job.url}
            target="_blank"
            rel="noreferrer"
            className="inline-block font-semibold text-primary"
          >
            View job on Remotive ↗
          </a>
        </article>
      ))}
      {results.length > count && (
        <button className="secondary-action" onClick={() => setCount(count + 6)}>
          Show more jobs
        </button>
      )}
    </section>
  );
}
