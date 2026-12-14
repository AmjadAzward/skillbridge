import {
  LayoutDashboard,
  FileSearch,
  Map,
  Briefcase,
  UserCircle,
  TrendingUp,
  MessageSquare,
  Settings,
  BrainCircuit,
  FileText,
  ClipboardList,
  GraduationCap,
  ChartColumn,
  Smartphone,
} from "lucide-react";
export const careerTools = [
  { icon: FileText, label: "Résumé builder", shortLabel: "Résumé", href: "/resume" },
  { icon: ClipboardList, label: "Application tracker", shortLabel: "Tracker", href: "/applications" },
  { icon: GraduationCap, label: "Skill quizzes", shortLabel: "Quizzes", href: "/quiz" },
  { icon: ChartColumn, label: "Progress analytics", shortLabel: "Progress", href: "/progress" },
  { icon: Smartphone, label: "Install app", shortLabel: "Install", href: "/install" },
];
export const menuItems = [
  { icon: BrainCircuit, label: "Home", shortLabel: "Home", href: "/" },
  { icon: LayoutDashboard, label: "Dashboard", shortLabel: "Dashboard", href: "/dashboard" },
  { icon: FileSearch, label: "Resume Analyzer", shortLabel: "Analyzer", href: "/analyzer" },
  { icon: Map, label: "Skill Roadmap", shortLabel: "Roadmap", href: "/roadmap" },
  { icon: Briefcase, label: "Practice Projects", shortLabel: "Projects", href: "/projects" },
  { icon: TrendingUp, label: "Remote Jobs", shortLabel: "Jobs", href: "/trends" },
  { icon: UserCircle, label: "My Portfolio", shortLabel: "Portfolio", href: "/portfolio" },
  { icon: MessageSquare, label: "Interview Practice", shortLabel: "Interview", href: "/mentors" },
  { icon: Settings, label: "Settings", shortLabel: "Settings", href: "/settings" },
];
