"use client";
import { useLanguage } from "@/components/language";
import { jobMatch } from "@/lib/study";
import { Jobs } from "@/components/jobs";
import { useState } from "react";
import { detect, skills } from "@/lib/career";
import { usePlan } from "@/components/plan";
import Link from "next/link";

export default function Compare() {
  const { t } = useLanguage();

  const [text, setText] = useState("");
  const [plan, save] = usePlan();
  const posts = text
    .split(/^[ \t]*---+[ \t]*$/m)
    .map((s) => s.trim())
    .filter(Boolean)
    .map(detect);
  const counts = skills
    .map((skill) => ({ skill, count: posts.filter((post) => post.includes(skill)).length }))
    .filter((s) => s.count)
    .sort((a, b) => b.count - a.count);
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Jobs />
      <p id="compare" className="eyebrow scroll-mt-24">
        {t("Job comparison")}
      </p>
      <h2 className="heading">{t("What do these jobs have in common?")}</h2>
      <p className="hint">
        {t(
          "Paste job descriptions separated by a line with three dashes (---). Each skill counts once per posting. Results reflect only your sample. Text is discarded when you leave.",
        )}
      </p>
      <textarea
        className="field"
        aria-label={t("Job descriptions")}
        rows={7}
        maxLength={100000}
        spellCheck={false}
        autoComplete="off"
        placeholder={t("React, JavaScript and Git\n---\nReact and TypeScript")}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <section className="panel space-y-5">
        <h2 className="text-xl font-bold">
          {posts.length} {t("postings ·")} {counts.length} {t("recognized skills")}
        </h2>
        {plan &&
          posts.map((skills, i) => {
            const score = jobMatch(skills, [...plan.known, ...plan.done]);
            return (
              <p key={i}>
                {t("Job")} {i + 1} ·{" "}
                {score.percent === null ? t("No recognized skills") : score.percent + t("% skill match")}
                {score.missing.length > 0 && t(" · Gaps: ") + score.missing.map(t).join(", ")}
              </p>
            );
          })}
        {!counts.length && (
          <p className="hint">{t("Try including specific tools or skills such as SQL, Figma or React.")}</p>
        )}
        {counts.map(({ skill, count }) => (
          <div key={skill}>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <strong>
                {t(skill)} · {count}/{posts.length}
              </strong>
              {plan && (
                <button
                  className="text-sm font-semibold text-primary"
                  disabled={plan.targets.includes(skill)}
                  onClick={() => save({ ...plan, targets: [...plan.targets, skill] })}
                >
                  {plan.targets.includes(skill) ? t("In your plan") : t("+ Add to plan")}
                </button>
              )}
            </div>
            <div className="h-2 rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: (count / posts.length) * 100 + "%" }}
              />
            </div>
          </div>
        ))}
      </section>
      <Link className="action" href={plan ? "/roadmap" : "/analyzer"}>
        {plan ? t("See updated roadmap") : t("Create a plan")}
      </Link>
    </div>
  );
}
