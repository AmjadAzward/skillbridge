import { T, Language } from "@/components/language";
import { ToolLinks } from "@/components/tool-links";
import Link from "next/link";
import { BrainCircuit, ArrowRight, Zap, Target, BarChart3 } from "lucide-react";

export default function LandingPage() {
  return (
    <>
      <section className="[overflow-wrap:anywhere] px-4 md:px-8 pt-10 pb-14 sm:pt-16 lg:pt-20 lg:pb-32 max-w-7xl mx-auto text-center relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>

        <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
          <Language />
          <div className="inline-flex items-center gap-2 bg-secondary/50 px-4 py-2 rounded-full border animate-in">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-xs min-[390px]:text-sm font-medium">
              <T v={"Start as a guest or sync across devices"} />
            </span>
          </div>
        </div>

        <h1
          className="text-[clamp(2rem,9vw,2.6rem)] text-balance sm:text-5xl xl:text-7xl font-extrabold tracking-tight mb-5 sm:mb-8 leading-[1.1] animate-in"
          style={{ animationDelay: "0.1s" }}
        >
          <T v={"Turn a job description into"} /> <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-600 to-indigo-600">
            <T v={"a weekly learning plan"} />
          </span>
        </h1>

        <p
          className="text-base sm:text-xl text-balance text-muted-foreground max-w-3xl mx-auto mb-7 sm:mb-10 leading-relaxed animate-in"
          style={{ animationDelay: "0.2s" }}
        >
          <T v={"Pick a role, check the skills you already have and get exercises that fit your week."} />
        </p>

        <div
          className="flex flex-col sm:flex-row sm:flex-wrap mx-auto max-w-sm sm:max-w-none items-stretch justify-center gap-3 animate-in"
          style={{ animationDelay: "0.3s" }}
        >
          <Link
            href="/analyzer"
            className="bg-primary text-white px-4 sm:px-8 py-4 rounded-2xl text-base sm:text-lg font-bold hover:scale-105 transition-all shadow-xl shadow-primary/30 flex items-center justify-center gap-2 group"
          >
            <T v={"Build my plan"} />
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link className="secondary-action" href="/profile">
            <T v={"Guided setup"} />
          </Link>
          <Link
            href="/trends"
            className="border hover:border-primary/40 px-4 sm:px-8 py-4 rounded-2xl text-base sm:text-lg font-bold hover:bg-secondary/50 transition-all"
          >
            <T v={"Explore remote jobs"} />
          </Link>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-12">
        <ToolLinks />
      </div>
      <section id="features" className="scroll-mt-16 px-4 sm:px-8 py-12 md:py-24 lg:py-32 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-7 sm:mb-16">
            <h2 className="text-2xl text-balance sm:text-4xl font-bold mb-4">
              <T v={"From a job posting to a portfolio"} />
            </h2>
            <p className="text-muted-foreground text-lg">
              <T v={"Choose your goal, practice a skill and keep evidence of your work."} />
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4 lg:gap-8">
            {[
              {
                icon: BrainCircuit,
                title: "Skill Gap Analysis",
                description:
                  "Read a PDF résumé or paste text to find matching skills. Review the suggestions yourself.",
              },
              {
                icon: Target,
                title: "Skill Roadmaps",
                description: "Set your weekly hours and track exercises for the skills you want to learn.",
              },
              {
                icon: BarChart3,
                title: "Remote jobs",
                description: "See openings ranked by your skills and compare job descriptions side by side.",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="glass p-5 lg:p-8 rounded-3xl hover:border-primary/50 transition-all group"
              >
                <div className="bg-primary/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">
                  <T v={feature.title} />
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  <T v={feature.description} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="how-it-works" className="scroll-mt-16 mx-auto max-w-7xl px-4 sm:px-8 py-12 md:py-24">
        <h2 className="mb-12 text-center text-2xl text-balance sm:text-4xl font-bold">
          <T v={"How it works"} />
        </h2>
        <div className="grid gap-4 lg:gap-8 md:grid-cols-3">
          {[
            [
              "/analyzer",
              "Choose a target role",
              "Select skills manually or paste text to help identify them. Guest selections stay in your browser.",
            ],
            [
              "/roadmap",
              "Work through your plan",
              "Open a weekly exercise, record what you built and mark it complete.",
            ],
            [
              "/projects",
              "Choose a project",
              "Compare project briefs by difficulty, duration and tools. Pick one that uses the skill you want to practice.",
            ],
          ].map(([href, title, detail], index) => (
            <Link
              key={href}
              href={href}
              className="group rounded-3xl border p-8 transition-colors hover:border-primary"
            >
              <span className="font-bold text-primary">
                <T v={"Step"} /> {index + 1}
              </span>
              <h3 className="my-4 text-xl font-bold">
                <T v={title} />
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                <T v={detail} />
              </p>
              <ArrowRight
                aria-hidden="true"
                className="mt-6 text-primary transition-transform group-hover:translate-x-1"
              />
            </Link>
          ))}
        </div>
      </section>

      <section id="resources" className="scroll-mt-16 bg-secondary/30 py-12 md:py-20 px-5">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-8">
            <T v={"Learning resources"} />
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            <Link className="panel hover:border-primary" href="/roadmap">
              <h3 className="text-xl font-bold">
                <T v={"Study by skill"} />
              </h3>
              <p className="hint mt-3">
                <T v={"Open the guide for each exercise on your roadmap."} />
              </p>
            </Link>
            <Link className="panel hover:border-primary" href="/mentors">
              <h3 className="text-xl font-bold">
                <T v={"Practice an interview"} />
              </h3>
              <p className="hint mt-3">
                <T v={"Answer questions about your projects and review your reasoning."} />
              </p>
            </Link>
            <Link className="panel hover:border-primary" href="/portfolio">
              <h3 className="text-xl font-bold">
                <T v={"Publish your work"} />
              </h3>
              <p className="hint mt-3">
                <T v={"Build a portfolio, print a PDF or share a public link."} />
              </p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
