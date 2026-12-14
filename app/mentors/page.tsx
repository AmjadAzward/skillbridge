"use client";

import { useState } from "react";

const mentors = [
  [
    "Maya Silva",
    "Frontend",
    "React and accessible interfaces",
    "Bring a component and walk through how someone uses it with a keyboard.",
  ],
  [
    "Ravi Fernando",
    "Backend",
    "Node.js and databases",
    "Sketch how an order moves through your API. Identify what happens when a request is repeated.",
  ],
  [
    "Nina Lee",
    "Design",
    "Product design and portfolios",
    "Choose a project and show how user feedback changed one design decision.",
  ],
];

export default function MentorsPage() {
  const [topic, setTopic] = useState("All");
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Mentors</h1>
      <p className="text-muted-foreground">
        Explore sample mentor profiles and practice prompts. Live sessions are unavailable in this demo.
      </p>
      <div className="flex flex-wrap gap-2">
        {["All", ...mentors.map((m) => m[1])].map((area) => (
          <button
            key={area}
            aria-pressed={topic === area}
            onClick={() => setTopic(area)}
            className="rounded-full border px-4 py-2 text-sm aria-pressed:bg-primary aria-pressed:text-white"
          >
            {area}
          </button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {mentors
          .filter((m) => topic === "All" || m[1] === topic)
          .map(([name, area, skills, prompt]) => (
            <article key={name} className="rounded-3xl border p-6">
              <span className="font-semibold text-primary">{area}</span>
              <h2 className="mt-4 text-xl font-bold">{name}</h2>
              <p className="my-3 text-muted-foreground">{skills}</p>
              <details className="border-t pt-4">
                <summary className="cursor-pointer font-medium">Practice prompt</summary>
                <p className="mt-3">{prompt}</p>
              </details>
            </article>
          ))}
      </div>
    </div>
  );
}
