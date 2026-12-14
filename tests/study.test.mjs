import test from "node:test";
import assert from "node:assert/strict";
import { timetable, jobMatch } from "../lib/study.ts";
import { validTools, privateKeys } from "../lib/tools.ts";
test("matches count unique known or practiced skills, with no score when none were detected", () => {
  assert.deepEqual(jobMatch(["CSS", "HTML", "CSS"], ["CSS", "CSS"]), {
    matched: ["CSS"],
    missing: ["HTML"],
    percent: 50,
  });
  assert.equal(jobMatch([], ["React"]).percent, null);
  assert.equal(jobMatch(["HTML"], []).percent, 0);
});
test("timetable splits exercises across selected days without rounding away minutes", () => {
  const tasks = [
    { skill: "SQL", hours: 1, complete: true },
    { skill: "CSS", hours: 1, complete: false },
    { skill: "React", hours: 2, complete: false },
  ];
  const slots = timetable(tasks, 2, [6, 0, 2, 4, 3, 5, 1, 1]);
  assert.equal(
    slots.reduce((n, s) => n + s.minutes, 0),
    180,
  );
  assert.equal(
    slots.filter((s) => s.week === 1).reduce((n, s) => n + s.minutes, 0),
    120,
  );
  assert.deepEqual(
    slots.slice(0, 7).map((s) => s.day),
    [0, 1, 2, 3, 4, 5, 6],
  );
  assert.equal(slots.at(-1).week, 2);
  assert.ok(!slots.flatMap((s) => s.parts).some((p) => p.skill === "SQL"));
  assert.deepEqual(timetable(tasks, 2, []), []);
});
test("letter, challenge progress and timetable use bounded private workspace data", () => {
  for (const k of ["letter", "studyDays", "solved"]) assert.ok(privateKeys.includes(k));
  const ok = (data) => validTools(data, [], []);
  assert.ok(ok({ letter: "Example", studyDays: [1, 2], solved: [0, 5] }));
  for (const data of [
    { letter: "a".repeat(12001) },
    { studyDays: [-1] },
    { studyDays: [7] },
    { studyDays: [1, 1] },
    { solved: [6] },
    { solved: ["1"] },
  ])
    assert.equal(ok(data), false);
});
