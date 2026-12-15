"use client";
import { T } from "@/components/language";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePlan } from "./plan";
import { useWorkspaceValue } from "./account";
import { day, reminders, streak, type Application, type Learner } from "@/lib/tools";
import { paths, roles } from "@/lib/career";
export function Daily() {
  const [plan] = usePlan();
  const [profile] = useWorkspaceValue<Learner | null>("learner", null);
  const [items] = useWorkspaceValue<Application[]>("applications", []);
  const [days, save] = useWorkspaceValue<string[]>("challengeDays", []);
  const [today, set] = useState(() => day());
  useEffect(() => {
    const timer = setInterval(() => set(day()), 30000);
    return () => clearInterval(timer);
  }, []);
  const alerts = reminders(items, today);
  const targets = plan?.targets ?? paths[roles[0]];
  const remaining = targets.filter((s) => !plan?.known.includes(s) && !plan?.done.includes(s));
  const pool = remaining.length ? remaining : targets;
  const index = Date.parse(today) / 86400000;
  const skill = pool[index % pool.length];
  const { current, best } = streak(days, today);
  return (
    <div className="space-y-4">
      <Link href="/profile" className="flex items-center gap-3 font-semibold text-primary">
        {profile && (
          <span
            className="grid size-11 shrink-0 place-items-center rounded-full text-white"
            style={{ background: profile.color }}
          >
            {profile.name.trim().slice(0, 2).toUpperCase() || "SB"}
          </span>
        )}
        <span>
          {profile?.name || <T v="Personalize your plan" />}
          {profile?.goal && <span className="block text-sm text-muted-foreground">{profile.goal}</span>}
        </span>
      </Link>
      {alerts.length > 0 && (
        <section className="panel max-h-56 overflow-auto">
          <Link className="font-bold text-primary" href="/applications">
            <T v={"Application reminders"} />
          </Link>
          {alerts.map(({ a, date, task }) => (
            <p key={a.id + task} className="mt-2">
              {a.company} · {a.title} · <T v={task} /> {date}{" "}
              <strong>
                <T v={date < today ? "Overdue" : date === today ? "Today" : ""} />
              </strong>
            </p>
          ))}
        </section>
      )}
      <section className="panel space-y-3 border-primary/30 bg-primary/5">
        <p className="eyebrow">
          <T v={"Daily challenge"} />
        </p>
        <h2 className="text-xl font-bold">
          <T v={skill} />
        </h2>
        <p>
          <T
            v={
              [
                "Write a tiny working example and explain one choice.",
                "Describe a common mistake and show how to fix it.",
                "Explain this skill to a beginner in three sentences.",
                "Test an edge case and record the result.",
                "Find a real use case and sketch a solution.",
              ][index % 5]
            }
          />
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <button className="action" disabled={days.includes(today)} onClick={() => save([...days, today])}>
            <T v={days.includes(today) ? "Completed today" : "Mark complete"} />
          </button>
          <span>
            <T v="Streak" /> · {current} / <T v="Best" /> · {best}
          </span>
        </div>
      </section>
    </div>
  );
}
