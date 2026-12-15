"use client";
import { useLanguage } from "@/components/language";
import { useState } from "react";
import Link from "next/link";
import { useWorkspaceValue } from "@/components/account";
import { type Attempt, type Learner } from "@/lib/tools";
import { roles } from "@/lib/career";
async function download(name: string, a: Attempt, t: (value: string) => string) {
  const { PDFDocument } = await import("pdf-lib");
  const canvas = document.createElement("canvas");
  canvas.width = 1684;
  canvas.height = 1190;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#f7f5ff";
  ctx.fillRect(0, 0, 1684, 1190);
  ctx.lineWidth = 8;
  ctx.strokeStyle = "#6640c5";
  ctx.strokeRect(48, 48, 1588, 1094);
  ctx.textAlign = "center";
  function line(text: string, y: number, size: number, color = "#271949") {
    ctx.fillStyle = color;
    ctx.font = "bold " + size + "px system-ui";
    ctx.fillText(text, 842, y, 1430);
  }
  line("SkillBridge", 215, 52, "#6436bc");
  line(t("Certificate of completion"), 366, 90);
  line(t("Presented to"), 502, 36);
  line(name, 637, 84, "#0f766e");
  line(t("For completing the ") + t(a.role) + t(" practice quiz"), 760, 46);
  line(a.score + t(" / 5 correct · ") + a.date, 864, 42);
  line(t("Self-directed practice record · Identity and results are not independently verified"), 1030, 28);
  const pdf = await PDFDocument.create();
  const image = await pdf.embedPng(canvas.toDataURL());
  pdf.addPage([842, 595]).drawImage(image, { x: 0, y: 0, width: 842, height: 595 });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([new Uint8Array(await pdf.save())], { type: "application/pdf" }));
  link.download = "SkillBridge-" + a.role + ".pdf";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
export default function Certificates() {
  const { t } = useLanguage();

  const [history] = useWorkspaceValue<Attempt[]>("attempts", []);
  const [learner] = useWorkspaceValue<Learner | null>("learner", null);
  const [edited, set] = useState<string>();
  const [message, show] = useState("");
  const name = edited ?? learner?.name ?? "";
  return (
    <div className="space-y-5">
      <h1 className="heading">{t("Certificates")}</h1>
      <p>
        {t(
          "Score at least 4 out of 5 on a role quiz to unlock a personal PDF. These self-reported practice records use the best result in your last 100 attempts. Keep downloaded copies.",
        )}
      </p>
      <label className="block max-w-lg">
        {t("Name on certificate")}
        <input className="field" maxLength={70} value={name} onChange={(e) => set(e.target.value)} />
      </label>
      <p role="status">{t(message)}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {roles.map((role) => {
          const a = history.filter((a) => a.role === role).sort((a, b) => b.score - a.score)[0];
          return (
            <section key={role} className="panel space-y-3">
              <p className="eyebrow">{a ? a.score + " / 5 · " + a.date : t("No attempt yet")}</p>
              <h2 className="text-xl font-bold">{t(role)}</h2>
              {a && a.score >= 4 ? (
                <button
                  disabled={!name.trim()}
                  className="action"
                  onClick={() =>
                    download(name.trim(), a, t).catch(() => show("Unable to create PDF. Please retry."))
                  }
                >
                  {t("Download PDF")}
                </button>
              ) : (
                <Link className="secondary-action" href={"/quiz?role=" + encodeURIComponent(role)}>
                  {t("Practice this role")}
                </Link>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
