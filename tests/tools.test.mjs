import test from "node:test";
import assert from "node:assert/strict";
import { roles, skills } from "../lib/career.ts";
import { questions } from "../lib/questions.ts";
import { day, isDay, validTools, weeklyActivity, webLink } from "../lib/tools.ts";

test("each role has five explained questions with valid skill links", () => {
  for (const role of roles) {
    const quiz = questions[role];
    assert.equal(quiz.length, 5);
    for (const [skill, question, options, answer, explanation] of quiz) {
      assert.ok(skills.includes(skill));
      assert.ok(question && options[answer] && explanation);
      assert.equal(new Set(options).size, 3);
    }
  }
});
test("activity weeks begin on local Monday and span the new year", () => {
  const weeks = weeklyActivity(
    ["2025-12-28", "2025-12-29", "2026-01-04", "2026-01-05"],
    new Date(2026, 0, 5),
  );
  assert.equal(weeks.length, 6);
  assert.deepEqual(weeks.slice(-3), [
    { from: "2025-12-22", count: 1 },
    { from: "2025-12-29", count: 2 },
    { from: "2026-01-05", count: 1 },
  ]);
  assert.equal(day(new Date(2026, 0, 5, 23, 59)), "2026-01-05");
  assert.equal(isDay("2026-02-29"), false);
});
test("workspace accepts previous data and rejects malformed tool records", () => {
  const valid = (data) => validTools(data, skills, roles);
  assert.ok(valid({}));
  const job = {
    id: "job1",
    company: "Example",
    title: "Designer",
    stage: "Applied",
    followUp: "",
    notes: "",
    updated: "2026-12-01",
    url: "https://example.org/job",
  };
  const attempt = { role: roles[0], score: 4, date: "2026-12-01", missed: ["HTML"] };
  assert.ok(
    valid({
      applications: [job],
      attempts: [attempt],
      resume: { name: "Test" },
      completedOn: { CSS: "2026-12-01" },
    }),
  );
  assert.equal(valid({ applications: [job, job] }), false);
  assert.equal(valid({ applications: [{ ...job, stage: "Unknown" }] }), false);
  assert.equal(valid({ attempts: [{ ...attempt, score: 5 }] }), false);
  assert.equal(valid({ completedOn: { CSS: "2026-09-31" } }), false);
  assert.equal(valid({ resume: { name: "a".repeat(5001) } }), false);
  assert.equal(webLink("file:///tmp/resume.pdf"), false);
});
