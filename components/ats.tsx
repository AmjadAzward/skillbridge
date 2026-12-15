"use client";
import { evidence } from "@/lib/ats";
import { T, useLanguage } from "@/components/language";
import { useState } from "react";
import { detect } from "@/lib/career";
export function Ats({ text, posting }: { text: string; posting?: string }) {
  const { t } = useLanguage();
  const [job, set] = useState("");
  const skills = detect(text),
    required = detect(posting ?? job);
  const missing = required.filter((s) => !skills.includes(s));
  const results = evidence(text, required, detect);
  const checks: [boolean, string][] = [
    [/\S+@\S+\.\S+/.test(text), "Include a contact email"],
    [
      /^\s*(work experience|experience|projects|employment history)\s*:?\s*$/im.test(text),
      "Use an Experience or Projects heading",
    ],
    [/^\s*(skills|technical skills)\s*:?\s*$/im.test(text), "Label your skills section"],
    [/\b(19|20)\d\d\b/.test(text), "Add dates for education or work"],
    [
      /\d+\s*(%|users|clients|hours|customers|requests|projects|seconds|teams|days)/i.test(text),
      "Quantify an outcome where possible",
    ],
    [
      /\b(built|led|delivered|designed|created|implemented|improved|reduced|increased|developed|automated|managed|tested|analyzed|analysed)\b/i.test(
        text,
      ),
      "Use action verbs to describe your contribution",
    ],
    [!/(?:\[object Object\]|�|\(cid:\d+\))/.test(text), "Check for unreadable PDF characters"],
    [skills.length > 0, "Name relevant technical skills"],
  ];
  return (
    <section className="rounded-xl border p-4 space-y-3 text-sm">
      <h2 className="font-bold text-lg">{t("ATS readiness")}</h2>
      {posting === undefined && (
        <label className="block">
          <T v={"Job description"} />
          <textarea className="field" rows={3} value={job} onChange={(e) => set(e.target.value)} />
        </label>
      )}
      <p className="hint">{t("Text checks only. Hiring systems vary. This does not predict selection.")}</p>
      {text.trim() && (
        <>
          <strong>
            {checks.filter(([ok]) => ok).length} / {checks.length} {t("checks passed")}
          </strong>
          <ul>
            {checks.map(([ok, label]) => (
              <li key={label}>
                <b className={ok ? "text-primary" : ""}>{t(ok ? "Pass" : "Review")}</b> · {t(label)}
              </li>
            ))}
          </ul>
          {(posting ?? job).trim() &&
            (required.length ? (
              <div className="space-y-2">
                <strong>
                  {t("Job skills matched")} ·{" "}
                  {Math.round((100 * (required.length - missing.length)) / required.length)}%
                </strong>
                <p>
                  {" "}
                  {required.length - missing.length}/{required.length}
                  <br />
                  {t("Found")} ·{" "}
                  {required
                    .filter((s) => skills.includes(s))
                    .map(t)
                    .join(", ") || "—"}
                  <br />
                  {t("Missing")} · {missing.map(t).join(", ") || "—"}
                </p>
                <p className="hint">
                  {t(
                    "Only recognized skills count. Examples are lines with English action verbs. Check each match yourself.",
                  )}
                </p>
                {results.map(({ skill, found, example }) => (
                  <div key={skill} className="border-t pt-2">
                    <b>{t(skill)}</b>
                    <p className="break-words">
                      {example ||
                        t(
                          found
                            ? "Mentioned. Show what you did and what changed."
                            : "Missing. Add a real example only if you have this skill.",
                        )}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p>{t("No job skills recognized in our catalog.")}</p>
            ))}
        </>
      )}
    </section>
  );
}
