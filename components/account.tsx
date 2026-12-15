"use client";
import { useLanguage, T } from "./language";
import { createContext, useContext, useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { privateKeys } from "@/lib/tools";
import { planKey, profile, valid, type Workspace, type Account } from "@/lib/workspace";
import { useHasMounted } from "@/lib/hooks";

export async function request(body?: Record<string, unknown>) {
  const res = await fetch(
    "/api/account",
    body
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
          keepalive: JSON.stringify(body).length < 30000,
        }
      : { cache: "no-store" },
  );
  const data = await res.json();
  if (!res.ok) throw Error(data.error || "Could not contact account service.");
  return data;
}
type Store = {
  account: Account | null;
  mailReady: boolean;
  enabled: boolean;
  status: string;
  change: (key: string, value: unknown) => void;
  replace: (data: Workspace) => void;
  publish: (id: string | null) => void;
};
const Context = createContext<Store | null>(null);
export function useAccount() {
  const store = useContext(Context);
  if (!store) throw Error("Account provider required");
  return store;
}
export function guestData() {
  const data: Record<string, unknown> = {};
  for (const key of [planKey, ...privateKeys, ...Object.keys(profile)]) {
    const value = localStorage.getItem(key);
    if (value) data[key] = JSON.parse(value);
  }
  if (!valid(data)) throw Error("Invalid guest data");
  return data as Workspace;
}

export function AccountProvider({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage();

  const [account, setAccount] = useState<Account | null>(null);
  const [mailReady, setMailReady] = useState(false);
  const [phase, setPhase] = useState("loading");
  const [status, setStatus] = useState("");
  const pathname = usePathname();
  const latest = useRef<Account | null>(null);
  const saving = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => {
    let active = true;
    request()
      .then(({ account, enabled, mailReady }) => {
        if (active) {
          setMailReady(!!mailReady);
          latest.current = account;
          setAccount(account);
          setPhase(enabled ? "ready" : "offline");
        }
      })
      .catch(() => {
        if (active) setPhase("failed");
      });
    return () => {
      active = false;
    };
  }, []);
  const flush = useCallback(async function sync() {
    if (saving.current || !latest.current) return;
    saving.current = true;
    try {
      while (latest.current) {
        const snapshot: Account = latest.current;
        const { revision } = await request({
          action: "save",
          id: snapshot.id,
          revision: snapshot.revision,
          workspace: snapshot.workspace,
        });
        const current: Account = latest.current;
        latest.current = { ...current, revision };
        setAccount(latest.current);
        if (current.workspace === snapshot.workspace) {
          setStatus("");
          break;
        }
      }
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Failed to save");
    } finally {
      saving.current = false;
    }
  }, []);
  function replace(workspace: Workspace) {
    if (!latest.current) return;
    latest.current = { ...latest.current, workspace };
    setAccount(latest.current);
    setStatus("Saving…");
    clearTimeout(timer.current);
    timer.current = setTimeout(flush, 350);
  }
  useEffect(() => {
    if (!status) return;
    function warn(e: BeforeUnloadEvent) {
      e.preventDefault();
      e.returnValue = true;
    }
    function save() {
      if (document.hidden && status === "Saving…") void flush();
    }
    window.addEventListener("beforeunload", warn);
    document.addEventListener("visibilitychange", save);
    return () => {
      window.removeEventListener("beforeunload", warn);
      document.removeEventListener("visibilitychange", save);
    };
  }, [status, flush]);
  const skip =
    pathname === "/privacy" || pathname === "/feedback" || pathname === "/" || pathname.startsWith("/p/");
  const store = {
    account,
    status,
    mailReady,
    enabled: phase === "ready",
    replace,
    change: (key: string, value: unknown) => replace({ ...latest.current?.workspace, [key]: value }),
    publish: (id: string | null) => {
      if (latest.current) {
        latest.current = { ...latest.current, public_id: id };
        setAccount(latest.current);
      }
    },
  };
  return (
    <Context.Provider value={store}>
      {!skip && phase === "failed" ? (
        <p className="panel m-6">
          {t("Account check failed.")}{" "}
          <button className="secondary-action" onClick={() => location.reload()}>
            {t("Retry")}
          </button>
        </p>
      ) : !skip && phase === "loading" ? (
        <p className="mx-auto p-10 hint">{t("Loading workspace…")}</p>
      ) : (
        <>
          {!skip && pathname !== "/login" && (
            <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-4 pt-1 text-sm sm:justify-end sm:gap-3 sm:px-6 sm:pt-3 print:hidden">
              {account ? (
                <>
                  <span role="status" className="hint">
                    {t(status) || t("Saved to cloud")}
                  </span>
                  {status && status !== "Saving…" && <button onClick={flush}>{t("Retry save")}</button>}
                </>
              ) : (
                <span className="hint">
                  <span className="sm:hidden">{t("Guest · on device")}</span>
                  <span className="hidden sm:inline">{t("Guest · saved on this device")}</span>
                </span>
              )}
              <Link className="inline-flex items-center min-h-11 font-semibold text-primary" href="/login">
                <T v={account ? "My account" : "Sign in or register"} />
              </Link>
            </div>
          )}
          {children}
        </>
      )}
    </Context.Provider>
  );
}

export function useWorkspaceValue<T>(key: keyof Workspace, initial: T) {
  const { account, change } = useAccount();
  const mounted = useHasMounted();
  const [local, setLocal] = useState<T>(() => {
    if (account || typeof window === "undefined") return initial;
    try {
      return JSON.parse(localStorage.getItem(key) ?? "null") ?? initial;
    } catch {
      return initial;
    }
  });
  function save(value: T) {
    if (account) {
      change(key, value);
      return;
    }
    setLocal(value);
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      window.dispatchEvent(new Event("skillbridge-storage-error"));
    }
  }
  return [mounted ? (account ? ((account.workspace[key] ?? initial) as T) : local) : initial, save] as const;
}
