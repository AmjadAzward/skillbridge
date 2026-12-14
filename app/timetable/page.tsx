"use client";
import Link from "next/link";
import { Start, usePlan } from "@/components/plan";
import { useWorkspaceValue } from "@/components/account";
import { schedule, toggle } from "@/lib/career";
import { days, timetable } from "@/lib/study";
import { useLanguage } from "@/components/language";
export default function Timetable() {
  const [plan] = usePlan();
  const { t } = useLanguage();
  const [selected, save] = useWorkspaceValue<number[]>("studyDays", [0, 2, 4]);
  if (!plan) return <Start />;
  const sessions = timetable(schedule(plan), plan.hours, selected);
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <p className="eyebrow">
        {plan.role} · {plan.hours} hours per week
      </p>
      <h1 className="heading">{t("Weekly timetable")}</h1>
      <p>
        Choose your study days. Week 1 starts with your next study week. Completing exercises recalculates the
        remaining schedule.
      </p>
      <div className="flex flex-wrap gap-2 print:hidden">
        {days.map((name, i) => (
          <button
            key={name}
            aria-pressed={selected.includes(i)}
            className={selected.includes(i) ? "action" : "secondary-action"}
            onClick={() => save(toggle(selected, i))}
          >
            {t(name)}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 print:hidden">
        <Link href="/profile" className="secondary-action">
          Change weekly hours
        </Link>
        <button className="secondary-action" onClick={() => window.print()}>
          Print / Save PDF
        </button>
      </div>
      {!selected.length ? (
        <p>Select at least one day.</p>
      ) : !sessions.length ? (
        <Link href="/projects">All exercises covered. Try a project.</Link>
      ) : (
        sessions.map((s) => (
          <section key={s.week + "-" + s.day} className="panel break-inside-avoid space-y-2">
            <p className="eyebrow">
              {t("Week")} {s.week} · {s.minutes} min
            </p>
            <h2 className="text-xl font-bold">{t(days[s.day])}</h2>
            {s.parts.map((p) => (
              <Link
                className="block text-primary font-semibold"
                key={p.skill}
                href={"/roadmap#task-" + schedule(plan).findIndex((a) => a.skill === p.skill)}
              >
                {p.skill} · {p.minutes} min
              </Link>
            ))}
          </section>
        ))
      )}
    </div>
  );
}
