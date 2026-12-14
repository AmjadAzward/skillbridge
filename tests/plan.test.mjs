import test from "node:test";
import assert from "node:assert/strict";
import { catalog, detect, paths, schedule, skills, tips } from "../lib/career.ts";

test("skills use whole words and aliases, with no overlap for JavaScript stacks", () => {
  assert.deepEqual(detect("React Native, Node.js, Next.js, PostgreSQL, SQL"), [
    "Next.js",
    "Node.js",
    "SQL",
    "React Native",
  ]);
  assert.deepEqual(detect("JavaScript, JS, GitHub, NoSQL, REST APIs"), ["JavaScript", "Git", "REST APIs"]);
  assert.deepEqual(detect("The rest of the team adjusted the schedule."), []);
  for (const skill of skills) assert.ok(detect(skill).includes(skill), skill);
});

test("every path has exercises and starting hints", () => {
  for (const targets of Object.values(paths))
    for (const skill of targets) {
      assert.ok(catalog[skill][0] > 0);
      assert.ok(tips[skill].length);
    }
});

test("a completed task keeps its scheduled week, known skills skip practice", () => {
  const plan = {
    role: "Frontend developer",
    targets: ["HTML", "CSS", "JavaScript", "Git"],
    known: ["HTML"],
    hours: 4,
    done: ["CSS"],
    notes: {},
  };
  const tasks = schedule(plan);
  assert.deepEqual(
    tasks.map((t) => [t.skill, t.week, t.complete]),
    [
      ["CSS", "Week 1", true],
      ["JavaScript", "Weeks 1–2", false],
      ["Git", "Week 3", false],
    ],
  );
  assert.deepEqual(schedule({ ...plan, known: plan.targets }), []);
});
