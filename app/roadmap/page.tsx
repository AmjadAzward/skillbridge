"use client";

import { 
  Play, 
  BookOpen, 
  Code, 
  Video, 
  CheckCircle2, 
  Clock,
  ArrowLeft,
  ChevronRight,
  Star
} from "lucide-react";
import { cn } from "@/lib/utils";

const roadmapData = [
  {
    title: "Phase 1: Advanced Javascript & Design Patterns",
    duration: "2 Weeks",
    status: "completed",
    steps: [
      { type: "video", title: "Asynchronous JS Deep Dive", duration: "45m", completed: true },
      { type: "course", title: "JS Design Patterns for Scale", duration: "4h", completed: true },
      { type: "project", title: "Build a Custom State Manager", duration: "10h", completed: true },
    ]
  },
  {
    title: "Phase 2: Modern Backend Architectures",
    duration: "3 Weeks",
    status: "current",
    steps: [
      { type: "video", title: "Microservices vs Monoliths", duration: "30m", completed: true },
      { type: "course", title: "Distributed Systems with Node.js", duration: "6h", completed: false },
      { type: "project", title: "Event-Driven Order System", duration: "15h", completed: false },
    ]
  },
  {
    title: "Phase 3: Cloud Infrastructure & DevOps",
    duration: "2 Weeks",
    status: "locked",
    steps: [
      { type: "course", title: "Docker & Kubernetes Mastery", duration: "8h", completed: false },
      { type: "project", title: "CI/CD Pipeline for Scale", duration: "12h", completed: false },
    ]
  }
];

export default function RoadmapPage() {
  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-primary/10 p-10 rounded-[40px] border border-primary/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px] -mr-32 -mt-32"></div>
        <div className="relative">
          <button className="flex items-center gap-2 text-primary font-bold text-sm mb-4 hover:gap-3 transition-all">
            <ArrowLeft className="w-4 h-4" /> Back to Recommendations
          </button>
          <h1 className="text-4xl font-extrabold mb-4">Senior Backend Developer Path</h1>
          <div className="flex flex-wrap gap-4 text-sm font-medium">
            <span className="flex items-center gap-2 bg-white/50 dark:bg-black/20 px-4 py-2 rounded-full border">
              <Clock className="w-4 h-4" /> 7 Weeks Total
            </span>
            <span className="flex items-center gap-2 bg-white/50 dark:bg-black/20 px-4 py-2 rounded-full border">
              <BookOpen className="w-4 h-4" /> 12 Modules
            </span>
            <span className="flex items-center gap-2 bg-white/50 dark:bg-black/20 px-4 py-2 rounded-full border">
              <Star className="w-4 h-4" /> Certificate Included
            </span>
          </div>
        </div>
        <div className="relative">
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl shadow-2xl text-center min-w-[200px]">
            <p className="text-sm text-muted-foreground mb-1">Your Progress</p>
            <p className="text-4xl font-black text-primary">35%</p>
            <div className="w-full bg-secondary rounded-full h-2 mt-4">
              <div className="bg-primary h-2 rounded-full w-[35%]"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative pl-8 space-y-12 before:absolute before:left-0 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-primary before:via-secondary before:to-muted">
        {roadmapData.map((phase, phaseIdx) => (
          <div key={phaseIdx} className="relative">
            <div className={cn(
              "absolute -left-10 w-4 h-4 rounded-full border-4 border-background z-10",
              phase.status === "completed" ? "bg-green-500" : 
              phase.status === "current" ? "bg-primary animate-pulse" : "bg-muted"
            )}></div>
            
            <div className={cn(
              "glass p-8 rounded-3xl transition-all",
              phase.status === "locked" ? "opacity-50 grayscale" : "hover:border-primary/30"
            )}>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                  <h3 className="text-2xl font-bold mb-1">{phase.title}</h3>
                  <p className="text-sm text-muted-foreground font-medium">{phase.duration}</p>
                </div>
                {phase.status === "completed" && (
                  <span className="bg-green-500/10 text-green-600 px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" /> Phase Completed
                  </span>
                )}
                {phase.status === "current" && (
                  <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-2">
                    <Clock className="w-4 h-4" /> In Progress
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {phase.steps.map((step, stepIdx) => (
                  <div key={stepIdx} className="bg-secondary/20 p-5 rounded-2xl border border-border/50 group cursor-pointer hover:bg-secondary/40 transition-all">
                    <div className="flex items-center justify-between mb-4">
                      <div className="bg-white dark:bg-zinc-800 p-2 rounded-xl shadow-sm">
                        {step.type === "video" ? <Video className="w-5 h-5 text-blue-500" /> : 
                         step.type === "course" ? <BookOpen className="w-5 h-5 text-purple-500" /> : 
                         <Code className="w-5 h-5 text-orange-500" />}
                      </div>
                      {step.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      ) : (
                        <Play className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                      )}
                    </div>
                    <h4 className="font-bold text-sm mb-2 group-hover:text-primary transition-colors">{step.title}</h4>
                    <p className="text-xs text-muted-foreground flex items-center gap-2 uppercase font-bold tracking-wider">
                      {step.type} • {step.duration}
                    </p>
                  </div>
                ))}
              </div>
              
              {phase.status === "current" && (
                <button className="mt-8 bg-primary text-white px-8 py-3 rounded-xl font-bold hover:scale-105 transition-all shadow-lg shadow-primary/20 flex items-center gap-2">
                  Continue Learning <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
