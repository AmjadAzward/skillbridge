"use client";
import { useLanguage } from "@/components/language";
import { useState } from "react";
export function PdfReader({ apply }: { apply: (text: string) => void }) {
  const { t } = useLanguage();

  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function load(file: File) {
    if (file.size > 5 * 1024 * 1024) {
      setStatus("Choose a PDF under 5 MB.");
      return;
    }
    setBusy(true);
    setStatus("Reading PDF locally…");
    try {
      const pdf = await import("pdfjs-dist");
      pdf.GlobalWorkerOptions.workerSrc = "/runtime/pdf.worker.min.mjs";
      const task = pdf.getDocument({
        data: new Uint8Array(await file.arrayBuffer()),
        isEvalSupported: false,
        stopAtErrors: true,
      });
      try {
        const doc = await task.promise;
        if (doc.numPages > 12) {
          setStatus("Use a résumé of up to 12 pages.");
          return;
        }
        const pages: string[] = [];
        for (let i = 1; i <= doc.numPages; i++) {
          const page = await doc.getPage(i);
          const text = await page.getTextContent();
          pages.push(text.items.map((item) => ("str" in item ? item.str : "")).join(" "));
          page.cleanup();
        }
        const value = pages.join("\n").trim();
        if (!value) {
          setStatus("No selectable text found. Paste the text from your scanned résumé.");
          return;
        }
        apply(value.slice(0, 50000));
        setStatus(
          t("Extracted ") +
            doc.numPages +
            t(" page(s). Review the text before adding skills.") +
            (value.length > 50000 ? t(" Limited to 50,000 characters.") : ""),
        );
      } finally {
        await task.destroy();
      }
    } catch {
      setStatus("Could not read this PDF. Try an unlocked text PDF or paste your résumé.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div>
      <label className="text-sm font-semibold">
        {t("Read résumé PDF (up to 5 MB)")}
        <input
          type="file"
          className="field file:mr-2 file:text-primary"
          accept=".pdf,application/pdf"
          disabled={busy}
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (file) void load(file);
          }}
        />
      </label>
      <p role="status" className="hint">
        {t(status)}
      </p>
    </div>
  );
}
