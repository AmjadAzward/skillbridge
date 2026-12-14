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
} from "lucide-react";
export const menuItems = [
  { icon: BrainCircuit, label: "Home", shortLabel: "Home", href: "/" },
  { icon: LayoutDashboard, label: "Dashboard", shortLabel: "Dashboard", href: "/dashboard" },
  { icon: FileSearch, label: "Resume Analyzer", shortLabel: "Analyzer", href: "/analyzer" },
  { icon: Map, label: "Skill Roadmap", shortLabel: "Roadmap", href: "/roadmap" },
  { icon: Briefcase, label: "Practice Projects", shortLabel: "Projects", href: "/projects" },
  { icon: TrendingUp, label: "Compare Jobs", shortLabel: "Jobs", href: "/trends" },
  { icon: UserCircle, label: "My Portfolio", shortLabel: "Portfolio", href: "/portfolio" },
  { icon: MessageSquare, label: "Interview Practice", shortLabel: "Interview", href: "/mentors" },
  { icon: Settings, label: "Settings", shortLabel: "Settings", href: "/settings" },
];
