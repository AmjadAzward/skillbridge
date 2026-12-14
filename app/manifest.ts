import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "SkillBridge Career Planner",
    short_name: "SkillBridge",
    description: "Plan your learning, build a résumé and track job applications.",
    start_url: "/dashboard",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#7c3aed",
    icons: [
      { src: "/runtime/app-192.png", sizes: "192x192", type: "image/png" },
      { src: "/runtime/app-512.png", sizes: "512x512", type: "image/png" },
      { src: "/runtime/maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Application tracker", url: "/applications" },
      { name: "Practice roadmap", url: "/roadmap" },
      { name: "Skill quizzes", url: "/quiz" },
    ],
  };
}
