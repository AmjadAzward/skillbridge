"use client";
import { useLanguage } from "@/components/language";
import { useEffect, useRef, useState } from "react";
import { detect } from "@/lib/career";
type Props =
  | { role: string; resume: string; posting: string }
  | { role: string; question: string; answer: string; followUp: (question: string) => void };
export function Coach(props: Props) {
  const { t,lang } = useLanguage();

  const worker = useRef<Worker | null>(null);
  const [status, setStatus] = useState("");
  const [result, setResult] = useState("");
  const [failed, setFailed] = useState(false);
  const interview = "answer" in props;
  const source = interview ? props.answer : props.resume;
  const prompt = interview
    ? "Review my answer for a " +
      props.role +
      " interview. Give one specific strength, one improvement and one follow-up question. Question: " +
      props.question +
      "\nAnswer: " +
      source.slice(0, 2200)
    : "Review this résumé for a " +
      props.role +
      " role. Name one relevant strength, one missing detail and suggest a clearer bullet using only the facts provided. Job: " +
      props.posting.slice(0, 900) +
      "\nRésumé: " +
      source.slice(0, 3000);
  const [previous, setPrevious] = useState("");
  function stop() {
    worker.current?.terminate();
    worker.current = null;
    setStatus("");
  }
  useEffect(
    () => () => {
      worker.current?.terminate();
    },
    [],
  );
  function run() {
    setPrevious(lang+prompt);
    setResult("");
    setFailed(false);
    setStatus("Preparing local model…");
    function fail() {
      stop();
      setFailed(true);
    }
    try {
      if (!worker.current) {
        const w = new Worker("/coach-worker.js", { type: "module" });
        worker.current = w;
        w.onerror = fail;
        w.onmessage = ({ data }) => {
          if (data.error) {
            fail();
            return;
          }
          if (data.status) {
            setStatus(data.status);
            return;
          }
          setResult(data.text);
          setStatus("");
        };
      }
      worker.current.postMessage({prompt,lang});
    } catch {
      fail();
    }
  }
  const followUp = result
    .match(/[^.!?\n]+\?/g)
    ?.at(-1)
    ?.trim();
  const skills = detect(source);
  const missing = interview ? [] : detect(props.posting).filter((s) => !skills.includes(s));
  return (
    <section className="space-y-3 rounded-2xl border bg-secondary/30 p-4">
      <h3 className="font-bold">{interview ? t("Interview feedback") : t("Résumé feedback")}</h3>
      {source.trim() && (
        <div className="hint space-y-2">
          <p>
            {skills.length
              ? t("Skills mentioned: ") + skills.join(", ")
              : t("Mention a specific skill or tool and explain what you used it for.")}
          </p>
          {missing.length > 0 && (
            <p>
              {t("Job keywords missing from your text:")} {missing.join(", ")}
              {t(". Add evidence only where accurate.")}
            </p>
          )}
          <p>
            {/\d+\s*(%|hours?|minutes?|users?|days?|ms|seconds?|customers?|records?)/i.test(source)
              ? t("Explain how you measured the result and what your contribution was.")
              : t(
                  "Give a concrete outcome, for example how many people used your project or how much time it saved.",
                )}
          </p>
        </div>
      )}
      <p className="hint">
        {t(
          "Optional on-device AI downloads Qwen 2.5 (about 790 MB) from Hugging Face. Use a device with enough free memory and a stable connection. Your text stays on the device. Check suggestions for errors.",
        )}
      </p>
      <p className="hint">
        {interview
          ? t("Uses the first 2,200 answer characters.")
          : t("Uses the first 3,000 résumé and 900 job description characters.")}
      </p>
      {status ? (
        <button type="button" className="secondary-action" onClick={stop}>
          {t("Cancel")}
        </button>
      ) : (
        <button type="button" disabled={!source.trim()} className="action" onClick={run}>
          {t("Get AI feedback")}
        </button>
      )}
      <p className="hint" role="status">
        {(status.startsWith("Loading model")?status.replace("Loading model",t("Loading model")):t(status)) ||
          (failed
            ? t(
                "Local AI could not run. Check memory and connectivity, then retry. The quick checks above still work.",
              )
            : "")}
      </p>
      {result && (
        <p className="whitespace-pre-wrap text-sm leading-relaxed">
          {previous === lang+prompt ? result : t("Text changed. Run feedback again to update it.")}
        </p>
      )}
      {interview && previous === lang+prompt && followUp && (
        <button type="button" className="secondary-action" onClick={() => props.followUp(followUp)}>
          {t("Practice follow-up question")}
        </button>
      )}
    </section>
  );
}
