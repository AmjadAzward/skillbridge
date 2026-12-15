"use client";
import { useLanguage, T } from "@/components/language";
import { useState } from "react";
import Link from "next/link";
export default function Feedback() {
  const { t } = useLanguage();

  const [busy, set] = useState(false);
  const [status, show] = useState("");
  return (
    <form
      className="panel mx-auto max-w-xl space-y-5"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        set(true);
        show("");
        try {
          const response = await fetch("/api/account", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "feedback", ...Object.fromEntries(new FormData(form)) }),
          });
          const data = await response.json();
          if (!response.ok || !data.id) {
            show(data.error || "Please try again.");
            return;
          }
          form.reset();
          show(t("Thank you. Reference ") + data.id);
        } catch {
          show("Could not send feedback. Check your connection and try again.");
        } finally {
          set(false);
        }
      }}
    >
      <h1 className="heading">
        <T v={"Feedback"} />
      </h1>
      <p>
        {t(
          "Tell us what happened or what would help you. Leave out contact details, passwords and résumé content.",
        )}
      </p>
      <label className="block">
        <T v={"Category"} />
        <select name="category" className="field">
          <option value="Bug">{t("Bug")}</option>
          <option value="Idea">{t("Idea")}</option>
          <option value="Other">{t("Other")}</option>
        </select>
      </label>
      <label className="block">
        <T v={"Message"} />
        <textarea name="message" required minLength={10} maxLength={1500} rows={6} className="field" />
      </label>
      <p className="hint">
        {t("10–1500 characters. Stored separately from accounts.")}{" "}
        <Link className="underline" href="/privacy">
          <T v={"Privacy"} />
        </Link>
      </p>
      <button className="action" disabled={busy}>
        <T v={"Send feedback"} />
      </button>
      <p role="status">{t(status)}</p>
    </form>
  );
}
