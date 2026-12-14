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
    </>
  );
}
