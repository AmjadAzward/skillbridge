"use client";
import { useLanguage, T, Language } from "@/components/language";

import Link from "next/link";
import { useAccount } from "@/components/account";
import { privateKeys } from "@/lib/tools";
import { useTheme } from "next-themes";
import { useHasMounted } from "@/lib/hooks";

export default function SettingsPage() {
  const { t } = useLanguage();

  const { theme, setTheme } = useTheme();
  const { account } = useAccount();
  const mounted = useHasMounted();
  return (
    <>
      <h1 className="text-3xl font-bold">
        <T v={"Settings"} />
      </h1>
      <Language />
      <fieldset className="mt-8 max-w-xl rounded-3xl border p-6">
        <legend className="px-2 text-lg font-bold">{t("Appearance")}</legend>
        <p className="mb-5 text-sm text-muted-foreground">{t("Your theme is saved in this browser.")}</p>
        <div className="flex flex-wrap gap-2">
          {["system", "light", "dark"].map((mode) => (
            <button
              key={mode}
              aria-pressed={mounted && theme === mode}
              onClick={() => setTheme(mode)}
              className="rounded-xl border px-4 py-3 font-medium capitalize aria-pressed:bg-primary aria-pressed:text-white"
            >
              {t(mode)}
            </button>
          ))}
        </div>
      </fieldset>
      <section className="panel mt-8 max-w-xl space-y-4">
        <h2 className="text-lg font-bold">{t("Account and storage")}</h2>
        <Link className="action" href="/login">
          {account ? t("Manage account or sign out") : t("Sign in or register")}
        </Link>
        <p className="hint">
          {t(
            "Account data is stored in the cloud. Delete an account in My account, or revoke a public link in My portfolio.",
          )}
        </p>
        <p className="hint">
          {t(
            "Guest plans, notes, résumés, applications, quiz results and portfolio details are stored in this browser. Anyone using this browser profile can see them. Clearing browser data removes them. Save a PDF before resetting.",
          )}
        </p>
        <button
          className="secondary-action text-red-600"
          onClick={() => {
            if (
              !window.confirm(
                "Delete this browser’s guest workspace including résumé and applications? Cloud accounts are unaffected. This cannot be undone.",
              )
            )
              return;
            for (const key of [
              "lessonBookmarks",
              ...privateKeys,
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
          <T v={"Delete guest data"} />
        </button>
      </section>
    </>
  );
}
