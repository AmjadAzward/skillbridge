import { roles, skills, type Plan } from "./career";
import { privateKeys, validTools, type PrivateData } from "./tools";
export const planKey = "skillbridge.plan.v1";
export const profile = {
  "portfolio.name": "Name",
  "portfolio.title": "Role",
  "portfolio.contact": "Contact",
  "portfolio.skills": "Skills",
  "portfolio.projects": "Projects and links",
  "portfolio.education": "Education",
  "portfolio.certificates": "Certificates",
};
export type Snapshot = Partial<Record<keyof typeof profile, string>>;
export type Workspace = Snapshot & PrivateData & { [planKey]?: Plan | null };
export type Account = {
  admin: boolean;
  provider: string;
  verified: boolean;
  id: string;
  email: string;
  revision: number;
  workspace: Workspace;
  public_id: string | null;
};

export function valid(work: Workspace) {
  if (!work || typeof work !== "object" || Array.isArray(work)) return false;
  if (!validTools(work, skills, roles)) return false;
  for (const [key, value] of Object.entries(work)) {
    if (
      key !== planKey &&
      !privateKeys.some((k) => k === key) &&
      (!Object.hasOwn(profile, key) || typeof value !== "string" || value.length > 20000)
    )
      return false;
  }
  const plan = work[planKey];
  if (plan == null) return true;
  return (
    roles.includes(plan.role) &&
    Number.isInteger(plan.hours) &&
    plan.hours >= 1 &&
    plan.hours <= 60 &&
    [plan.targets, plan.known, plan.done].every(
      (a) => Array.isArray(a) && new Set(a).size === a.length && a.every((s) => skills.includes(s)),
    ) &&
    plan.targets.length > 0 &&
    plan.notes &&
    typeof plan.notes === "object" &&
    !Array.isArray(plan.notes) &&
    Object.entries(plan.notes).every(
      ([key, n]) => skills.some((s) => s === key) && typeof n === "string" && n.length <= 1500,
    )
  );
}
