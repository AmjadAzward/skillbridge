"use client";
import { T, useLanguage } from "@/components/language";
import { day, type Activity } from "@/lib/tools";
import { useWorkspaceValue } from "@/components/account";
import { guides } from "@/lib/resources";
import Link from "next/link";
import { Start, usePlan } from "@/components/plan";
import { schedule, toggle, tips } from "@/lib/career";
export default function Roadmap() {
  const { t } = useLanguage();
  const [plan, save] = usePlan();
  const [dates, saveDates] = useWorkspaceValue<Activity>("completedOn", {});
  if (!plan) return <Start />;
  const tasks = schedule(plan);
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <p className="eyebrow">
        {t(plan.role)} · {plan.hours} {t("hours per week")}
      </p>
      <h1 className="heading">
        <T v={"Your practice roadmap"} />
      </h1>
      <p className="hint">
        {t(
          "Weeks start when you begin the plan. Split longer exercises across sessions. Tick an exercise once you can demonstrate the result.",
        )}
      </p>
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3 print:hidden">
        <Link className="secondary-action" href="/timetable">
          {t("Weekly timetable")}
        </Link>
        <a className="secondary-action" href="/offline-study">
          {t("Offline lessons")}
        </a>
        <Link href="/dashboard" className="action">
          {t("See progress")}
        </Link>
        <Link className="secondary-action" href="/analyzer">
          {t("Edit plan")}
        </Link>
        <Link className="secondary-action" href="/progress">
          {t("Analytics")}
        </Link>
        <button className="secondary-action" onClick={() => window.print()}>
          <T v={"Print / Save PDF"} />
        </button>
      </div>
      {tasks.map(({ skill, task, hours, week, complete }, index) => (
        <article
          className="panel scroll-mt-20 break-inside-avoid space-y-4 target:border-primary"
          key={skill}
          id={"task-" + index}
        >
          <p className="eyebrow">
            {week.replace(/^Weeks?/, (w) => t(w))} · {hours} {t("hours")}
          </p>
          <h2 className="text-2xl font-bold">{t(skill)}</h2>
          <p className="leading-relaxed">{t(task)}</p>
          <a
            href={guides[skill][1]}
            target="_blank"
            rel="noreferrer"
            className="inline-block font-semibold text-primary"
          >
            {t(guides[skill][0])} ↗
          </a>
          <details className="rounded-xl bg-secondary/60 p-4">
            <summary className="cursor-pointer font-semibold">{t("How to start")}</summary>
            <p className="mt-2 text-sm leading-relaxed">{t(tips[skill])}</p>
          </details>
          <label className="block text-sm font-medium print:hidden">
            {t("Evidence or project link")}
            <textarea
              className="field"
              placeholder={t("What worked? What did you test? Add a link if available.")}
              maxLength={1500}
              rows={3}
              value={plan.notes[skill] ?? ""}
              onChange={(e) => save({ ...plan, notes: { ...plan.notes, [skill]: e.target.value } })}
            />
          </label>
          <p className="hidden whitespace-pre-wrap print:block">{plan.notes[skill]}</p>
          <label className="flex min-h-11 cursor-pointer items-center gap-3 font-semibold">
            <input
              className="size-5 accent-primary"
              type="checkbox"
              checked={complete}
              onChange={() => {
                const updated = { ...dates };
                if (complete) delete updated[skill];
                else updated[skill] = day();
                saveDates(updated);
                save({ ...plan, done: toggle(plan.done, skill) });
              }}
            />
            {t(complete ? "Completed" : "Mark complete")}
          </label>
        </article>
      ))}
      <section className="panel space-y-4">
        <h2 className="text-xl font-bold">
          {t(tasks.length ? "Apply what you learned" : "You marked all targets as known")}
        </h2>
        <Link className="action" href="/projects">
          {t("Browse practice projects →")}
        </Link>
      </section>
    </div>
  );
}
