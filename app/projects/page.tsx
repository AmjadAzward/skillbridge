"use client";
import { T, useLanguage } from "@/components/language";
import { usePlan } from "@/components/plan";
import { useState } from "react";

import { Search, ChevronDown, Code2, Cpu, Globe, Smartphone, Star } from "lucide-react";

const projects = [
  {
    id: 7,
    title: "Accessible task board",
    description:
      "Create and filter tasks with keyboard controls. Include undo, an empty state and a mobile layout.",
    category: "Frontend",
    difficulty: "Beginner",
    duration: "1 week",
    tags: ["React", "JavaScript", "CSS", "Accessibility", "HTML"],
    color: "bg-violet-500",
  },
  {
    id: 8,
    title: "Order history report",
    description:
      "Generate a month of fictional orders. Find your busiest day, check for duplicates and chart a weekly trend.",
    category: "Data",
    difficulty: "Beginner",
    duration: "1 week",
    tags: ["SQL", "Excel", "Python", "Pandas", "Power BI"],
    color: "bg-teal-500",
  },
  {
    id: 9,
    title: "Booking prototype",
    description:
      "Design a three-screen booking flow. Test it with two volunteers and document one change based on their feedback.",
    category: "UI/UX",
    difficulty: "Beginner",
    duration: "1 week",
    tags: ["Figma", "Prototyping", "User research"],
    color: "bg-pink-500",
  },
  {
    id: 10,
    title: "Offline reading list",
    description:
      "Save article titles and URLs on a phone. Support editing and show the saved list after restarting offline.",
    category: "Mobile",
    difficulty: "Beginner",
    duration: "1 week",
    tags: ["React Native", "TypeScript", "Testing"],
    color: "bg-emerald-500",
  },
  {
    id: 1,
    title: "E-Commerce Microservices",
    description:
      "Design and implement a scalable backend using Node.js, Docker, and Redis for a high-traffic store.",
    category: "Backend",
    difficulty: "Advanced",
    duration: "4 weeks",
    tags: ["Node.js", "Docker", "Redis"],
    color: "bg-blue-500",
  },
  {
    id: 2,
    title: "Real-time AI Chatbot",
    description: "Integrate OpenAI API with a React frontend to create a context-aware career assistant.",
    category: "AI/ML",
    difficulty: "Intermediate",
    duration: "2 weeks",
    tags: ["React", "OpenAI", "Next.js"],
    color: "bg-purple-500",
  },
  {
    id: 3,
    title: "FinTech Dashboard UI",
    description: "Build a pixel-perfect, responsive financial dashboard with complex data visualizations.",
    category: "UI/UX",
    difficulty: "Intermediate",
    duration: "2 weeks",
    tags: ["Tailwind CSS", "Framer Motion", "Recharts"],
    color: "bg-pink-500",
  },
  {
    id: 4,
    title: "Community events calendar",
    description: "Build a searchable event calendar. Support recurring events, time zones and cancellations.",
    category: "Web",
    difficulty: "Advanced",
    duration: "3 weeks",
    tags: ["Java", "REST APIs", "SQL"],
    color: "bg-amber-500",
  },
  {
    id: 5,
    title: "Multi-tenant SaaS Boilerplate",
    description: "Create a scalable SaaS foundation with subscription management and database sharding.",
    category: "Fullstack",
    difficulty: "Expert",
    duration: "6 weeks",
    tags: ["Next.js", "Prisma", "Stripe"],
    color: "bg-indigo-500",
  },
  {
    id: 6,
    title: "Fitness Tracking App",
    description: "A cross-platform mobile app for tracking workouts and nutritional intake using Flutter.",
    category: "Mobile",
    difficulty: "Beginner",
    duration: "3 weeks",
    tags: ["Flutter", "Firebase", "Dart"],
    color: "bg-green-500",
  },
];

export default function ProjectsPage() {
  const { t } = useLanguage();
  const [plan] = usePlan();
  const match = (project: (typeof projects)[number]) =>
    plan?.targets.filter((skill) => project.tags.includes(skill)).length ?? 0;
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const results = projects
    .filter(
      (project) =>
        (!difficulty || project.difficulty === difficulty) &&
        [
          t(project.title),
          t(project.description),
          project.title,
          project.category,
          project.description,
          ...project.tags,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    )
    .sort((a, b) => match(b) - match(a));
  return (
    <div className="space-y-8">
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
        <div>
          <h1 className="heading mb-2">
            <T v={"Practice projects"} />
          </h1>
          <p className="text-muted-foreground">
            {t(
              plan
                ? "Projects matching more of your target skills appear first."
                : "Choose a brief and build a project for your portfolio.",
            )}
          </p>
        </div>
        <div className="grid gap-2 sm:flex sm:items-center sm:gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="search"
              aria-label={t("Search projects")}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("Search projects...")}
              className="bg-secondary/50 border border-border/50 rounded-xl pl-10 pr-4 min-h-11 py-2 text-base sm:text-sm outline-none w-full sm:w-56 focus:border-primary/50 transition-all"
            />
          </div>
          <select
            aria-label={t("Difficulty")}
            value={difficulty}
            onChange={(event) => setDifficulty(event.target.value)}
            className="min-h-11 rounded-xl border bg-background p-2 text-base sm:text-sm"
          >
            <option value="">{t("All levels")}</option>
            {Array.from(new Set(projects.map((p) => p.difficulty))).map((level) => (
              <option value={level} key={level}>
                {t(level)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {!results.length && <p role="status">{t("No matching projects. Try another skill or difficulty.")}</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {results.map((project) => (
          <div
            id={`project-${project.id}`}
            key={project.id}
            className="scroll-mt-24 target:ring-2 target:ring-primary glass p-8 rounded-[32px] group hover:translate-y-[-8px] transition-all duration-300 relative overflow-hidden"
          >
            <div className={`absolute top-0 left-0 w-full h-1 ${project.color}`}></div>

            <div className="flex items-center justify-between mb-6">
              <div className="bg-secondary p-3 rounded-2xl group-hover:scale-110 transition-transform">
                {project.category === "Backend" && <Cpu className="w-6 h-6 text-blue-500" />}
                {["AI/ML", "Frontend", "Data"].includes(project.category) && (
                  <Code2 className="w-6 h-6 text-purple-500" />
                )}
                {project.category === "UI/UX" && <Star className="w-6 h-6 text-pink-500" />}
                {project.category === "Web" && <Globe className="w-6 h-6 text-amber-500" />}
                {project.category === "Fullstack" && <Globe className="w-6 h-6 text-indigo-500" />}
                {project.category === "Mobile" && <Smartphone className="w-6 h-6 text-green-500" />}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest bg-secondary px-3 py-1.5 rounded-full border">
                {t(project.difficulty)}
              </span>
            </div>

            <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
              {t(project.title)}
            </h3>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{t(project.description)}</p>

            <div className="flex flex-wrap gap-2 mb-8">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-semibold bg-primary/5 text-primary px-2 py-1 rounded-md"
                >
                  {t(tag)}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between flex-wrap gap-2 border-t pt-6">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  {match(project) ? match(project) + " " + t("target skills") : t(project.category)}
                </div>
                <div className="text-xs font-medium text-muted-foreground">{t(project.duration)}</div>
              </div>
              <details className="w-full">
                <summary className="flex cursor-pointer items-center justify-between text-sm font-bold text-primary">
                  {t("Project brief")} <ChevronDown size={16} />
                </summary>
                <p className="mt-3 text-sm">
                  {t(
                    "Build a working prototype. Include setup instructions, a demo of the main workflow and one test case.",
                  )}{" "}
                  {project.tags.map(t).join(", ")}
                </p>
              </details>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
