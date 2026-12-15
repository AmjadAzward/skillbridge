"use client";
import { useLanguage, T } from "@/components/language";
import { useState } from "react";
import { Download, FileText } from "lucide-react";
import { useWorkspaceValue, guestData, useAccount } from "@/components/account";
import { usePlan } from "@/components/plan";
import { Ats } from "@/components/ats";
import { styles, type Resume, resumeLabels } from "@/lib/tools";
import Link from "next/link";
const keys = Object.keys(resumeLabels) as (keyof Resume)[];
const hints: Resume = {
  name: "Your name",
  title: "Role you are applying for",
  contact: "Email · phone · city · portfolio URL",
  summary: "In two sentences, describe your strengths and the work you want to do.",
  experience:
    "Job title · Company · Dates\n• What you did, how you did it and the result\n\nAdd another role after a blank line.",
  skills: "Tools and skills you can demonstrate",
  projects: "Project name · Link\n• Explain your contribution and its impact.",
  education: "Degree or course · Institution · Year",
  certificates: "Certificate · Issuer · Year",
};
export default function ResumeBuilder() {
  const { t } = useLanguage();

  const [style, choose] = useWorkspaceValue<(typeof styles)[number]>("resumeStyle", "Classic");
  const [resume, save] = useWorkspaceValue<Resume>("resume", {});
  const [plan] = usePlan();
  const { account } = useAccount();
  const [message, setMessage] = useState("");
  const filled = keys.some((k) => resume[k]?.trim());
  function importDetails() {
    const workspace = account?.workspace ?? guestData();
    const next = { ...resume };
    for (const key of keys) {
      const source = key === "certificates" ? "portfolio.certificates" : "portfolio." + key;
      const value = workspace[source as keyof typeof workspace];
      if (!next[key]?.trim() && typeof value === "string") next[key] = value.slice(0, 5000);
    }
    if (!next.title?.trim() && plan) next.title = plan.role;
    if (!next.skills?.trim() && plan) next.skills = [...new Set([...plan.known, ...plan.done])].join(", ");
    if (!next.projects?.trim() && plan)
      next.projects = plan.done
        .filter((s) => plan.notes[s])
        .map((s) => s + " — " + plan.notes[s])
        .join("\n\n")
        .slice(0, 5000);
    setMessage(
      JSON.stringify(next) === JSON.stringify(resume)
        ? "No new details to import. Add details to your plan or portfolio first."
        : "Imported into empty fields. Review the wording before exporting.",
    );
    save(next);
  }
  return (
    <div className="space-y-6 print:space-y-0">
      <div className="space-y-3 print:hidden">
        <p className="eyebrow">
          <T v={"Career tools"} />
        </p>
        <h1 className="heading">
          <T v={"Résumé builder"} />
        </h1>
        <p className="hint">
          {t(
            "Your draft is private. Use a single-column layout with standard headings and selectable text. Blank sections are omitted.",
          )}
        </p>
        <div className="flex flex-wrap gap-2">
          <button className="action" disabled={!filled} onClick={() => window.print()}>
            <Download size={18} />
            <T v="Print / Save PDF" />
          </button>
          <button className="secondary-action" onClick={importDetails}>
            {t("Import plan & portfolio")}
          </button>
          <a className="secondary-action lg:hidden" href="#resume-preview">
            {t("Preview ↓")}
          </a>
        </div>
        <p className="hint" role="status">
          {t(message) ||
            t("Choose Save as PDF in the print dialog and turn off browser headers and footers.")}
        </p>
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] print:block">
        <section className="panel min-w-0 space-y-4 print:hidden">
          <label>
            <T v={"Template"} />
            <select className="field" value={style} onChange={(e) => choose(e.target.value as typeof style)}>
              {styles.map((s) => (
                <option value={s} key={s}>
                  {t(s)}
                </option>
              ))}
            </select>
          </label>
          <Ats
            text={keys
              .map((k, i) => (resume[k]?.trim() ? (i >= 3 ? resumeLabels[k] + "\n" : "") + resume[k] : ""))
              .join("\n")}
          />
          {keys.map((key, i) => (
            <label key={key} className="block text-sm font-semibold">
              {t(resumeLabels[key])}
              <textarea
                className="field"
                rows={i < 2 ? 1 : key === "experience" ? 7 : key === "projects" ? 5 : 3}
                placeholder={t(hints[key] ?? "")}
                maxLength={5000}
                value={resume[key] ?? ""}
                onChange={(e) => {
                  save({ ...resume, [key]: e.target.value });
                  setMessage("");
                }}
              />
            </label>
          ))}
          <div className="flex flex-wrap gap-3">
            <a href="#resume-preview" className="action lg:hidden">
              {t("Preview résumé")}
            </a>
            <button
              className="secondary-action"
              disabled={!filled}
              onClick={() => {
                if (confirm(t("Clear the private résumé draft? Your portfolio stays unchanged."))) {
                  save({});
                  setMessage("");
                }
              }}
            >
              <T v={"Clear draft"} />
            </button>
          </div>
        </section>
        <article
          id="resume-preview"
          data-style={style}
          className="scroll-mt-20 min-w-0 whitespace-pre-wrap rounded-2xl border bg-white p-5 text-sm leading-relaxed text-slate-900 shadow-sm sm:p-10 lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto print:static print:max-h-none print:overflow-visible print:border-0 print:p-0 print:shadow-none"
        >
          {!filled && (
            <div className="py-12 text-center text-slate-500">
              <FileText className="mx-auto mb-4" size={36} />
              {t("Your résumé will appear here as you type.")}
            </div>
          )}
          <h2 className="text-3xl font-bold tracking-tight">{resume.name}</h2>
          <p className="mt-1 text-lg font-medium">{resume.title}</p>
          <p className="mt-1">{resume.contact}</p>
          {(style === "Technical"
            ? keys.slice(3).sort((a, b) => Number(b === "skills") - Number(a === "skills"))
            : keys.slice(3)
          ).map(
            (key) =>
              resume[key]?.trim() && (
                <section className="mt-5" key={key}>
                  <h3 className="mb-2 break-after-avoid border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider">
                    {t(resumeLabels[key])}
                  </h3>
                  {resume[key].split(/\n\s*\n/).map((para, i) => (
                    <p key={i} className="mb-2 break-inside-avoid">
                      {para}
                    </p>
                  ))}
                </section>
              ),
          )}
        </article>
      </div>
      <div className="flex flex-wrap gap-2 print:hidden">
        <button disabled={!filled} className="action" onClick={() => window.print()}>
          {t("Export résumé PDF")}
        </button>
        <Link href="/applications" className="secondary-action">
          {t("Track applications →")}
        </Link>
      </div>
    </div>
  );
}
