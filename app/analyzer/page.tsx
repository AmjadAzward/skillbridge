"use client";
import { T } from "@/components/language";
import { Ats } from "@/components/ats";
import { Coach } from "@/components/coach";
import { PdfReader } from "@/components/pdf";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { usePlan } from "@/components/plan";
import { useHasMounted } from "@/lib/hooks";
import { catalog, detect, paths, roles, skills, toggle, type Role, type Skill } from "@/lib/career";

export default function Analyzer() {
  const [plan] = usePlan();
  const mounted = useHasMounted();
  return mounted ? <Editor key={plan?.role} /> : null;
}

function Editor() {
  const [plan, save] = usePlan();
  const router = useRouter();
  const [role, setRole] = useState<Role>(plan?.role ?? roles[0]);
  const [hours, setHours] = useState(String(plan?.hours ?? 5));
  const [known, setKnown] = useState<Skill[]>(plan?.known ?? []);
  const [targets, setTargets] = useState<Skill[]>(plan?.targets ?? paths[role]);
  const [resume, setResume] = useState("");
  const [posting, setPosting] = useState("");
  const [message, setMessage] = useState("");
  const missing = targets.filter((s) => !known.includes(s));
  const total = missing.reduce((n, s) => n + catalog[s][0], 0);
  function scan() {
    const found = detect(resume);
    const requested = detect(posting);
    setKnown([...new Set([...known, ...found])]);
    setTargets([...new Set([...targets, ...requested])]);
    setMessage(
      "Added matches to your selections. Résumé: " +
        (found.join(", ") || "no matches") +
        ". Job: " +
        (requested.join(", ") || "no matches") +
        ". Review each selection below.",
    );
  }
  return (
    <form
      className="space-y-6"
      onSubmit={(event) => {
        event.preventDefault();
        if (!targets.length) return;
        save({
          role,
          hours: Number(hours),
          known,
          targets,
          done: plan?.done ?? [],
          notes: plan?.notes ?? {},
        });
        router.push("/dashboard");
      }}
    >
      <div>
        <p className="eyebrow mb-3">Skill analyzer</p>
        <h1 className="heading">
          <T v="Build your learning plan" />
        </h1>
        <p className="mt-3 text-muted-foreground">
          Start with a role, then adjust the suggested skills to match your goal.
        </p>
      </div>
      <nav
        aria-label="Plan sections"
        className="grid grid-cols-3 gap-1 rounded-2xl bg-secondary p-1 text-center text-sm font-medium lg:hidden"
      >
        <a className="flex min-h-11 items-center justify-center rounded-xl hover:bg-background" href="#known">
          My skills
        </a>
        <a
          className="flex min-h-11 items-center justify-center rounded-xl hover:bg-background"
          href="#targets"
        >
          Targets
        </a>
        <a
          className="flex min-h-11 items-center justify-center rounded-xl bg-background text-primary shadow-sm"
          href="#preview"
        >
          Preview ↓
        </a>
      </nav>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-5">
          <section className="panel grid gap-4 sm:grid-cols-[2fr_1fr]">
            <label className="font-semibold">
              <T v={"Target role"} />
              <select
                className="field"
                value={role}
                onChange={(e) => {
                  const next = e.target.value as Role;
                  setRole(next);
                  setTargets(paths[next]);
                  setMessage("");
                }}
              >
                {roles.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </label>
            <label className="font-semibold">
              <T v={"Hours per week"} />
              <input
                className="field"
                type="number"
                required
                min={1}
                max={60}
                value={hours}
                onChange={(e) => setHours(e.target.value)}
              />
            </label>
            <p className="hint sm:col-span-2">
              Changing roles resets the target list. Your checked skills and completed exercises carry over.
            </p>
          </section>
          <section className="panel space-y-4">
            <h2 className="text-xl font-bold">
              Find skills in text <span className="hint font-normal">(optional)</span>
            </h2>
            <p className="hint">
              Paste relevant excerpts without personal details. Only selections and progress are saved. Pasted
              text stays on this page.
            </p>
            <PdfReader apply={setResume} />
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="font-semibold">
                Résumé or skills
                <textarea
                  autoComplete="off"
                  spellCheck={false}
                  maxLength={50000}
                  className="field"
                  rows={4}
                  placeholder="I built a React app with JavaScript…"
                  value={resume}
                  onChange={(e) => setResume(e.target.value)}
                />
              </label>
              <label className="font-semibold">
                <T v={"Job description"} />
                <textarea
                  autoComplete="off"
                  spellCheck={false}
                  maxLength={50000}
                  className="field"
                  rows={4}
                  placeholder="Experience with SQL and Python…"
                  value={posting}
                  onChange={(e) => setPosting(e.target.value)}
                />
              </label>
            </div>
            <button
              type="button"
              disabled={!resume.trim() && !posting.trim()}
              className="secondary-action disabled:opacity-50"
              onClick={scan}
            >
              <T v={"Add detected skills"} />
            </button>
            <p className="hint" role="status">
              {message ||
                "Keyword matching can miss skills or pick up mentions you haven’t practiced. Review the results before saving."}
            </p>
            <Ats text={resume} posting={posting} />
            <Coach role={role} resume={resume} posting={posting} />
          </section>
          {(
            [
              [
                "Skills I know",
                known,
                setKnown,
                "Select skills you can demonstrate. Leave blank if you’re starting out.",
              ],
              [
                "Target skills",
                targets,
                setTargets,
                "Add or remove skills to match your job description. Exercises follow the order you select.",
              ],
            ] as const
          ).map(([title, items, set, help]) => (
            <fieldset
              key={title}
              id={title === "Skills I know" ? "known" : "targets"}
              className="panel min-w-0 scroll-mt-20"
            >
              <legend className="sr-only">{title}</legend>
              <h2 className="text-xl font-bold">{title}</h2>
              <p className="hint mt-1 mb-4">{help}</p>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <button
                    type="button"
                    className="chip"
                    key={skill}
                    aria-pressed={items.includes(skill)}
                    onClick={() => set(toggle(items, skill))}
                  >
                    <Check size={14} className={items.includes(skill) ? "" : "invisible"} />
                    {skill}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="mt-3 min-h-11 text-sm font-semibold text-primary"
                onClick={() => set(title === "Target skills" ? paths[role] : [])}
              >
                {title === "Target skills" ? "Restore role suggestions" : "Clear known skills"}
              </button>
            </fieldset>
          ))}
        </div>
        <aside id="preview" className="panel scroll-mt-20 h-fit space-y-5 lg:sticky lg:top-24">
          <p className="eyebrow">Plan preview</p>
          <h2 className="text-2xl font-bold">{role}</h2>
          <p>
            {targets.length - missing.length} of {targets.length} target skills marked known
          </p>
          <div className="h-2 overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full bg-primary"
              style={{ width: targets.length ? 100 * (1 - missing.length / targets.length) + "%" : "0%" }}
            />
          </div>
          <p className="hint">
            {!targets.length
              ? "Select at least one target skill."
              : !missing.length
                ? "All targets covered. Try a project to show what you know."
                : missing.join(" · ")}
          </p>
          <p className="font-semibold">
            {total} practice hours{" "}
            {Number(hours) > 0 && total > 0 ? "· about " + Math.ceil(total / Number(hours)) + " weeks" : ""}
          </p>
          <p className="hint">Estimates cover the full exercise list. You can change your pace anytime.</p>
          <button className="action w-full" disabled={!targets.length}>
            <T v={plan ? "Update my plan" : "Create my plan"} /> →
          </button>
        </aside>
      </div>
    </form>
  );
}
