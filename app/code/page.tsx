"use client";
import { useLanguage } from "@/components/language";
import { useState, useRef, useEffect } from "react";
import { useWorkspaceValue } from "@/components/account";
import { T } from "@/components/language";
const challenges: { name: string; task: string; cases: [unknown, unknown][]; hint: string }[] = [
  {
    name: "Double",
    task: "Return twice the input number.",
    cases: [
      [4, 8],
      [0, 0],
      [-7, -14],
      [1.5, 3],
    ],
    hint: "Multiply the input by 2.",
  },
  {
    name: "Initials",
    task: "Return uppercase initials from words separated by spaces. Ignore extra spaces.",
    cases: [
      ["sam lee", "SL"],
      [" Asha   P ", "AP"],
      ["", ""],
      ["jo", "J"],
    ],
    hint: "Split the text, discard empty words and join their first letters.",
  },
  {
    name: "Even numbers",
    task: "Return the even numbers in their original order.",
    cases: [
      [
        [2, 3, 4],
        [2, 4],
      ],
      [[1], []],
      [
        [0, -4, -1],
        [0, -4],
      ],
      [[], []],
    ],
    hint: "Use filter and check the remainder after division by 2.",
  },
  {
    name: "Total",
    task: "Return the sum of all prices. An empty list totals zero.",
    cases: [
      [[2, 4, 1], 7],
      [[], 0],
      [[10, -4], 6],
      [[1.5, 2], 3.5],
    ],
    hint: "Start an accumulator at zero.",
  },
  {
    name: "Unique",
    task: "Remove duplicates and keep the first occurrence of each value.",
    cases: [
      [
        [1, 1, 2],
        [1, 2],
      ],
      [
        ["a", "b", "a"],
        ["a", "b"],
      ],
      [[], []],
      [
        [2, 1, 2],
        [2, 1],
      ],
    ],
    hint: "A Set preserves insertion order.",
  },
  {
    name: "Top score",
    task: "Return the highest score or null for an empty array.",
    cases: [
      [[0, 1], 1],
      [[], null],
      [[-5, -8], -5],
      [[9, 4, 9], 9],
    ],
    hint: "Handle an empty list before comparing values.",
  },
];
const initial = "function solve(input) {\n  return input;\n}";
export default function Code() {
  const { t } = useLanguage();

  const [solved, save] = useWorkspaceValue<number[]>("solved", []);
  const [index, choose] = useState(0);
  const [drafts, set] = useState<Record<number, string>>({});
  const [results, show] = useState<string[]>([]);
  const [error, warn] = useState("");
  const [busy, run] = useState(false);
  const worker = useRef<Worker | null>(null);
  useEffect(() => () => worker.current?.terminate(), []);
  const task = challenges[index];
  const code = drafts[index] ?? initial;
  function test() {
    run(true);
    warn("");
    show([]);
    const w = new Worker(new URL("./runner.ts", import.meta.url), { type: "module" });
    worker.current = w;
    const finish = (message = "") => {
      clearTimeout(timer);
      w.terminate();
      run(false);
      warn(message);
    };
    const timer = setTimeout(() => finish("Runner timed out. Check your loop or connection."), 10000);
    w.onerror = () => finish("Runner unavailable. Reload and try again.");
    w.onmessage = ({ data }) => {
      finish(data.error);
      if (data.results) {
        show(data.results);
        if (
          task.cases.every(([, expected], i) => JSON.stringify(expected) === data.results[i]) &&
          !solved.includes(index)
        )
          save([...solved, index]);
      }
    };
    w.postMessage({ code, inputs: task.cases.map(([input]) => input) });
  }
  return (
    <div className="space-y-5">
      <p className="eyebrow">
        JavaScript · {solved.length} {t("/ 6 solved")}
      </p>
      <h1 className="heading">
        <T v="Coding challenges" />
      </h1>
      <div className="flex flex-wrap gap-2">
        {challenges.map((c, i) => (
          <button
            disabled={busy}
            className={i === index ? "action" : "secondary-action"}
            key={c.name}
            onClick={() => {
              choose(i);
              show([]);
              warn("");
            }}
          >
            {t(c.name)}
            {solved.includes(i) ? t(" · Solved") : ""}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <section className="panel space-y-4">
          <h2 className="text-xl font-bold">{t(task.name)}</h2>
          <p>{t(task.task)}</p>
          <textarea
            aria-label={t("JavaScript solution")}
            disabled={busy}
            spellCheck={false}
            className="w-full rounded-xl bg-slate-950 text-teal-200 p-4 font-mono text-sm"
            rows={10}
            maxLength={8000}
            value={code}
            onChange={(e) => {
              set({ ...drafts, [index]: e.target.value });
              show([]);
              warn("");
            }}
          />
          <button className="action" disabled={busy} onClick={test}>
            {busy ? t("Running…") : t("Run tests")}
          </button>
          <p className="hint">
            {t("Runs in an isolated browser worker. Only solved challenge numbers are saved.")}
          </p>
          <details key={index}>
            <summary>{t("Hint")}</summary>
            {t(task.hint)}
          </details>
        </section>
        <section className="panel space-y-4" aria-live="polite">
          <h2 className="font-bold">{t("Test cases")}</h2>
          {error && <p role="alert">{t(error)}</p>}
          {task.cases.map(([input, expected], i) => (
            <div key={i} className="border-t pt-3">
              <code>
                {JSON.stringify(input)} → {JSON.stringify(expected)}
              </code>
              {results.length > 0 && (
                <p className="font-bold text-primary">
                  {results[i] === JSON.stringify(expected) ? t("Passed") : t("Received ") + results[i]}
                </p>
              )}
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
