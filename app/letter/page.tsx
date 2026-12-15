"use client";
import { useLanguage } from "@/components/language";
import { useState } from "react";
import { useWorkspaceValue } from "@/components/account";
import { usePlan } from "@/components/plan";
import { detect } from "@/lib/career";
import { type Application, type Resume } from "@/lib/tools";
export default function Letter() {
  const { t, lang } = useLanguage();

  const [resume] = useWorkspaceValue<Resume>("resume", {});
  const [jobs] = useWorkspaceValue<Application[]>("applications", []);
  const [plan] = usePlan();
  const [letter, save] = useWorkspaceValue<string>("letter", "");
  const [job, set] = useState({ company: "", title: "" });
  const [posting, change] = useState("");
  const [status, show] = useState("");
  const known = new Set([
    ...(plan?.known ?? []),
    ...(plan?.done ?? []),
    ...detect(Object.values(resume).join(" ")),
  ]);
  const matched = detect(posting).filter((s) => known.has(s));
  return (
    <div className="space-y-6">
      <h1 className="heading print:hidden">{t("Cover letter")}</h1>
      <div className="grid gap-5 lg:grid-cols-2 print:block">
        <form
          className="panel space-y-4 print:hidden"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            if (letter && !confirm(t("Replace your saved letter with a new draft?"))) return;
            const skills = matched.length ? matched.join(", ") : String(f.get("strength")).trim();
            const recipient = String(f.get("recipient")).trim();
            const company = job.company.trim(),
              title = job.title.trim(),
              why = String(f.get("why")).trim(),
              example = String(f.get("example")).trim(),
              name = String(f.get("name")).trim();
            const next = (
              lang === "si"
                ? [
                    "ගරු " + (recipient || "බඳවා ගැනීම් කණ්ඩායම") + " වෙත,",
                    company + " ආයතනයේ " + title + " තනතුර සඳහා මම අයදුම් කරමි. " + why,
                    (skills ? "මෙම තනතුරට අදාළ මගේ කුසලතා අතර " + skills + " ඇතුළත් වේ. " : "") + example,
                    "මගේ අත්දැකීම් ඔබේ කණ්ඩායමට දායක විය හැකි ආකාරය සාකච්ඡා කිරීමට කැමැත්තෙමි. මගේ අයදුම්පත සලකා බැලීම ගැන ස්තුතියි.",
                    "මෙයට විශ්වාසී,\n" + name,
                  ]
                : lang === "ta"
                  ? [
                      "அன்புள்ள " + (recipient || "ஆட்சேர்ப்புக் குழு") + " அவர்களுக்கு,",
                      company + " நிறுவனத்தின் " + title + " பதவிக்கு விண்ணப்பிக்கிறேன். " + why,
                      (skills ? "இந்தப் பணிக்குரிய எனது திறன்கள் " + skills + ". " : "") + example,
                      "எனது அனுபவம் உங்கள் குழுவுக்கு எவ்வாறு உதவும் என்பதைப் பற்றி கலந்துரையாட விரும்புகிறேன். விண்ணப்பத்தைப் பரிசீலித்ததற்கு நன்றி.",
                      "அன்புடன்,\n" + name,
                    ]
                  : [
                      "Dear " + (String(f.get("recipient")).trim() || "Hiring Team") + ",",
                      "I’m applying for the " +
                        job.title.trim() +
                        " position at " +
                        job.company.trim() +
                        ". " +
                        String(f.get("why")).trim(),
                      (skills ? "My relevant skills include " + skills + ". " : "") +
                        String(f.get("example")).trim(),
                      "I’d welcome the opportunity to discuss how this experience could support your team at " +
                        job.company.trim() +
                        ". Thank you for considering my application.",
                      "Sincerely,\n" + String(f.get("name")).trim(),
                    ]
            ).join("\n\n");
            save(next);
            show("Draft saved. Review the wording and every claim before sending.");
          }}
        >
          <p className="hint">
            {t(
              "Build a draft from your own examples. Only the edited letter is saved. Generating another replaces it.",
            )}
          </p>
          {jobs.length > 0 && (
            <label className="block">
              {t("Saved application")}
              <select
                className="field"
                onChange={(e) => {
                  const a = jobs.find((a) => a.id === e.target.value);
                  set({ company: a?.company ?? "", title: a?.title ?? "" });
                }}
              >
                <option value="">{t("Enter manually")}</option>
                {jobs.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.company} · {a.title}
                  </option>
                ))}
              </select>
            </label>
          )}
          {(["company", "title"] as const).map((k) => (
            <label key={k} className="block">
              {k === "company" ? t("Company") : t("Job title")}
              <input
                className="field"
                required
                maxLength={150}
                value={job[k]}
                onChange={(e) => set({ ...job, [k]: e.target.value })}
              />
            </label>
          ))}
          <label className="block">
            {t("Job description")}
            <textarea
              className="field"
              rows={3}
              value={posting}
              maxLength={20000}
              onChange={(e) => change(e.target.value)}
            />
          </label>
          {matched.length ? (
            <p>
              {t("Matching skills ·")} {matched.join(", ")}
            </p>
          ) : (
            <label className="block">
              {t("Relevant skills")}
              <input className="field" name="strength" maxLength={400} />
            </label>
          )}
          <label className="block">
            {t("Your name")}
            <input className="field" name="name" required maxLength={120} defaultValue={resume.name} />
          </label>
          <label className="block">
            {t("Recipient (optional)")}
            <input className="field" name="recipient" maxLength={100} />
          </label>
          <label className="block">
            {t("Why this company? Write a sentence.")}
            <textarea className="field" name="why" maxLength={800} required />
          </label>
          <label className="block">
            {t("Describe one contribution and its result")}
            <textarea
              className="field"
              name="example"
              required
              rows={4}
              maxLength={3000}
              defaultValue={(resume.experience || resume.projects || "").slice(0, 3000)}
            />
          </label>
          <button className="action">{t("Generate letter")}</button>
        </form>
        <section className="space-y-3">
          <div className="panel space-y-3 print:hidden">
            <label>
              {t("Editable draft")}
              <textarea
                className="field leading-relaxed"
                rows={19}
                maxLength={12000}
                value={letter}
                onChange={(e) => {
                  save(e.target.value);
                  show("");
                }}
              />
            </label>
            <div className="flex flex-wrap gap-2">
              <button className="action" disabled={!letter.trim()} onClick={() => window.print()}>
                {t("Print / Save PDF")}
              </button>
              <button
                className="secondary-action"
                disabled={!letter}
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(letter);
                    show("Copied");
                  } catch {
                    show("Select the draft and copy it manually.");
                  }
                }}
              >
                {t("Copy")}
              </button>
            </div>
            <p role="status">{t(status)}</p>
          </div>
          <p className="hidden print:block whitespace-pre-wrap">{letter}</p>
        </section>
      </div>
    </div>
  );
}
