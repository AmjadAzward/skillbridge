import Link from "next/link";
import { BrainCircuit, ArrowRight, Zap, Target, BarChart3 } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="flex items-center justify-between flex-wrap gap-y-5 px-4 md:px-4 sm:px-8 py-6 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="hidden sm:block bg-primary p-2 rounded-xl">
            <BrainCircuit className="w-6 h-6 text-white" />
          </div>
          <span className="text-lg sm:text-2xl font-bold tracking-tight">SkillBridge</span>
        </div>
        <div className="flex order-last xl:order-none w-full xl:w-auto justify-center items-center gap-3 flex-wrap md:gap-8 text-sm font-medium">
          <a href="#features" className="hover:text-primary transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="hover:text-primary transition-colors">
            How it works
          </a>
          <a href="#testimonials" className="hover:text-primary transition-colors">
            Success Stories
          </a>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <Link
            href="/dashboard"
            className="bg-primary text-white px-2 md:px-6 py-2.5 rounded-full text-sm font-semibold hover:opacity-90 transition-all shadow-lg shadow-primary/20"
          >
            Open Demo
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="px-4 md:px-8 pt-20 pb-32 max-w-7xl mx-auto text-center relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>

          <div className="inline-flex items-center gap-2 bg-secondary/50 px-4 py-2 rounded-full border mb-8 animate-in">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Interactive career planning demo</span>
          </div>

          <h1
            className="text-4xl sm:text-5xl xl:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1] animate-in"
            style={{ animationDelay: "0.1s" }}
          >
            Bridge the Gap Between <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-600 to-indigo-600">
              Degree & Industry
            </span>
          </h1>

          <p
            className="text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed animate-in"
            style={{ animationDelay: "0.2s" }}
          >
            Explore a sample résumé report, follow a learning roadmap and find projects to practice new
            skills.
          </p>

          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in"
            style={{ animationDelay: "0.3s" }}
          >
            <Link
              href="/analyzer"
              className="bg-primary text-white px-4 sm:px-8 py-4 rounded-2xl text-base sm:text-lg font-bold hover:scale-105 transition-all shadow-xl shadow-primary/30 flex items-center gap-2 group"
            >
              Try Resume Analyzer
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/roadmap"
              className="glass px-4 sm:px-8 py-4 rounded-2xl text-base sm:text-lg font-bold hover:bg-secondary/50 transition-all"
            >
              View Sample Roadmap
            </Link>
          </div>
        </section>

        {/* Feature Section */}
        <section id="features" className="px-4 sm:px-8 py-32 bg-secondary/30">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything You Need to Succeed</h2>
              <p className="text-muted-foreground text-lg">
                A comprehensive ecosystem designed for the modern career path.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: BrainCircuit,
                  title: "Skill Gap Analysis",
                  description:
                    "Compare the skills in a sample résumé with the requirements of a backend role.",
                },
                {
                  icon: Target,
                  title: "Skill Roadmaps",
                  description:
                    "Follow a sample backend learning path and track your progress through each phase.",
                },
                {
                  icon: BarChart3,
                  title: "Market Trends",
                  description: "Compare skills across sample frontend, backend and mobile job postings.",
                },
              ].map((feature, i) => (
                <div key={i} className="glass p-8 rounded-3xl hover:border-primary/50 transition-all group">
                  <div className="bg-primary/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="how-it-works" className="mx-auto max-w-7xl px-4 sm:px-8 py-24">
          <h2 className="mb-12 text-center text-3xl sm:text-4xl font-bold">How it works</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              [
                "/analyzer",
                "Review the sample report",
                "Run the sample analysis to see which skills match the sample role and which need work. No file is required.",
              ],
              [
                "/roadmap",
                "Pick a learning goal",
                "Explore the sample roadmap. Each phase breaks a topic into lessons and a project with time estimates.",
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
                <span className="font-bold text-primary">Step {index + 1}</span>
                <h3 className="my-4 text-xl font-bold">{title}</h3>
                <p className="leading-relaxed text-muted-foreground">{detail}</p>
                <ArrowRight
                  aria-hidden="true"
                  className="mt-6 text-primary transition-transform group-hover:translate-x-1"
                />
              </Link>
            ))}
          </div>
        </section>

        <section id="testimonials" className="bg-secondary/30 px-4 sm:px-8 py-24">
          <h2 className="text-center text-3xl sm:text-4xl font-bold">Success Stories</h2>
          <p className="mt-4 text-center text-muted-foreground">
            Fictional examples of how learners could use SkillBridge.
          </p>
          <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-2">
            <article className="glass rounded-3xl p-8">
              <h3 className="mb-4 text-xl font-bold">Maya builds her first backend</h3>
              <p className="leading-relaxed text-muted-foreground">
                Maya knew React but had never used Redis. She took the shopping cart from the e-commerce
                project and built a small service that kept items in the cart between visits.
              </p>
            </article>
            <article className="glass rounded-3xl p-8">
              <h3 className="mb-4 text-xl font-bold">Ravi turns a lesson into a portfolio demo</h3>
              <p className="leading-relaxed text-muted-foreground">
                Ravi used the roadmap’s state management exercise to build an undo button for a drawing app.
                In his portfolio, he showed how the app remembers each brushstroke.
              </p>
            </article>
          </div>
        </section>
      </main>

      <footer className="px-4 sm:px-8 py-12 border-t text-center text-muted-foreground text-sm">
        <p>© 2024 SkillBridge AI. All rights reserved.</p>
      </footer>
    </div>
  );
}
