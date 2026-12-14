"use client";

import { Bell, Moon, Sun, Search } from "lucide-react";
import { useTheme } from "next-themes";
import { useHasMounted } from "../lib/hooks";

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const mounted = useHasMounted();

  return (
    <header className="h-16 glass border-b flex items-center justify-between px-8 sticky top-0 z-50">
      <div className="flex items-center gap-4 bg-secondary/50 px-4 py-2 rounded-full w-96 border">
        <Search className="w-4 h-4 text-muted-foreground" />
        <input 
          type="text" 
          placeholder="Search skills, projects, mentors..." 
          className="bg-transparent border-none outline-none text-sm w-full"
        />
      </div>

      <div className="flex items-center gap-6">
        <button 
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="p-2 rounded-full hover:bg-secondary transition-colors"
        >
          {mounted && (theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />)}
        </button>

        <button className="p-2 rounded-full hover:bg-secondary transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-background"></span>
        </button>

        <div className="flex items-center gap-3 pl-4 border-l">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold">Alex Johnson</p>
            <p className="text-xs text-muted-foreground">Computer Science Graduate</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-purple-600 flex items-center justify-center text-white font-bold">
            AJ
          </div>
        </div>
      </div>
    </header>
  );
}
