"use client";

import { useTheme } from "next-themes";
import { useHasMounted } from "@/lib/hooks";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const mounted = useHasMounted();
  return (
    <>
      <h1 className="text-3xl font-bold">Settings</h1>
      <fieldset className="mt-8 max-w-xl rounded-3xl border p-6">
        <legend className="px-2 text-lg font-bold">Appearance</legend>
        <p className="mb-5 text-sm text-muted-foreground">Your theme is saved in this browser.</p>
        <div className="flex flex-wrap gap-2">
          {["system", "light", "dark"].map((mode) => (
            <button
              key={mode}
              aria-pressed={mounted && theme === mode}
              onClick={() => setTheme(mode)}
              className="rounded-xl border px-4 py-3 font-medium capitalize aria-pressed:bg-primary aria-pressed:text-white"
            >
              {mode}
            </button>
          ))}
        </div>
      </fieldset>
      <section className="panel mt-8 max-w-xl space-y-4">
        <h2 className="text-lg font-bold">Saved data</h2>
        <p className="hint">
          Plans, notes and portfolio details are stored in this browser. Anyone using this browser profile can
          see them. Clearing browser data removes them. Save a PDF before resetting.
        </p>
        <button
          className="secondary-action text-red-600"
          onClick={() => {
            if (
              !window.confirm(
                "Delete your SkillBridge plan, notes and portfolio from this browser? This cannot be undone.",
              )
            )
              return;
            for (const key of [
              "skillbridge.plan.v1",
              "skillbridge.steps",
              "portfolio.name",
              "portfolio.title",
              "portfolio.contact",
              "portfolio.education",
              "portfolio.skills",
              "portfolio.certificates",
              "portfolio.projects",
            ])
              localStorage.removeItem(key);
            window.location.reload();
          }}
        >
          Delete my plan and portfolio
        </button>
      </section>
    </>
  );
}
