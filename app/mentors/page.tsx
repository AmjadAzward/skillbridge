"use client";
import { T, useLanguage } from "@/components/language";
import { Coach } from "@/components/coach";
import { useState } from "react";
import { usePlan } from "@/components/plan";
import { catalog } from "@/lib/career";
import Link from "next/link";
export default function Practice() {
  const { t } = useLanguage();
  const [plan] = usePlan();
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [followUp, setFollowUp] = useState("");
  const [review, setReview] = useState(false);
  const questions = (plan?.targets ?? []).map((skill) => [
    t(skill) + " · " + t("Explain a decision you made using this skill. What alternatives did you consider?"),
    catalog[skill][1],
  ]);
  questions.push(
    [
      "Describe a problem you solved when the first approach failed.",
      "Explain what failed, how you tested your assumptions and what changed.",
    ],
    [
      "How would you explain your latest project to a nontechnical teammate?",
      "Name the intended user, their problem and one observable improvement.",
    ],
    [
      "Tell me about a time you changed your mind after receiving feedback.",
      "Describe the feedback, the change you made and what you learned.",
    ],
  );
  const [baseQuestion, hint] = questions[index];
  const question = followUp || t(baseQuestion);
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="heading">
        <T v={"Interview practice"} />
      </h1>
      <p className="hint">
        {plan ? t(plan.role) : t("General practice")}{" "}
        {t("· Answer in your own words. Drafts are discarded when you change questions or leave this page.")}
      </p>
      <section className="panel space-y-5">
        <p className="eyebrow">
          {t("Question")} {index + 1} {t("of")} {questions.length}
        </p>
        <h2 className="text-2xl font-bold">{question}</h2>
        <textarea
          className="field"
          rows={6}
          aria-label={t("Your answer")}
          placeholder={t("What was the situation? What did you do? What changed?")}
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />
        <div className="grid gap-2 sm:flex sm:flex-wrap sm:gap-3">
          <button className="action" onClick={() => setReview(!review)}>
            {t(review ? "Hide checklist" : "Review my answer")}
          </button>
          <button
            className="secondary-action"
            onClick={() => {
              setAnswer("");
              setReview(false);
              setFollowUp("");
              setIndex((index + 1) % questions.length);
            }}
          >
            {t("Next question →")}
          </button>
        </div>
        <Coach
          followUp={(text) => {
            setFollowUp(text);
            setAnswer("");
            setReview(false);
            window.scrollTo(0, 0);
          }}
          key={question}
          role={plan?.role ?? "general"}
          question={question}
          answer={answer}
        />
        {review && (
          <div className="space-y-3 rounded-xl bg-secondary p-4">
            <h3 className="font-bold">
              {t("Self-review ·")} {answer.trim().split(/\s+/).filter(Boolean).length} {t("words")}
            </h3>
            {[
              "I described a specific situation.",
              "I explained my contribution and why I chose it.",
              "I gave evidence of the outcome or a lesson learned.",
            ].map((item) => (
              <label key={item} className="flex min-h-11 items-center gap-3">
                <input type="checkbox" />
                {t(item)}
              </label>
            ))}
            <p className="hint">
              {t("Practice idea —")} {t(hint)}
            </p>
          </div>
        )}
      </section>
      <Link className="secondary-action" href="/portfolio">
        {t("Review my portfolio")}
      </Link>
    </div>
  );
}
