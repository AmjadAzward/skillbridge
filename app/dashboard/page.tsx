"use client";

import Link from "next/link";
import { useState } from "react";

import { Briefcase, CheckCircle2, Clock, Star, ArrowUpRight, TrendingUp, FileText } from "lucide-react";
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

const stats = [
  { label: "Skill Score", value: "72%", icon: TrendingUp, color: "text-blue-600", bg: "bg-blue-100" },
  {
    label: "Projects Completed",
    value: "12",
    icon: CheckCircle2,
    color: "text-green-600",
    bg: "bg-green-100",
  },
  { label: "Ongoing Roadmaps", value: "3", icon: Clock, color: "text-purple-600", bg: "bg-purple-100" },
  { label: "Mentor Rating", value: "4.8", icon: Star, color: "text-yellow-600", bg: "bg-yellow-100" },
];

const chartData = [
  { name: "Jan", skills: 45, projects: 2 },
  { name: "Feb", skills: 52, projects: 4 },
  { name: "Mar", skills: 48, projects: 3 },
  { name: "Apr", skills: 61, projects: 7 },
  { name: "May", skills: 72, projects: 12 },
];

export default function DashboardPage() {
  const [months, setMonths] = useState(5);
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Welcome back, Alex!</h1>
        <p className="text-muted-foreground">
          Here&apos;s your career progress and personalized recommendations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass p-6 rounded-3xl hover:translate-y-[-4px] transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.bg} ${stat.color} p-3 rounded-2xl`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded-full">
                +12%
              </span>
            </div>
            <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
            <p className="text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 glass p-8 rounded-3xl">
          <div className="flex items-center flex-wrap gap-2 justify-between mb-8">
            <h3 className="text-xl font-bold">Skill Growth & Activity</h3>
            <select
              aria-label="Chart period"
              value={months}
              onChange={(e) => setMonths(Number(e.target.value))}
              className="bg-secondary/50 border-none rounded-lg text-sm px-3 py-1 outline-none"
            >
              <option value="5">Jan – May</option>
              <option value="3">Mar – May</option>
            </select>
          </div>
          <div className="h-[300px] w-full min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 600, height: 300 }}>
              <AreaChart data={chartData.slice(-months)}>
                <defs>
                  <linearGradient id="colorSkills" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "16px",
                    border: "none",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="skills"
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorSkills)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass p-8 rounded-3xl">
          <h3 className="text-xl font-bold mb-6">Resume Analysis</h3>
          <div className="space-y-6">
            <div className="bg-primary/5 p-4 rounded-2xl border border-primary/10">
              <div className="flex items-center gap-3 mb-2">
                <FileText className="w-5 h-5 text-primary" />
                <span className="font-semibold text-sm">Resume_Final_v2.pdf</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-primary h-2 rounded-full w-[72%]"></div>
              </div>
              <p className="text-[10px] text-muted-foreground mt-2 text-right">Last updated 2 days ago</p>
            </div>

            <div>
              <p className="text-sm font-semibold mb-4">Top Missing Skills</p>
              <div className="space-y-3">
                {[
                  { name: "System Design", level: 40 },
                  { name: "Cloud Deployment", level: 25 },
                  { name: "Unit Testing", level: 55 },
                ].map((skill, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-xs mb-1">
                      <span>{skill.name}</span>
                      <span className="text-muted-foreground">{skill.level}% gap</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-1.5">
                      <div
                        className="bg-purple-500 h-1.5 rounded-full"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="/analyzer"
              className="w-full py-3 bg-secondary hover:bg-secondary/80 rounded-2xl text-sm font-bold transition-all flex items-center justify-center gap-2 mt-4"
            >
              Open Analyzer <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="glass p-8 rounded-3xl">
        <div className="flex items-center flex-wrap gap-2 justify-between mb-8">
          <h3 className="text-xl font-bold">Recommended Projects</h3>
          <Link href="/projects" className="text-primary text-sm font-bold hover:underline">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {[
            {
              title: "E-Commerce Microservices",
              category: "Backend",
              complexity: "Advanced",
              time: "4 weeks",
            },
            { title: "FinTech Dashboard UI", category: "UI/UX", complexity: "Intermediate", time: "2 weeks" },
            { title: "Real-time AI Chatbot", category: "AI/ML", complexity: "Intermediate", time: "2 weeks" },
          ].map((project, i) => (
            <Link
              href={["/projects#project-1", "/projects#project-3", "/projects#project-2"][i]}
              key={i}
              className="bg-secondary/30 border border-border/50 p-6 rounded-2xl hover:border-primary/30 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary px-2 py-1 rounded-md">
                  {project.category}
                </span>
                <span className="text-[10px] font-medium text-muted-foreground">{project.time}</span>
              </div>
              <h4 className="font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h4>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Briefcase className="w-3 h-3" /> {project.complexity}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
