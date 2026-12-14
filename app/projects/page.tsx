"use client";

import { 
  Search, 
  Filter, 
  ExternalLink, 
  Code2, 
  Cpu, 
  Globe, 
  Smartphone,
  Star,
  Users
} from "lucide-react";

const projects = [
  {
    id: 1,
    title: "E-Commerce Microservices",
    description: "Design and implement a scalable backend using Node.js, Docker, and Redis for a high-traffic store.",
    category: "Backend",
    difficulty: "Advanced",
    duration: "4 weeks",
    applicants: 124,
    tags: ["Node.js", "Docker", "Redis"],
    color: "bg-blue-500"
  },
  {
    id: 2,
    title: "Real-time AI Chatbot",
    description: "Integrate OpenAI API with a React frontend to create a context-aware career assistant.",
    category: "AI/ML",
    difficulty: "Intermediate",
    duration: "2 weeks",
    applicants: 89,
    tags: ["React", "OpenAI", "Next.js"],
    color: "bg-purple-500"
  },
  {
    id: 3,
    title: "FinTech Dashboard UI",
    description: "Build a pixel-perfect, responsive financial dashboard with complex data visualizations.",
    category: "UI/UX",
    difficulty: "Intermediate",
    duration: "2 weeks",
    applicants: 56,
    tags: ["Tailwind CSS", "Framer Motion", "Recharts"],
    color: "bg-pink-500"
  },
  {
    id: 4,
    title: "Secure Auth Provider",
    description: "Implement a custom OAuth2 provider with JWT, MFA, and biometric authentication support.",
    category: "Cybersecurity",
    difficulty: "Advanced",
    duration: "3 weeks",
    applicants: 42,
    tags: ["Go", "OAuth2", "JWT"],
    color: "bg-amber-500"
  },
  {
    id: 5,
    title: "Multi-tenant SaaS Boilerplate",
    description: "Create a scalable SaaS foundation with subscription management and database sharding.",
    category: "Fullstack",
    difficulty: "Expert",
    duration: "6 weeks",
    applicants: 31,
    tags: ["Next.js", "Prisma", "Stripe"],
    color: "bg-indigo-500"
  },
  {
    id: 6,
    title: "Fitness Tracking App",
    description: "A cross-platform mobile app for tracking workouts and nutritional intake using Flutter.",
    category: "Mobile",
    difficulty: "Beginner",
    duration: "3 weeks",
    applicants: 156,
    tags: ["Flutter", "Firebase", "Dart"],
    color: "bg-green-500"
  }
];

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold mb-2">Project Marketplace</h1>
          <p className="text-muted-foreground">Gain practical experience by working on real-world industry projects.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search projects..." 
              className="bg-secondary/50 border border-border/50 rounded-xl pl-10 pr-4 py-2 text-sm outline-none w-64 focus:border-primary/50 transition-all"
            />
          </div>
          <button className="bg-secondary/50 p-2 rounded-xl border border-border/50 hover:bg-secondary transition-all">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div key={project.id} className="glass p-8 rounded-[32px] group hover:translate-y-[-8px] transition-all duration-300 relative overflow-hidden">
            <div className={`absolute top-0 left-0 w-full h-1 ${project.color}`}></div>
            
            <div className="flex items-center justify-between mb-6">
              <div className="bg-secondary p-3 rounded-2xl group-hover:scale-110 transition-transform">
                {project.category === "Backend" && <Cpu className="w-6 h-6 text-blue-500" />}
                {project.category === "AI/ML" && <Code2 className="w-6 h-6 text-purple-500" />}
                {project.category === "UI/UX" && <Star className="w-6 h-6 text-pink-500" />}
                {project.category === "Cybersecurity" && <Globe className="w-6 h-6 text-amber-500" />}
                {project.category === "Fullstack" && <Globe className="w-6 h-6 text-indigo-500" />}
                {project.category === "Mobile" && <Smartphone className="w-6 h-6 text-green-500" />}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest bg-secondary px-3 py-1.5 rounded-full border">
                {project.difficulty}
              </span>
            </div>

            <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
            <p className="text-sm text-muted-foreground mb-6 line-clamp-2 leading-relaxed">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {project.tags.map(tag => (
                <span key={tag} className="text-[10px] font-semibold bg-primary/5 text-primary px-2 py-1 rounded-md">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between border-t pt-6">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Users className="w-3.5 h-3.5" /> {project.applicants}
                </div>
                <div className="text-xs font-medium text-muted-foreground">
                  {project.duration}
                </div>
              </div>
              <button className="bg-primary text-white p-2.5 rounded-xl hover:scale-110 active:scale-95 transition-all shadow-lg shadow-primary/20">
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
