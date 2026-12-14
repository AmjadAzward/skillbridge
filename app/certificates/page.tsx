"use client";
import { useState } from "react";
import Link from "next/link";
import { useWorkspaceValue } from "@/components/account";
import { type Attempt, type Learner } from "@/lib/tools";
import { roles } from "@/lib/career";
async function download(name: string, a: Attempt) {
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
  line("Certificate of completion", 366, 90);
  line("Presented to", 502, 36);
  line(name, 637, 84, "#0f766e");
  line("For completing the " + a.role + " practice quiz", 760, 46);
  line(a.score + " / 5 correct    ·    " + a.date, 864, 42);
  line("Self-directed practice record   ·   Identity and results are not independently verified", 1030, 28);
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
  const [history] = useWorkspaceValue<Attempt[]>("attempts", []);
  const [learner] = useWorkspaceValue<Learner | null>("learner", null);
  const [edited, set] = useState<string>();
  const [message, show] = useState("");
  const name = edited ?? learner?.name ?? "";
  return (
    <div className="space-y-5">
      <h1 className="heading">Certificates</h1>
      <p>
        Score at least 4 out of 5 on a role quiz to unlock a personal PDF. These self-reported practice
        records use the best result in your last 100 attempts. Keep downloaded copies.
      </p>
      <label className="block max-w-lg">
        Name on certificate
        <input className="field" maxLength={70} value={name} onChange={(e) => set(e.target.value)} />
      </label>
      <p role="status">{message}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {roles.map((role) => {
          const a = history.filter((a) => a.role === role).sort((a, b) => b.score - a.score)[0];
          return (
            <section key={role} className="panel space-y-3">
              <p className="eyebrow">{a ? a.score + " / 5 · " + a.date : "No attempt yet"}</p>
              <h2 className="text-xl font-bold">{role}</h2>
              {a && a.score >= 4 ? (
                <button
                  disabled={!name.trim()}
                  className="action"
                  onClick={() =>
                    download(name.trim(), a).catch(() => show("Unable to create PDF. Please retry."))
                  }
                >
                  Download PDF
                </button>
              ) : (
                <Link className="secondary-action" href={"/quiz?role=" + encodeURIComponent(role)}>
                  Practice this role
                </Link>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
