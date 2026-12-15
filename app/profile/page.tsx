"use client";
import { useLanguage, T } from "@/components/language";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useWorkspaceValue } from "@/components/account";
import { usePlan } from "@/components/plan";
import { useHasMounted } from "@/lib/hooks";
import { paths, roles, toggle, type Role, type Skill } from "@/lib/career";
import { accents, type Learner } from "@/lib/tools";
export default function Profile() {
  return useHasMounted() ? <Setup /> : null;
}
function Setup() {
  const { t } = useLanguage();

  const [plan, save] = usePlan();
  const [profile, update] = useWorkspaceValue<Learner>("learner", { name: "", goal: "", color: accents[0] });
  const [draft, set] = useState(profile);
  const [role, choose] = useState<Role>(plan?.role ?? roles[0]);
  const [known, select] = useState<Skill[]>(plan?.known ?? []);
  const router = useRouter();
  const targets = role === plan?.role ? plan.targets : paths[role];
  return (
    <form
      className="panel mx-auto max-w-2xl space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        update(draft);
        save({
          role,
          hours: Number(new FormData(e.currentTarget).get("hours")),
          known,
          targets,
          done: plan?.done ?? [],
          notes: plan?.notes ?? {},
        });
        router.push("/dashboard");
      }}
    >
      <p className="eyebrow">
        <T v={"Private profile"} />
      </p>
      <h1 className="heading">
        <T v={"Personalize your plan"} />
      </h1>
      <div className="flex items-center gap-4">
        <span
          style={{ background: draft.color }}
          className="grid size-14 shrink-0 place-items-center rounded-full font-bold text-white"
        >
          {draft.name.trim().slice(0, 2).toUpperCase() || "SB"}
        </span>
        <label className="flex-1">
          <T v={"Display name"} />
          <input
            className="field"
            maxLength={60}
            value={draft.name}
            onChange={(e) => set({ ...draft, name: e.target.value })}
          />
        </label>
      </div>
      <div className="flex gap-3">
        {accents.map((color, i) => (
          <button
            key={color}
            type="button"
            aria-label={t(["Indigo", "Green", "Pink", "Blue"][i])}
            aria-pressed={draft.color === color}
            style={{ background: color }}
            className="size-9 rounded-full aria-pressed:ring-2 ring-offset-2"
            onClick={() => set({ ...draft, color })}
          />
        ))}
      </div>
      <label className="block">
        <T v={"My goal"} />
        <input
          className="field"
          placeholder={t("Land my first internship")}
          maxLength={200}
          value={draft.goal}
          onChange={(e) => set({ ...draft, goal: e.target.value })}
        />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <T v={"Target role"} />
          <select className="field" value={role} onChange={(e) => choose(e.target.value as Role)}>
            {roles.map((r) => (
              <option value={r} key={r}>
                {t(r)}
              </option>
            ))}
          </select>
        </label>
        <label>
          <T v={"Hours per week"} />
          <input
            className="field"
            type="number"
            name="hours"
            required
            min={1}
            max={60}
            defaultValue={plan?.hours ?? 5}
          />
        </label>
      </div>
      <fieldset>
        <legend>
          <T v={"Skills I already have"} />
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {targets.map((s) => (
            <button
              key={s}
              type="button"
              className={known.includes(s) ? "action" : "secondary-action"}
              aria-pressed={known.includes(s)}
              onClick={() => select(toggle(known, s))}
            >
              {t(s)}
            </button>
          ))}
        </div>
      </fieldset>
      {plan && role !== plan.role && (
        <p className="hint">
          {t("Changing roles replaces your target list. Completed skills and notes are kept.")}
        </p>
      )}
      <button className="action">
        <T v={"Save and open dashboard"} />
      </button>
    </form>
  );
}
