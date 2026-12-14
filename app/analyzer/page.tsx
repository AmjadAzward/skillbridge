"use client";
import Link from "next/link";

import { useState } from "react";
import { Upload, BrainCircuit, CheckCircle2, AlertCircle, ArrowRight, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AnalyzerPage() {
  const [isUploading, setIsUploading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<null | {
    score: number;
    readiness: string;
    matchedSkills: string[];
    missingSkills: { name: string; importance: string; resources: string }[];
    recommendation: string;
  }>(null);

  const handleUpload = () => {
    setIsUploading(true);
    // Simulate upload
    setTimeout(() => {
      setIsUploading(false);
      setIsAnalyzing(true);
      // Simulate AI analysis
      setTimeout(() => {
        setIsAnalyzing(false);
        setResult({
          score: 68,
          readiness: "Intermediate",
          matchedSkills: ["React", "JavaScript", "Tailwind CSS", "Node.js", "Git"],
          missingSkills: [
            { name: "System Design", importance: "High", resources: "5 courses available" },
            { name: "Docker/Kubernetes", importance: "Medium", resources: "3 workshops available" },
            { name: "Redis Caching", importance: "Low", resources: "2 tutorials available" },
          ],
          recommendation:
            "Focus on distributed systems and containerization to unlock Senior Role opportunities.",
        });
      }, 2000);
    }, 1500);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">AI Resume Skill-Gap Analyzer</h1>
        <p className="text-muted-foreground text-lg">
          Click below to explore a sample industry-readiness report.
        </p>
      </div>

      {!result && !isAnalyzing && !isUploading && (
        <button
          type="button"
          onClick={handleUpload}
          className="w-full border-2 border-dashed border-primary/30 rounded-[40px] p-5 md:p-20 flex flex-col items-center justify-center bg-primary/5 hover:bg-primary/10 transition-all cursor-pointer group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl shadow-xl mb-6 group-hover:scale-110 transition-transform relative">
            <Upload className="w-12 h-12 text-primary" />
          </div>
          <h3 className="text-2xl font-bold mb-2">Run sample analysis</h3>
          <p className="text-muted-foreground mb-8">No file required</p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="flex items-center gap-2 text-xs font-medium bg-secondary px-3 py-1.5 rounded-full">
              <ShieldCheck className="w-3 h-3" /> Secure & Private
            </span>
            <span className="flex items-center gap-2 text-xs font-medium bg-secondary px-3 py-1.5 rounded-full">
              <BrainCircuit className="w-3 h-3" /> Demo report
            </span>
          </div>
        </button>
      )}

      {(isUploading || isAnalyzing) && (
        <div className="glass p-5 md:p-20 rounded-[40px] flex flex-col items-center justify-center text-center">
          <div className="w-24 h-24 relative mb-8">
            <div className="absolute inset-0 border-4 border-primary/20 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              {isUploading ? (
                <Upload className="w-8 h-8 text-primary" />
              ) : (
                <BrainCircuit className="w-8 h-8 text-primary" />
              )}
            </div>
          </div>
          <h3 className="text-2xl font-bold mb-2">
            {isUploading ? "Loading sample..." : "Preparing report..."}
          </h3>
          <p className="text-muted-foreground">
            Extracting experience and matching against 10,000+ job requirements.
          </p>
        </div>
      )}

      {result && (
        <div className="space-y-8 animate-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass p-8 rounded-3xl text-center md:col-span-1">
              <p className="text-sm font-medium text-muted-foreground mb-4">Overall Score</p>
              <div className="relative inline-flex items-center justify-center">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    className="text-secondary"
                    strokeWidth="8"
                    stroke="currentColor"
                    fill="transparent"
                    r="58"
                    cx="64"
                    cy="64"
                  />
                  <circle
                    className="text-primary"
                    strokeWidth="8"
                    strokeDasharray={364}
                    strokeDashoffset={364 - (364 * result.score) / 100}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="58"
                    cx="64"
                    cy="64"
                  />
                </svg>
                <span className="absolute text-3xl font-bold">{result.score}%</span>
              </div>
              <p className="mt-4 text-sm font-bold text-green-500">{result.readiness} Level</p>
            </div>

            <div className="glass p-8 rounded-3xl md:col-span-2">
              <h3 className="text-xl font-bold mb-4">AI Recommendations</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">{result.recommendation}</p>
              <div className="flex flex-wrap gap-2">
                {result.matchedSkills.map((skill: string) => (
                  <span
                    key={skill}
                    className="bg-green-500/10 text-green-600 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3 h-3" /> {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="glass p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-500" />
              Identified Skill Gaps
            </h3>
            <div className="space-y-4">
              {result.missingSkills.map((skill, i) => (
                <div
                  key={i}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-secondary/30 rounded-2xl border border-border/50 group hover:border-primary/30 transition-all"
                >
                  <div className="mb-4 sm:mb-0">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-bold">{skill.name}</span>
                      <span
                        className={cn(
                          "text-[10px] px-2 py-0.5 rounded-full font-bold",
                          skill.importance === "High"
                            ? "bg-red-100 text-red-600"
                            : "bg-amber-100 text-amber-600",
                        )}
                      >
                        {skill.importance} Priority
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">{skill.resources}</p>
                  </div>
                  <Link
                    href="/roadmap"
                    className="flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all"
                  >
                    View Roadmap <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => setResult(null)}
              className="text-muted-foreground text-sm hover:text-foreground transition-colors"
            >
              Reset sample
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
