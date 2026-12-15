"use client";
import { useLanguage } from "@/components/language";
import { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { useWorkspaceValue } from "./account";
import type { Plan } from "@/lib/career";

const Context = createContext<[Plan | null, (plan: Plan | null) => void] | null>(null);
export function PlanProvider({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage();

  const [plan, save] = useWorkspaceValue<Plan | null>("skillbridge.plan.v1", null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const warn = () => setFailed(true);
    window.addEventListener("skillbridge-storage-error", warn);
    return () => window.removeEventListener("skillbridge-storage-error", warn);
  }, []);
  return (
    <Context.Provider value={[plan, save]}>
      {failed && (
        <p role="alert" className="bg-amber-100 p-3 text-center text-sm text-amber-950">
          {t("Browser storage is unavailable. Save a PDF before leaving this page or changes may be lost.")}
        </p>
      )}
      {children}
    </Context.Provider>
  );
}
export function usePlan() {
  const value = useContext(Context);
  if (!value) throw Error("Missing plan provider");
  return value;
}
export function Start() {
  const { t } = useLanguage();

  return (
    <section className="rounded-3xl border bg-primary/5 px-6 py-16 text-center">
      <h1 className="text-3xl font-bold">{t("What do you want to learn next?")}</h1>
      <p className="mx-auto my-6 max-w-lg text-muted-foreground">
        {t("Choose a role and mark what you know. Get a weekly plan with exercises that fit your schedule.")}
      </p>
      <Link className="action" href="/analyzer">
        {t("Create my plan →")}
      </Link>
    </section>
  );
}
