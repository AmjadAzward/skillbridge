import type { Skill } from "./career";
export function evidence(text: string, required: Skill[], detect: (s: string) => Skill[]) {
  const mentions = detect(text);
  const examples = new Map<Skill, string>();
  for (const line of text.split(/\r?\n/)) {
    if (
      !/\b(built|created|designed|developed|implemented|led|tested|delivered|shipped|reduced|increased|improved|optimized|managed|automated|analyzed|analysed|maintained|deployed|migrated|integrated|used|wrote)\b/i.test(
        line,
      )
    )
      continue;
    for (const skill of detect(line)) {
      if (!examples.has(skill)) examples.set(skill, line.trim().slice(0, 220));
    }
  }
  return required.map((skill) => ({ skill, found: mentions.includes(skill), example: examples.get(skill) }));
}
