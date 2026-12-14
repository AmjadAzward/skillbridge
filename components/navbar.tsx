"use client";

import Link from "next/link";
import { Moon, Sun, Search } from "lucide-react";
import { useTheme } from "next-themes";
import { useState } from "react";
import { useHasMounted } from "@/lib/hooks";
import { menuItems } from "./menu";

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const dark = useHasMounted() && resolvedTheme === "dark";
  const [query, setQuery] = useState("");
  const matches = menuItems.filter((item) => item.label.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b bg-background px-3 sm:gap-5 sm:px-8 print:hidden">
      <div
        className="relative mr-auto min-w-0 max-w-sm flex-1"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setQuery("");
        }}
      >
        <Search className="absolute left-3 top-3 size-4 text-muted-foreground" />
        <input
          type="search"
          aria-label="Find a page"
          placeholder="Find a page"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setQuery("");
          }}
          className="h-10 w-full rounded-full border bg-secondary/50 pl-9 pr-2 text-sm"
        />
        {query.trim() && (
          <div className="absolute mt-2 w-full rounded-xl border bg-background p-2 text-sm shadow-lg">
            {matches.length
              ? matches.map((item) => (
                  <Link
                    href={item.href}
                    key={item.href}
                    onClick={() => setQuery("")}
                    className="block rounded-lg p-2 hover:bg-secondary"
                  >
                    {item.label}
                  </Link>
                ))
              : "No pages found"}
          </div>
        )}
      </div>
      <button
        aria-label="Toggle theme"
        onClick={() => setTheme(dark ? "light" : "dark")}
        className="rounded-full p-2 hover:bg-secondary"
      >
        {dark ? <Sun size={20} /> : <Moon size={20} />}
      </button>
      <Link
        href="/portfolio"
        aria-label="Open portfolio"
        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white"
      >
        AJ
      </Link>
    </header>
  );
}
