"use client";
import { useLanguage, T } from "@/components/language";
import { useState } from "react";
import { usePlan } from "@/components/plan";
import { useWorkspaceValue } from "@/components/account";
import { Publish } from "@/components/publish";
import Link from "next/link";

export default function Portfolio() {
  const { t } = useLanguage();

  const [plan] = usePlan();
  const [name, setName] = useWorkspaceValue("portfolio.name", "");
  const [contact, setContact] = useWorkspaceValue("portfolio.contact", "");
  const [title, setTitle] = useWorkspaceValue("portfolio.title", "");
  const [skills, setSkills] = useWorkspaceValue("portfolio.skills", "");
  const [education, setEducation] = useWorkspaceValue("portfolio.education", "");
  const [projects, setProjects] = useWorkspaceValue("portfolio.projects", "");
  const [certs, setCerts] = useWorkspaceValue("portfolio.certificates", "");
  const [edit, setEdit] = useState(false);
  const fields = [
    ["Name", name, setName],
    ["Role or headline", title, setTitle],
    ["Contact or website", contact, setContact],
    ["Skills", skills, setSkills],
    ["Projects and links", projects, setProjects],
    ["Education", education, setEducation],
    ["Certificates", certs, setCerts],
  ] as const;
  const empty = !fields.some(([, value]) => value.trim());
  const evidence =
    plan?.done.filter((s) => plan.notes[s]?.trim()).map((s) => s + " — " + plan.notes[s]) ?? [];
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-4 print:hidden">
        <h1 className="heading">
          <T v={"My portfolio"} />
        </h1>
        <p className="hint">
          {t(
            "Only include information you want to share. Publishing is optional. Review the preview before using Print → Save as PDF.",
          )}
        </p>
        <div className="grid gap-2 min-[370px]:grid-cols-2 sm:flex sm:flex-wrap sm:gap-3">
          <button className="action" onClick={() => setEdit(!edit)}>
            {edit ? t("Done") : t("Edit portfolio")}
          </button>
          <button className="secondary-action" disabled={empty} onClick={() => window.print()}>
            <T v={"Print / Save PDF"} />
          </button>
        </div>
      </div>
      <div className="print:hidden">
        <Publish name={name} />
      </div>
      {edit && (
        <section className="panel space-y-4 print:hidden">
          {plan && (
            <div className="space-y-3">
              <p className="hint">
                {t(
                  "Import selected skills and completed exercise notes. Check that each claim reflects your work.",
                )}
              </p>
              <button
                className="secondary-action"
                onClick={() => {
                  if (!title) setTitle(plan.role);
                  setSkills(
                    [
                      ...new Set([
                        ...skills
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                        ...plan.known,
                        ...plan.done,
                      ]),
                    ].join(", "),
                  );
                  setProjects(
                    [projects, ...evidence.filter((note) => !projects.includes(note))]
                      .filter(Boolean)
                      .join("\n\n"),
                  );
                }}
              >
                {t("Import from my plan")}
              </button>
            </div>
          )}
          {fields.map(([label, value, save], i) => (
            <label key={label} className="block font-semibold">
              {t(label)}
              <textarea
                rows={i === 4 ? 6 : i < 3 ? 1 : 2}
                className="field"
                value={value}
                maxLength={20000}
                onChange={(e) => save(e.target.value)}
              />
            </label>
          ))}
        </section>
      )}
      {empty ? (
        <section className="panel print:hidden">
          <h2 className="mb-3 text-xl font-bold">{t("Build a portfolio from your work")}</h2>
          <p className="hint">
            {t(
              "Start with your name, role and one project. Describe the problem, what you built and how you checked the result.",
            )}
          </p>
          <Link className="mt-4 inline-block font-semibold text-primary" href="/projects">
            {t("Find a project →")}
          </Link>
        </section>
      ) : (
        <article className="panel space-y-6 whitespace-pre-wrap print:border-none print:text-black">
          <div>
            <h2 className="text-3xl font-bold">{name}</h2>
            <p className="mt-1 text-xl font-semibold text-primary">{title}</p>
            <p className="mt-2">{contact}</p>
          </div>
          {fields.slice(3).map(
            ([label, value]) =>
              value.trim() && (
                <section className="border-t pt-4" key={label}>
                  <h3 className="mb-2 text-lg font-bold">{t(label)}</h3>
                  <p className="leading-relaxed">{value}</p>
                </section>
              ),
          )}
        </article>
      )}
    </div>
  );
}
