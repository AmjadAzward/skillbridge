"use client";
import { useState } from "react";
import { request, useAccount } from "@/components/account";
import Link from "next/link";
type Report = {
  members: number;
  published: number;
  active: number;
  inbox: number;
  feedback: { id: string; category: string; message: string; created_at: string; resolved: boolean }[];
  people: { id: string; email: string; provider: string; active: boolean; created_at: string }[];
};
export default function Admin() {
  const { account } = useAccount();
  const [data, set] = useState<Report>();
  const [search, filter] = useState("");
  const [error, show] = useState("");
  const [busy, wait] = useState(false);
  if (!account?.admin)
    return (
      <div className="panel space-y-4">
        <h1 className="heading">Administrator access required</h1>
        <Link href="/login" className="action">
          Account
        </Link>
      </div>
    );
  async function load(extra: Record<string, unknown> = {}) {
    wait(true);
    show("");
    try {
      set(await request({ action: "admin", id: account?.id, search, ...extra }));
    } catch (e) {
      set(undefined);
      show(e instanceof Error ? e.message : "Could not load report.");
    } finally {
      wait(false);
    }
  }
  return (
    <div className="space-y-5">
      <h1 className="heading">Admin dashboard</h1>
      <form
        className="panel space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          load();
        }}
      >
        <label>
          Find members by email
          <input type="search" className="field" value={search} onChange={(e) => filter(e.target.value)} />
        </label>
        <button disabled={busy} className="action">
          {busy ? "Loading…" : "Load report"}
        </button>
      </form>
      <p role="alert">{error}</p>
      {data && (
        <>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {(["members", "active", "published", "inbox"] as const).map((k) => (
              <div className="panel capitalize" key={k}>
                {k}
                <strong className="block text-2xl">{data[k]}</strong>
              </div>
            ))}
          </div>
          <h2 className="text-xl font-bold">Members · latest 50 matches</h2>
          {data.people.map((p) => (
            <article key={p.id} className="panel flex flex-wrap justify-between gap-3">
              <div>
                {p.email}
                <p className="hint">
                  {p.provider} · {p.created_at.slice(0, 10)} · {p.active ? "Signed in" : "Signed out"}
                </p>
              </div>
              {p.active && p.id !== account.id && (
                <button
                  className="secondary-action"
                  disabled={busy}
                  onClick={() => {
                    if (confirm("End all sessions for " + p.email + "?"))
                      load({ operation: "revoke", memberId: p.id });
                  }}
                >
                  Sign out member
                </button>
              )}
            </article>
          ))}
          <h2 className="text-xl font-bold">Feedback · up to 100, open first</h2>
          {data.feedback.map((f) => (
            <article key={f.id} className="panel space-y-3">
              <p className="eyebrow">
                {f.category} · {f.created_at.slice(0, 10)}
              </p>
              <p className="hint">{f.id}</p>
              <p className="whitespace-pre-wrap">{f.message}</p>
              <button
                disabled={busy}
                className="secondary-action"
                onClick={() => load({ operation: "resolve", feedbackId: f.id, resolved: !f.resolved })}
              >
                {f.resolved ? "Reopen" : "Mark resolved"}
              </button>
            </article>
          ))}
        </>
      )}
    </div>
  );
}
