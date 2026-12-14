"use client";
import { jobMatch } from "@/lib/study";
import { Jobs } from "@/components/jobs";
import { useState } from "react";
import { detect, skills } from "@/lib/career";
import { usePlan } from "@/components/plan";
import Link from "next/link";

export default function Compare() {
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
        Job comparison
      </p>
      <h2 className="heading">What do these jobs have in common?</h2>
      <p className="hint">
        Paste job descriptions separated by a line with three dashes (---). Each skill counts once per
        posting. Results reflect only your sample. Text is discarded when you leave.
      </p>
      <textarea
        className="field"
        aria-label="Job descriptions"
        rows={7}
        maxLength={100000}
        spellCheck={false}
        autoComplete="off"
        placeholder={"React, JavaScript and Git\n---\nReact and TypeScript"}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <section className="panel space-y-5">
        <h2 className="text-xl font-bold">
          {posts.length} postings · {counts.length} recognized skills
        </h2>
        {plan &&
          posts.map((skills, i) => {
            const score = jobMatch(skills, [...plan.known, ...plan.done]);
            return (
              <p key={i}>
                Job {i + 1} ·{" "}
                {score.percent === null ? "No recognized skills" : score.percent + "% skill match"}
                {score.missing.length > 0 && " · Gaps: " + score.missing.join(", ")}
              </p>
            );
          })}
        {!counts.length && (
          <p className="hint">Try including specific tools or skills such as SQL, Figma or React.</p>
        )}
        {counts.map(({ skill, count }) => (
          <div key={skill}>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <strong>
                {skill} · {count}/{posts.length}
              </strong>
              {plan && (
                <button
                  className="text-sm font-semibold text-primary"
                  disabled={plan.targets.includes(skill)}
                  onClick={() => save({ ...plan, targets: [...plan.targets, skill] })}
                >
                  {plan.targets.includes(skill) ? "In your plan" : "+ Add to plan"}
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
        {plan ? "See updated roadmap" : "Create a plan"}
      </Link>
    </div>
  );
}
