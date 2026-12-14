import type { Skill } from "./career";
export const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
export function timetable(
  tasks: { skill: Skill; hours: number; complete: boolean }[],
  hours: number,
  selected: number[],
) {
  const slots = [...new Set(selected)].sort((a, b) => a - b);
  if (!slots.length || hours <= 0) return [];
  const sessions: {
    week: number;
    day: number;
    minutes: number;
    parts: { skill: Skill; minutes: number }[];
  }[] = [];
  const queue = tasks.filter((t) => !t.complete).map((t) => ({ skill: t.skill, left: t.hours * 60 }));
  let week = 0;
  while (queue.length) {
    week++;
    for (const [index, day] of slots.entries()) {
      if (!queue.length) break;
      let left = Math.floor((hours * 60) / slots.length) + Number(index < (hours * 60) % slots.length);
      const parts = [];
      while (left > 0 && queue.length) {
        const current = queue[0];
        const minutes = Math.min(current.left, left);
        parts.push({ skill: current.skill, minutes });
        current.left -= minutes;
        left -= minutes;
        if (!current.left) queue.shift();
      }
      sessions.push({ week, day, parts, minutes: parts.reduce((n, p) => n + p.minutes, 0) });
    }
  }
  return sessions;
}
export function jobMatch(required: Skill[], known: Skill[]) {
  const skills = [...new Set(required)];
  const matched = skills.filter((s) => known.includes(s));
  return {
    matched,
    missing: skills.filter((s) => !known.includes(s)),
    percent: skills.length ? Math.round((100 * matched.length) / skills.length) : null,
  };
}
