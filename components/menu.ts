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
  { icon: BrainCircuit, label: "SkillBridge", href: "/" },
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: FileSearch, label: "Resume Analyzer", href: "/analyzer" },
  { icon: Map, label: "Skill Roadmap", href: "/roadmap" },
  { icon: Briefcase, label: "Project Market", href: "/projects" },
  { icon: TrendingUp, label: "Market Trends", href: "/trends" },
  { icon: UserCircle, label: "My Portfolio", href: "/portfolio" },
  { icon: MessageSquare, label: "Mentors", href: "/mentors" },
  { icon: Settings, label: "Settings", href: "/settings" },
];
