"use client";
import { T } from "@/components/language";
import { useState } from "react";
import { detect } from "@/lib/career";
export function Ats({ text, posting }: { text: string; posting?: string }) {
  const [job, set] = useState("");
  const skills = detect(text),
    required = detect(posting ?? job);
  const missing = required.filter((s) => !skills.includes(s));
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
    [skills.length > 0, "Name relevant technical skills"],
  ];
  return (
    <section className="rounded-xl border p-4 space-y-3 text-sm">
      <h2 className="font-bold text-lg">ATS readiness</h2>
      {posting === undefined && (
        <label className="block">
          <T v={"Job description"} />
          <textarea className="field" rows={3} value={job} onChange={(e) => set(e.target.value)} />
        </label>
      )}
      <p className="hint">Text checks only. Hiring systems vary. This does not predict selection.</p>
      {text.trim() && (
        <>
          <strong>
            {checks.filter(([ok]) => ok).length} / {checks.length} checks passed
          </strong>
          <ul>
            {checks.map(([ok, label]) => (
              <li key={label}>
                <b className={ok ? "text-primary" : ""}>{ok ? "Pass" : "Review"}</b> · {label}
              </li>
            ))}
          </ul>
          {(posting ?? job).trim() &&
            (required.length ? (
              <p>
                Job skills matched · {required.length - missing.length}/{required.length}
                <br />
                Found · {required.filter((s) => skills.includes(s)).join(", ") || "—"}
                <br />
                Missing · {missing.join(", ") || "—"}
              </p>
            ) : (
              <p>No job skills recognized in our catalog.</p>
            ))}
        </>
      )}
    </section>
  );
}
