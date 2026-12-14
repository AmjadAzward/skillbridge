"use client";

import { 
  Globe, 
  Link2,
  Mail, 
  MapPin, 
  Download, 
  Plus,
  Award,
  BookOpen,
  Briefcase,
  Trash2
} from "lucide-react";

export default function PortfolioPage() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Professional Portfolio</h1>
          <p className="text-muted-foreground">Showcase your skills, certificates, and projects to employers.</p>
        </div>
        <div className="flex gap-4">
          <button className="glass px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-secondary transition-all">
            <Download className="w-4 h-4" /> Export PDF
          </button>
          <button className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-primary/20 hover:opacity-90 transition-all">
            Share Link
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="glass p-8 rounded-[40px] text-center">
            <div className="relative inline-block mb-6">
              <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-primary to-purple-600 p-1">
                <div className="w-full h-full rounded-full bg-white dark:bg-zinc-900 flex items-center justify-center text-4xl font-black">
                  AJ
                </div>
              </div>
              <button className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full shadow-lg">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <h2 className="text-2xl font-bold">Alex Johnson</h2>
            <p className="text-sm text-muted-foreground mb-6">Fullstack Developer & AI Enthusiast</p>
            
            <div className="flex items-center justify-center gap-4">
              <button className="bg-secondary p-2.5 rounded-xl hover:text-primary transition-colors"><Globe className="w-5 h-5" /></button>
              <button className="bg-secondary p-2.5 rounded-xl hover:text-primary transition-colors"><Link2 className="w-5 h-5" /></button>
              <button className="bg-secondary p-2.5 rounded-xl hover:text-primary transition-colors"><Globe className="w-5 h-5" /></button>
            </div>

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
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold">Skills</h3>
              <button className="text-primary hover:bg-primary/5 p-1 rounded-md"><Plus className="w-4 h-4" /></button>
            </div>
            <div className="flex flex-wrap gap-2">
              {["React", "Next.js", "Node.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Docker", "AWS"].map(skill => (
                <span key={skill} className="bg-secondary px-3 py-1.5 rounded-full text-xs font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="glass p-8 rounded-[40px]">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Award className="w-6 h-6 text-primary" /> Verified Certificates
              </h3>
              <button className="text-sm font-bold text-primary">Add New</button>
            </div>
            <div className="space-y-4">
              {[
                { title: "Advanced Backend Systems", issuer: "SkillBridge Academy", date: "Mar 2024" },
                { title: "Frontend Architecture", issuer: "Industry Ready Labs", date: "Jan 2024" },
              ].map((cert, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-secondary/30 rounded-2xl border border-border/50 group">
                  <div className="flex items-center gap-4">
                    <div className="bg-white dark:bg-zinc-800 p-3 rounded-xl shadow-sm">
                      <Award className="w-6 h-6 text-amber-500" />
                    </div>
                    <div>
                      <p className="font-bold">{cert.title}</p>
                      <p className="text-xs text-muted-foreground">{cert.issuer} • {cert.date}</p>
                    </div>
                  </div>
                  <button className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-red-500 transition-all">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-8 rounded-[40px]">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Briefcase className="w-6 h-6 text-primary" /> Featured Projects
              </h3>
              <button className="text-sm font-bold text-primary">Manage</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "SkillBridge AI", category: "Fullstack", img: "bg-gradient-to-br from-indigo-500 to-purple-600" },
                { title: "Crypto Tracker", category: "Mobile", img: "bg-gradient-to-br from-orange-400 to-red-500" },
              ].map((project, i) => (
                <div key={i} className="group cursor-pointer">
                  <div className={`h-40 ${project.img} rounded-3xl mb-4 shadow-lg group-hover:scale-[1.02] transition-transform`}></div>
                  <h4 className="font-bold mb-1">{project.title}</h4>
                  <p className="text-xs text-muted-foreground font-medium uppercase">{project.category}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-8 rounded-[40px]">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-primary" /> Education
              </h3>
              <button className="text-sm font-bold text-primary">Edit</button>
            </div>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="bg-secondary p-3 rounded-2xl h-fit">
                  <BookOpen className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <p className="font-bold">B.S. in Computer Science</p>
                  <p className="text-sm text-muted-foreground">University of California, Berkeley • 2020 - 2024</p>
                  <p className="text-sm mt-2 leading-relaxed">Focus on Distributed Systems and Artificial Intelligence. GPA: 3.8/4.0</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
