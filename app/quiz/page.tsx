"use client";
import { T, useLanguage } from "@/components/language";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useWorkspaceValue } from "@/components/account";
import { usePlan } from "@/components/plan";
import { roles, type Role } from "@/lib/career";
import { day, type Attempt } from "@/lib/tools";
import { questions } from "@/lib/questions";
import { guides } from "@/lib/resources";
export default function Quiz() {
  const { t } = useLanguage();
  const [plan] = usePlan();
  const query = useSearchParams();
  const [role, setRole] = useState<Role>(
    () => roles.find((r) => r === query.get("role")) ?? plan?.role ?? roles[0],
  );
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [history, save] = useWorkspaceValue<Attempt[]>("attempts", []);
  const quiz = questions[role],
    index = answers.length;
  function reset() {
    setAnswers([]);
    setSelected(null);
  }
  const missed = quiz.filter((q, i) => answers[i] !== q[3]);
  function advance() {
    if (selected === null) return;
    const next = [...answers, selected];
    if (next.length === quiz.length) {
      const errors = quiz.filter((q, i) => next[i] !== q[3]).map((q) => q[0]);
      save(
        [{ date: day(), role, score: quiz.length - errors.length, missed: errors }, ...history].slice(0, 100),
      );
    }
    setAnswers(next);
    setSelected(null);
    window.scrollTo(0, 0);
  }
  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <h1 className="heading">
        <T v={"Skill quizzes"} />
      </h1>
      <p className="hint">
        {t(
          "Five practice questions per role. Select an answer to see the explanation. Only finished attempts count toward your progress.",
        )}
      </p>
      <label className="block font-semibold">
        {t("Quiz role")}
        <select
          className="field"
          value={role}
          onChange={(e) => {
            setRole(e.target.value as Role);
            reset();
          }}
        >
          {roles.map((r) => (
            <option value={r} key={r}>
              {t(r)}
            </option>
          ))}
        </select>
      </label>
      {index < quiz.length ? (
        <section className="panel space-y-5" key={role + index}>
          <p className="eyebrow">
            {t("Question")} {index + 1} {t("of")} {quiz.length} · {t(quiz[index][0])}
          </p>
          <div className="flex gap-2">
            {quiz.map((q, i) => (
              <div
                key={i}
                className={
                  "h-2 flex-1 rounded-full " +
                  (i < index
                    ? answers[i] === q[3]
                      ? "bg-emerald-500"
                      : "bg-amber-500"
                    : i === index
                      ? "bg-primary"
                      : "bg-secondary")
                }
              />
            ))}
          </div>
          <h2 className="text-xl font-bold">{t(quiz[index][1])}</h2>
          <div className="grid gap-3">
            {quiz[index][2].map((option, i) => (
              <button
                key={option}
                disabled={selected !== null}
                onClick={() => setSelected(i)}
                className={
                  "rounded-xl border p-4 text-left enabled:hover:border-primary " +
                  (selected !== null && i === quiz[index][3]
                    ? "border-emerald-600 bg-emerald-500/10"
                    : selected === i
                      ? "border-amber-600 bg-amber-500/10"
                      : "")
                }
              >
                {t(option)}
              </button>
            ))}
          </div>
          {selected !== null && (
            <div role="status" className="space-y-3">
              <strong>
                {selected === quiz[index][3]
                  ? t("Correct")
                  : t("Correct answer") + " — " + t(quiz[index][2][quiz[index][3]])}
              </strong>
              <p>{t(quiz[index][4])}</p>
              <button className="action" onClick={advance}>
                {t(index === quiz.length - 1 ? "Finish quiz" : "Next question")}
              </button>
            </div>
          )}
        </section>
      ) : (
        <section className="panel space-y-4">
          <p className="eyebrow">{t("Quiz complete")}</p>
          <h2 className="text-3xl font-bold">
            {quiz.length - missed.length} / {quiz.length} {t("correct")}
          </h2>
          {missed.length ? (
            <>
              <p>{t("Review these topics before your next attempt.")}</p>
              {missed.map(([skill, q, options, right], i) => (
                <div key={i} className="border-t pt-4">
                  <p className="font-medium">{t(q)}</p>
                  <p className="my-2">{t(options[right])}</p>
                  <a
                    className="font-semibold text-primary"
                    href={guides[skill][1]}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t(guides[skill][0])} ↗
                  </a>
                </div>
              ))}
            </>
          ) : (
            <p>{t("Try a practice project to apply these skills.")}</p>
          )}
          <Link className="secondary-action" href="/certificates">
            {t("View certificates")}
          </Link>
          <div className="flex flex-wrap gap-3">
            <button className="secondary-action" onClick={reset}>
              {t("Retake quiz")}
            </button>
            <Link className="action" href="/projects">
              {t("Find projects")}
            </Link>
          </div>
        </section>
      )}
      <Link className="inline-block font-semibold text-primary" href="/progress">
        {t("View progress and quiz history →")}
      </Link>
    </div>
  );
}
