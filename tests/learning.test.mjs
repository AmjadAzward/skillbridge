import test from "node:test";
import assert from "node:assert/strict";
import { calendar, newApplication } from "../lib/tools.ts";
import { catalog, tips, detect } from "../lib/career.ts";
import { questions } from "../lib/questions.ts";
import { evidence } from "../lib/ats.ts";
import translations from "../lib/learning.json" with { type: "json" };
test("Every exercise, tip, quiz question and explanation has Sinhala and Tamil text", () => {
  const texts = [
    ...Object.values(catalog).map((v) => v[1]),
    ...Object.values(tips),
    ...Object.values(questions)
      .flat()
      .flatMap((q) => [q[1], q[4], ...q[2].filter((a) => a.includes(" ") && !a.includes("JOIN"))]),
  ];
  for (const text of texts) {
    const pair = translations[text.trim()];
    assert.ok(pair, text);
    assert.match(pair[0], /\p{Script=Sinhala}/u, text);
    assert.match(pair[1], /\p{Script=Tamil}/u, text);
  }
});
test("calendar has private local alerts, skips closed and stale dates and escapes text", () => {
  const a = {
    ...newApplication("අ".repeat(80) + "\r\nBEGIN:VEVENT", "Developer, Web"),
    deadline: "2027-04-01",
    followUp: "2027-05-02",
    notes: "private note",
  };
  const now = new Date(2027, 2, 10);
  const ics = calendar([a], now);
  assert.equal(ics.match(/^BEGIN:VEVENT/gm).length, 2);
  assert.equal(ics.match(/^BEGIN:VALARM/gm).length, 4);
  assert.match(ics, /DTSTART:20270401T090000/);
  assert.match(ics, /TRIGGER:-P1D/);
  assert.ok(!ics.includes(a.notes));
  assert.ok(ics.split("\r\n").every((s) => Buffer.byteLength(s) <= 75));
  assert.doesNotMatch(calendar([{ ...a, stage: "Rejected" }], now), /VEVENT/);
  assert.doesNotMatch(calendar([a], new Date(2027, 6, 1)), /VEVENT/);
});
test("résumé examples distinguish applied skills from keyword lists and gaps", () => {
  const results = evidence(
    "Skills: React, SQL\nBuilt a React dashboard.",
    ["SQL", "React", "Python"],
    detect,
  );
  assert.equal(results[0].found, true);
  assert.equal(results[0].example, undefined);
  assert.equal(results[1].example, "Built a React dashboard.");
  assert.equal(results[2].found, false);
});
