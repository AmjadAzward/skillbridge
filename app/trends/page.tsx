"use client";

import { useState } from "react";
import Link from "next/link";

const samples = {
  Frontend: { TypeScript: 78, React: 72, CSS: 65, Testing: 44 },
  Backend: { SQL: 82, Docker: 69, "Node.js": 58, Redis: 32 },
  Mobile: { Kotlin: 61, Swift: 57, "React Native": 39, Flutter: 35 },
};

export default function TrendsPage() {
  const [role, setRole] = useState<keyof typeof samples>("Frontend");
  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-3xl font-bold">Market Trends</h1>
      <p className="text-muted-foreground">
        Compare how often skills appear in fictional job postings. These figures illustrate the demo.
      </p>
      <div className="flex flex-wrap gap-2">
        {(Object.keys(samples) as (keyof typeof samples)[]).map((key) => (
          <button
            key={key}
            onClick={() => setRole(key)}
            aria-pressed={role === key}
            className="rounded-full border px-4 py-2 text-sm aria-pressed:bg-primary aria-pressed:text-white"
          >
            {key}
          </button>
        ))}
      </div>
      <section className="space-y-6 rounded-3xl border p-6" aria-live="polite">
        <h2 className="text-xl font-bold">{role} skills</h2>
        {Object.entries(samples[role]).map(([skill, value]) => (
          <div key={skill}>
            <p className="flex justify-between font-medium">
              {skill}
              <span>{value}%</span>
            </p>
            <div className="mt-2 h-3 rounded-full bg-secondary">
              <div className="h-full rounded-full bg-primary" style={{ width: value + "%" }} />
            </div>
          </div>
        ))}
      </section>
      <Link className="inline-block font-semibold text-primary" href="/projects">
        Browse practice projects →
      </Link>
    </div>
  );
}
