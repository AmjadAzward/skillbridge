import type { Role, Skill } from "./career";

export const stages = ["Saved", "Applied", "Interview", "Offer", "Rejected", "Withdrawn"] as const;
export type Stage = (typeof stages)[number];
export type Application = {
  id: string;
  company: string;
  title: string;
  url: string;
  stage: Stage;
  updated: string;
  deadline?: string;
  followUp: string;
  notes: string;
};
export const resumeLabels = {
  name: "Full name",
  title: "Professional title",
  contact: "Email, phone and links",
  summary: "Professional summary",
  experience: "Work experience",
  skills: "Skills",
  projects: "Projects",
  education: "Education",
  certificates: "Certifications",
};
export type Resume = Partial<Record<keyof typeof resumeLabels, string>>;
export type Attempt = { role: Role; date: string; score: number; missed: Skill[] };
export type Activity = Partial<Record<Skill, string>>;
export const privateKeys = [
  "resume",
  "applications",
  "attempts",
  "completedOn",
  "learner",
  "challengeDays",
  "resumeStyle",
  "studyDays",
  "letter",
  "solved",
] as const;
export const styles = ["Classic", "Editorial", "Technical"] as const;
export const accents = ["#4338ca", "#047857", "#be185d", "#0369a1"];
export type Learner = { name: string; goal: string; color: string };
export type PrivateData = {
  studyDays?: number[];
  letter?: string;
  solved?: number[];
  learner?: Learner;
  challengeDays?: string[];
  resumeStyle?: (typeof styles)[number];
  resume?: Resume;
  applications?: Application[];
  attempts?: Attempt[];
  completedOn?: Activity;
};
export function day(date = new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}
export function isDay(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(value + "T00:00:00");
  return Number.isFinite(d.getTime()) && day(d) === value;
}
export function webLink(value: string) {
  try {
    return ["https:", "http:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}
export function newApplication(company = "", title = "", url = ""): Application {
  return {
    id: crypto.randomUUID(),
    company,
    title,
    url,
    stage: "Saved",
    notes: "",
    updated: day(),
    followUp: "",
  };
}
export function weeklyActivity(dates: string[], today = new Date()) {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7) - 35);
  return Array.from({ length: 6 }, () => {
    const from = day(start);
    start.setDate(start.getDate() + 7);
    const until = day(start);
    return { from, count: dates.filter((d) => d >= from && d < until).length };
  });
}
export function validTools(data: PrivateData, skills: readonly string[], roles: readonly string[]) {
  const { learner: l, challengeDays: d, resumeStyle: r } = data;
  if (
    l !== undefined &&
    (!l ||
      Object.keys(l).length !== 3 ||
      typeof l.name !== "string" ||
      l.name.length > 60 ||
      typeof l.goal !== "string" ||
      l.goal.length > 200 ||
      !accents.includes(l.color))
  )
    return false;
  if (
    d !== undefined &&
    (!Array.isArray(d) || d.length > 20000 || !d.every(isDay) || new Set(d).size !== d.length)
  )
    return false;
  if (r !== undefined && !styles.includes(r)) return false;
  if (data.letter !== undefined && (typeof data.letter !== "string" || data.letter.length > 12000))
    return false;
  for (const [arr, max] of [
    [data.studyDays, 6],
    [data.solved, 5],
  ] as const) {
    if (
      arr !== undefined &&
      (!Array.isArray(arr) ||
        new Set(arr).size !== arr.length ||
        !arr.every((x) => Number.isInteger(x) && x >= 0 && x <= max))
    )
      return false;
  }
  const { applications, resume, attempts, completedOn } = data;
  if (
    resume !== undefined &&
    (!resume ||
      typeof resume !== "object" ||
      Array.isArray(resume) ||
      !Object.entries(resume).every(
        ([k, v]) => Object.hasOwn(resumeLabels, k) && typeof v === "string" && v.length <= 5000,
      ))
  )
    return false;
  if (
    applications !== undefined &&
    (!Array.isArray(applications) ||
      applications.length > 100 ||
      !applications.every(
        (a) =>
          a &&
          typeof a === "object" &&
          !Array.isArray(a) &&
          Object.keys(a).length === (Object.hasOwn(a, "deadline") ? 9 : 8) &&
          (a.deadline === undefined || a.deadline === "" || isDay(a.deadline)) &&
          [a.id, a.company, a.title, a.url, a.notes].every((s) => typeof s === "string") &&
          a.id.length <= 64 &&
          a.company.trim() &&
          a.title.trim() &&
          a.company.length <= 150 &&
          a.title.length <= 150 &&
          a.notes.length <= 1000 &&
          a.url.length <= 1000 &&
          (!a.url || webLink(a.url)) &&
          stages.includes(a.stage) &&
          isDay(a.updated) &&
          (a.followUp === "" || isDay(a.followUp)),
      ) ||
      new Set(applications.map((a) => a.id)).size !== applications.length)
  )
    return false;
  if (
    attempts !== undefined &&
    (!Array.isArray(attempts) ||
      attempts.length > 100 ||
      !attempts.every(
        (a) =>
          a &&
          Object.keys(a).length === 4 &&
          roles.includes(a.role) &&
          isDay(a.date) &&
          Number.isInteger(a.score) &&
          a.score >= 0 &&
          a.score <= 5 &&
          Array.isArray(a.missed) &&
          a.missed.length === 5 - a.score &&
          a.missed.every((s: string) => skills.includes(s)),
      ))
  )
    return false;
  return (
    completedOn === undefined ||
    Boolean(
      completedOn &&
      typeof completedOn === "object" &&
      !Array.isArray(completedOn) &&
      Object.entries(completedOn).every(([s, d]) => skills.includes(s) && isDay(d)),
    )
  );
}
export function streak(dates: string[], today = day()) {
  const days = [...new Set(dates.filter((d) => d <= today))].sort();
  let run = 0,
    best = 0,
    last = -Infinity;
  for (const date of days) {
    const n = Date.parse(date) / 86400000;
    run = n === last + 1 ? run + 1 : 1;
    best = Math.max(best, run);
    last = n;
  }
  return { current: Date.parse(today) / 86400000 - last <= 1 ? run : 0, best };
}
export function applicationDates(items: Application[]) {
  return items
    .flatMap((a) => [
      { date: a.stage === "Saved" ? a.deadline || "" : "", task: "Apply by", a },
      { date: ["Rejected", "Withdrawn"].includes(a.stage) ? "" : a.followUp, task: "Follow up", a },
    ])
    .filter((r) => isDay(r.date))
    .sort((a, b) => a.date.localeCompare(b.date));
}
export function reminders(items: Application[], today = day()) {
  const until = new Date(Date.parse(today) + 7 * 86400000).toISOString().slice(0, 10);
  return applicationDates(items).filter((r) => r.date <= until);
}
function calendarText(s: string) {
  return s.replace(/[\r\n\u0000-\u001f]+/g, " ").replace(/[\\;,]/g, "\\$&");
}
function fold(line: string) {
  const encoder = new TextEncoder();
  let bytes = 0,
    result = "";
  for (const char of line) {
    const length = encoder.encode(char).length;
    if (bytes + length > 75) {
      result += "\r\n ";
      bytes = 1;
    }
    result += char;
    bytes += length;
  }
  return result;
}
export function calendar(items: Application[], now = new Date(), translate = (s: string) => s) {
  const stamp = now.toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//SkillBridge//Applications//EN",
    "CALSCALE:GREGORIAN",
  ];
  for (const { date, task, a } of applicationDates(items)) {
    if (date < day(now)) continue;
    const title = calendarText(translate(task) + " · " + a.company + " · " + a.title);
    lines.push(
      "BEGIN:VEVENT",
      "UID:" +
        calendarText(a.id) +
        "-" +
        (task === "Apply by" ? "deadline" : "followup") +
        "@skillbridge-amjad.vercel.app",
      "DTSTAMP:" + stamp,
      "DTSTART:" + date.replaceAll("-", "") + "T090000",
      "DURATION:PT15M",
      "SUMMARY:" + title,
      "CLASS:PRIVATE",
    );
    for (const trigger of ["-P1D", "PT0S"])
      lines.push(
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        "TRIGGER:" + trigger,
        "DESCRIPTION:" + title,
        "END:VALARM",
      );
    lines.push("END:VEVENT");
  }
  return [...lines, "END:VCALENDAR", ""].map(fold).join("\r\n");
}
