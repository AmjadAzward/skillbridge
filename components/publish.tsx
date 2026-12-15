"use client";
import { useLanguage } from "@/components/language";
import { useState } from "react";
import { request, useAccount } from "./account";
import Link from "next/link";
export function Publish({ name }: { name: string }) {
  const { t } = useLanguage();

  const { account, status, publish } = useAccount();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  if (!account)
    return (
      <Link href="/login" className="inline-block font-semibold text-primary">
        {t("Sign in to publish a portfolio →")}
      </Link>
    );
  const url = account.public_id ? location.origin + "/p/" + account.public_id : "";
  async function send(action: string) {
    if (
      !account ||
      !confirm(
        action === "publish"
          ? "Publish all portfolio fields, including contact information, for anyone with the link?"
          : "Disable this public link?",
      )
    )
      return;
    setBusy(true);
    try {
      const data = await request({ action, id: account.id, revision: account.revision });
      publish(data.public_id);
      setMessage(data.public_id ? "Portfolio published." : "Link revoked.");
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="rounded-xl border p-4 space-y-3">
      <p className="hint">
        {t(
          "Publishing shares a snapshot of all portfolio fields. Private roadmap notes are excluded unless imported into the portfolio. Later edits stay private until you republish.",
        )}
      </p>
      {url && (
        <a className="block underline" href={url} target="_blank" rel="noreferrer">
          {url}
        </a>
      )}
      <div className="flex flex-wrap gap-2">
        <button
          disabled={!name.trim() || busy || !!status}
          className="action"
          onClick={() => send("publish")}
        >
          {url ? t("Update public copy") : t("Publish portfolio")}
        </button>
        {url && (
          <>
            <button
              className="secondary-action"
              onClick={() =>
                navigator.clipboard.writeText(url).then(
                  () => setMessage("Copied link."),
                  () => setMessage("Select the link to copy it."),
                )
              }
            >
              {t("Copy link")}
            </button>
            <button
              disabled={busy || !!status}
              className="secondary-action"
              onClick={() => send("unpublish")}
            >
              {t("Revoke link")}
            </button>
          </>
        )}
      </div>
      {!name.trim() && <p className="hint">{t("Add a name to publish.")}</p>}
      <p role="status">{t(message)}</p>
    </div>
  );
}
