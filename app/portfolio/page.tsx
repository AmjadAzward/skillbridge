"use client";

import { useLocalValue } from "@/lib/hooks";
import { useState } from "react";

import { Mail, MapPin, Download, Award, BookOpen, Briefcase } from "lucide-react";

export default function PortfolioPage() {
  const [skills, saveSkills] = useLocalValue(
    "portfolio.skills",
    "React, Next.js, Node.js, TypeScript, Tailwind CSS, PostgreSQL, Docker, AWS",
  );
  const [education, saveEducation] = useLocalValue("portfolio.education", "B.S. in Computer Science");
  const [projects, saveProjects] = useLocalValue("portfolio.projects", "SkillBridge AI, Crypto Tracker");
  const [certificates, saveCertificates] = useLocalValue(
    "portfolio.certificates",
    "Advanced Backend Systems, Frontend Architecture",
  );
  const [editing, setEditing] = useState(false);
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex flex-wrap gap-3 items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Professional Portfolio</h1>
          <p className="text-muted-foreground">
            Edit this sample locally. Export a copy using Print → Save as PDF.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 print:hidden">
          <button
            onClick={() => window.print()}
            className="glass px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-secondary transition-all"
          >
            <Download className="w-4 h-4" /> Export PDF
          </button>
          <button
            onClick={() => setEditing(!editing)}
            className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-primary/20 hover:opacity-90 transition-all"
          >
            {editing ? "Done" : "Edit portfolio"}
          </button>
        </div>
      </div>

      {editing && (
        <div className="grid gap-4 rounded-3xl border p-5 print:hidden">
          <p className="text-sm text-muted-foreground">
            Separate list items with commas. Changes save in this browser.
          </p>
          {(
            [
              ["Skills", skills, saveSkills],
              ["Certificates", certificates, saveCertificates],
              ["Featured projects", projects, saveProjects],
              ["Education", education, saveEducation],
            ] as const
          ).map(([label, value, save]) => (
            <label key={label} className="grid gap-2 font-medium">
              {label}
              <input
                className="min-w-0 rounded-lg border bg-background p-3 font-normal"
                value={value}
                onChange={(event) => save(event.target.value)}
              />
            </label>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="glass p-8 rounded-[40px] text-center">
            <div className="relative inline-block mb-6">
              <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-primary to-purple-600 p-1">
                <div className="w-full h-full rounded-full bg-white dark:bg-zinc-900 flex items-center justify-center text-4xl font-black">
                  AJ
                </div>
              </div>
            </div>
            <h2 className="text-2xl font-bold">Alex Johnson</h2>
            <p className="text-sm text-muted-foreground mb-6">Fullstack Developer & AI Enthusiast</p>

            <div className="mt-8 pt-8 border-t space-y-4 text-left">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="w-4 h-4" /> alex.j@university.edu
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" /> San Francisco, CA
              </div>
            </div>
          </div>

          <div className="glass p-8 rounded-[40px]">
            <div className="flex flex-wrap gap-3 items-center justify-between mb-6">
              <h3 className="font-bold">Skills</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.split(",").map(
                (skill, i) =>
                  skill.trim() && (
                    <span key={i} className="rounded-full bg-secondary px-3 py-1.5 text-xs font-medium">
                      {skill.trim()}
                    </span>
                  ),
              )}
            </div>
          </div>
        </div>
        <div className="space-y-6 lg:col-span-2">
          {[
            { title: "Certificates", icon: Award, items: certificates.split(",") },
            { title: "Featured Projects", icon: Briefcase, items: projects.split(",") },
            { title: "Education", icon: BookOpen, items: [education] },
          ].map(({ title, icon: Icon, items }) => (
            <section key={title} className="glass rounded-3xl p-8">
              <h2 className="mb-6 flex items-center gap-2 text-xl font-bold">
                <Icon className="text-primary" />
                {title}
              </h2>
              <ul className="grid gap-3">
                {items.map(
                  (item, i) =>
                    item.trim() && (
                      <li key={i} className="rounded-xl bg-secondary/50 p-4">
                        {item.trim()}
                      </li>
                    ),
                )}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
