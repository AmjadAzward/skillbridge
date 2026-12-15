"use client";
import { useLanguage, T } from "@/components/language";
import Link from "next/link";
import { useWorkspaceValue } from "@/components/account";
import { usePlan } from "@/components/plan";
import { streak, stages, weeklyActivity, type Activity, type Attempt, type Application } from "@/lib/tools";
import { schedule } from "@/lib/career";
function Bar({ label, value, total }: { label: string; value: number; total: number }) {
  return (
    <div>
      <div className="mb-1 flex justify-between gap-4 text-sm">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <div className="h-2 rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: (100 * value) / Math.max(total, 1) + "%" }}
        />
      </div>
    </div>
  );
}
export default function Progress() {
  const { t } = useLanguage();

  const [days] = useWorkspaceValue<string[]>("challengeDays", []);
  const [plan] = usePlan();
  const [attempts] = useWorkspaceValue<Attempt[]>("attempts", []);
  const [jobs] = useWorkspaceValue<Application[]>("applications", []);
  const [dates] = useWorkspaceValue<Activity>("completedOn", {});
  const weeks = weeklyActivity(Object.values(dates));
  const tasks = plan ? schedule(plan) : [];
  const completed = tasks.filter((t) => t.complete);
  const max = Math.max(1, ...weeks.map((w) => w.count));
  const average = attempts.length
    ? Math.round((100 * attempts.reduce((n, a) => n + a.score, 0)) / (5 * attempts.length))
    : null;
  return (
    <div className="space-y-6">
      <h1 className="heading">
        <T v={"My progress"} />
      </h1>
      <p>
        {t("Daily challenges ·")} {days.length} {t("completed ·")} {streak(days).current}{" "}
        {t("day streak · Best")} {streak(days).best}
      </p>
      <Link className="secondary-action" href="/certificates">
        {t("View certificates")}
      </Link>
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          ["Current plan", plan ? completed.length + " / " + tasks.length + t(" exercises") : "No plan yet"],
          ["Quiz average", average === null ? "No quizzes yet" : average + "%"],
          ["Tracked jobs", jobs.length],
        ].map(([label, value]) => (
          <section key={label} className="panel">
            <p className="hint">{t(String(label))}</p>
            <p className="mt-1 text-2xl font-bold">{t(String(value))}</p>
          </section>
        ))}
      </div>
      <div className="grid items-start gap-5 md:grid-cols-2">
        <section className="panel space-y-5">
          <h2 className="text-xl font-bold">{t("Weekly completions")}</h2>
          <div className="grid grid-cols-6 gap-2">
            {weeks.map((w) => (
              <div key={w.from} className="text-center">
                <strong>{w.count}</strong>
                <div className="my-2 flex h-32 items-end rounded-lg bg-secondary">
                  <div
                    className="w-full rounded-lg bg-primary"
                    style={{ height: (100 * w.count) / max + "%" }}
                  />
                </div>
                <span className="text-xs">{w.from.slice(5)}</span>
              </div>
            ))}
          </div>
          <p className="hint">
            {t(
              "Exercises completed across all plans, by week starting Monday. Earlier completions without a date only count in plan totals.",
            )}
          </p>
          <Link className="secondary-action" href={plan ? "/roadmap" : "/analyzer"}>
            {plan ? t("Open roadmap") : t("Create a plan")}
          </Link>
        </section>
        <section className="panel space-y-4">
          <h2 className="text-xl font-bold">{t("Application stages")}</h2>
          {stages.map((stage) => (
            <Bar
              key={stage}
              label={t(stage)}
              value={jobs.filter((j) => j.stage === stage).length}
              total={jobs.length}
            />
          ))}
          <Link className="secondary-action" href="/applications">
            {t("Track jobs")}
          </Link>
        </section>
      </div>
      <section className="panel space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">{t("Quiz history")}</h2>
          <Link href="/quiz" className="action">
            {t("Take a quiz")}
          </Link>
        </div>
        <p className="hint">
          {t("Includes your last 100 finished attempts. Scores reflect these practice questions only.")}
        </p>
        {attempts.map((a, i) => (
          <article key={i} className="space-y-2 border-t pt-4">
            <Bar label={a.date + " · " + t(a.role)} value={a.score} total={5} />
            <p className="hint">
              {a.score} {t("of 5 correct")}
              {a.missed.length ? t(" · Review ") + [...new Set(a.missed)].map(t).join(", ") : ""}
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
