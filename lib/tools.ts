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
export const privateKeys = ["resume", "applications", "attempts", "completedOn"] as const;
export type PrivateData = {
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
          Object.keys(a).length === 8 &&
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
