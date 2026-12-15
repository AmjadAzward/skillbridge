"use client";
import { useLanguage, T } from "@/components/language";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Script from "next/script";
import { request, useAccount, guestData } from "@/components/account";

const client = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
type Gsi = {
  initialize: (options: { client_id: string; callback: (data: { credential: string }) => void }) => void;
  renderButton: (element: HTMLElement, options: object) => void;
};
export default function Login() {
  const { t, lang } = useLanguage();

  const { account, status, enabled, replace } = useAccount();
  const [register, setRegister] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const target = useRef<HTMLDivElement>(null);
  async function run(body: Record<string, unknown>, to: string) {
    setBusy(true);
    setMessage("");
    try {
      await request(body);
      location.assign(to);
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Please retry.");
      setBusy(false);
    }
  }
  useEffect(() => {
    if (!client || !loaded || !target.current) return;
    const g = (window as unknown as { google: { accounts: { id: Gsi } } }).google.accounts.id;
    g.initialize({
      client_id: client,
      callback: ({ credential }) => run({ action: "google", credential }, "/login"),
    });
    target.current.replaceChildren();
    g.renderButton(target.current, { locale: lang, theme: "outline", size: "large" });
  }, [lang, loaded]);
  return (
    <div className="panel mx-auto max-w-lg space-y-5">
      <h1 className="heading">
        <T v={account ? "My account" : register ? "Create account" : "Sign in"} />
      </h1>
      {!enabled ? (
        <p>
          {t("Cloud accounts are unavailable here.")}{" "}
          <Link href="/dashboard" className="text-primary">
            <T v={"Continue as guest"} />
          </Link>
        </p>
      ) : account ? (
        <>
          <p>{account.email}</p>
          <p>{account.verified ? t("Verified email") : t("Email not yet verified")}</p>
          {account.provider === "email" && !account.verified && (
            <a className="secondary-action" href="/recover#verify">
              {t("Verify email")}
            </a>
          )}
          {account.admin && (
            <Link className="action" href="/admin">
              {t("Admin dashboard")}
            </Link>
          )}
          <p className="hint">
            {t(
              "Your plan, résumé, portfolio, applications and quiz results sync automatically. Reload on another device to see saved changes. Guest data stays separate.",
            )}
          </p>
          <p role="status">{t(status) || t("Saved to cloud")}</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/dashboard" className="action">
              <T v={"Dashboard"} />
            </Link>
            <button
              className="secondary-action"
              disabled={busy || !!status}
              onClick={() => run({ action: "logout" }, "/")}
            >
              <T v={"Sign out"} />
            </button>
          </div>
          <button
            className="secondary-action"
            disabled={!!status}
            onClick={() => {
              try {
                const data = guestData();
                if (!Object.keys(data).length) {
                  setMessage("No guest data on this browser.");
                  return;
                }
                if (
                  confirm(
                    t(
                      "Replace all private cloud content with this device’s guest workspace, including résumé, job tracker and quizzes? The guest copy will remain here.",
                    ),
                  )
                ) {
                  setMessage("");
                  replace(data);
                }
              } catch {
                setMessage("Could not import guest data.");
              }
            }}
          >
            {t("Import guest workspace")}
          </button>
          <details className="border-t pt-4">
            <summary className="cursor-pointer">{t("Delete account")}</summary>
            <button
              className="mt-4 text-red-600"
              disabled={busy || !!status}
              onClick={() => {
                if (confirm(t("Permanently delete your account, entire cloud workspace and public link?")))
                  run({ action: "delete", id: account.id, revision: account.revision }, "/");
              }}
            >
              {t("Delete account and cloud data")}
            </button>
          </details>
        </>
      ) : (
        <>
          <p className="hint">
            {t(
              "Sync your plan across devices. Guest work stays separate until you choose to import it. Password and Google sign-ins keep separate workspaces.",
            )}
          </p>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const fields = new FormData(e.currentTarget);
              run(
                {
                  action: register ? "signup" : "signin",
                  email: fields.get("email"),
                  password: fields.get("password"),
                },
                "/login",
              );
            }}
          >
            <label className="block font-semibold">
              <T v={"Email"} />
              <input
                required
                className="field"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
              />
            </label>
            <label className="block font-semibold">
              <T v={"Password"} />
              <input
                className="field"
                required
                type="password"
                name="password"
                minLength={12}
                maxLength={128}
                placeholder={t("12–128 characters")}
                autoComplete={register ? "new-password" : "current-password"}
              />
            </label>
            <button className="action w-full" disabled={busy}>
              <T v={busy ? "Please wait…" : register ? "Create account" : "Sign in"} />
            </button>
          </form>
          <button
            className="text-sm font-semibold text-primary"
            onClick={() => {
              setMessage("");
              setRegister(!register);
            }}
          >
            <T v={register ? "Already registered? Sign in" : "New here? Create account"} />
          </button>
          {!register && (
            <Link className="block font-semibold text-primary" href="/recover">
              {t("Forgot password?")}
            </Link>
          )}
          {client && (
            <>
              <Script src="https://accounts.google.com/gsi/client" onReady={() => setLoaded(true)} />
              <div ref={target} />
            </>
          )}
          <Link href="/dashboard" className="block hint">
            {t("Continue as guest →")}
          </Link>
        </>
      )}
      {message && <p role="alert">{t(message)}</p>}
    </div>
  );
}
