"use client";
import { T, useLanguage } from "@/components/language";
import { Daily } from "@/components/daily";
import Link from "next/link";
import { ToolLinks } from "@/components/tool-links";
import { Start, usePlan } from "@/components/plan";
import { schedule } from "@/lib/career";
import { ArrowRight, CalendarDays, Clock, CheckCircle } from "lucide-react";
export default function Dashboard() {
  const { t } = useLanguage();
  const [plan] = usePlan();
  if (!plan)
    return (
      <div className="space-y-6">
        <Daily />
        <Start />
        <ToolLinks />
      </div>
    );
  const tasks = schedule(plan);
  const pending = tasks.filter((t) => !t.complete);
  const next = pending[0];
  const remaining = pending.reduce((sum, t) => sum + t.hours, 0);
  const covered = plan.targets.filter((s) => plan.known.includes(s) || plan.done.includes(s));
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-3">
            <T v={"My dashboard"} />
          </p>
          <h1 className="heading">{t(plan.role)}</h1>
        </div>
        <Link href="/analyzer" className="secondary-action">
          <T v={"Edit my plan"} />
        </Link>
      </div>
      <Daily />
      <section className="grid grid-cols-2 gap-2 sm:gap-4 sm:grid-cols-3">
        {[
          {
            icon: CheckCircle,
            title: "Exercises completed",
            value: tasks.length - pending.length + " / " + tasks.length,
          },
          { icon: Clock, title: "Practice remaining", value: remaining + " " + t("hours") },
          {
            icon: CalendarDays,
            title: plan.hours + " " + t("hours per week"),
            value: remaining
              ? "~" + Math.ceil(remaining / plan.hours) + " " + t("weeks")
              : "Ready for a project",
          },
        ].map(({ icon: Icon, title, value }) => (
          <div
            className="panel group max-sm:p-3 max-sm:last:col-span-2 max-sm:last:flex max-sm:last:flex-wrap max-sm:last:items-center max-sm:last:gap-2"
            key={t(title)}
          >
            <Icon className="mb-2 size-5 text-primary sm:mb-4 sm:size-6 max-sm:group-last:mb-0" />
            <p className="hint max-sm:text-xs max-sm:min-h-10 max-sm:group-last:min-h-0">{t(title)}</p>
            <p className="mt-1 text-xl font-bold sm:text-2xl max-sm:ml-auto max-sm:group-last:mt-0">
              {t(value)}
            </p>
          </div>
        ))}
      </section>
      <section className="rounded-3xl bg-gradient-to-br from-violet-800 to-indigo-700 p-5 text-white sm:p-9">
        <p className="text-sm font-medium text-violet-100">
          {next ? t("Next exercise ·") + " " + next.hours + " " + t("hours") : t("Project practice")}
        </p>
        <h2 className="mt-3 text-3xl font-bold">{next ? t(next.skill) : t("Put your skills to work")}</h2>
        <p className="my-5 max-w-2xl leading-relaxed">
          {t(next?.task ?? "Choose a project, build a working version and add the result to your portfolio.")}
        </p>
        <Link
          className="inline-flex items-center gap-3 rounded-xl bg-white px-5 py-3 font-bold text-violet-800"
          href={next ? "/roadmap#task-" + tasks.indexOf(next) : "/projects"}
        >
          {t(next ? "Open exercise" : "Choose a project")}
          <ArrowRight size={18} />
        </Link>
      </section>
      <ToolLinks />
      <div className="grid gap-5 md:grid-cols-2">
        <section className="panel space-y-4">
          <h2 className="text-xl font-bold">{t("Skill coverage")}</h2>
          <p>
            {covered.length} {t("of")} {plan.targets.length} {t("known or practiced")}
          </p>
          <div className="h-3 overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full bg-primary"
              style={{ width: (100 * covered.length) / plan.targets.length + "%" }}
            />
          </div>
          <p className="hint">
            {t("Based on your selections and completed exercises. This does not measure job readiness.")}
          </p>
          <Link href="/roadmap" className="inline-block font-semibold text-primary">
            {t("View full roadmap →")}
          </Link>
        </section>
        <section className="panel space-y-4">
          <h2 className="text-xl font-bold">{t("Build your portfolio")}</h2>
          <p className="hint">
            {t(
              "Save a short explanation of what you built and how you tested it in each exercise. Import those notes into a printable portfolio.",
            )}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link className="secondary-action" href="/portfolio">
              {t("My portfolio")}
            </Link>
            <Link className="secondary-action" href="/projects">
              {t("Find projects")}
            </Link>
          </div>
        </section>
      </div>
      <p className="hint">
        {t("Print your roadmap to keep a copy or share a finished portfolio from My portfolio.")}
      </p>
    </div>
  );
}
