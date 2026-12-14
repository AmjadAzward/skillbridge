"use client";

import { useState, useSyncExternalStore } from "react";
import { useLocalValue } from "@/lib/hooks";
import { Navbar } from "./navbar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { menuItems } from "./menu";
import { cn } from "@/lib/utils";

const desktop = "(min-width: 1024px)";
function subscribe(onChange: () => void) {
  const query = matchMedia(desktop);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const wide = useSyncExternalStore(
    subscribe,
    () => matchMedia(desktop).matches,
    () => false,
  );
  const [compact, setCompact] = useLocalValue("skillbridge.compact", false);
  const [open, setOpen] = useState(false);
  const expanded = wide ? !compact : open;
  const toggle = expanded ? "Collapse menu" : "Expand menu";

  return (
    <div
      className="flex min-h-dvh"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <div className={cn("shrink-0 print:hidden", wide && expanded ? "w-60" : "w-14 sm:w-16")}>
        {!wide && open && (
          <button
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-black/30"
          />
        )}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-50 flex flex-col border-r bg-background px-1.5 sm:px-2",
            expanded ? "w-60 shadow-sm" : "w-14 sm:w-16",
          )}
        >
          <button
            title={toggle}
            aria-label={toggle}
            aria-expanded={expanded}
            aria-controls="navigation"
            onClick={() => (wide ? setCompact(!compact) : setOpen(!open))}
            className="my-2 flex min-h-11 cursor-pointer items-center justify-center gap-3 rounded-xl text-primary hover:bg-secondary"
          >
            {expanded ? <PanelLeftClose /> : <PanelLeftOpen />}
            {expanded && <span className="text-sm font-semibold">{toggle}</span>}
          </button>
          <nav
            id="navigation"
            aria-label="Main menu"
            className="flex flex-1 flex-col gap-1 overflow-y-auto pb-3"
          >
            {menuItems.map(({ icon: Icon, label, href }) => (
              <Link
                key={href}
                href={href}
                aria-label={label}
                title={label}
                aria-current={pathname === href ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex min-h-11 shrink-0 items-center gap-3 rounded-xl text-sm font-medium",
                  expanded ? "px-4" : "justify-center",
                  href === "/settings" && "mt-auto",
                  pathname === href
                    ? "bg-primary text-white"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                <Icon size={21} />
                {expanded && label}
              </Link>
            ))}
          </nav>
        </aside>
      </div>
      <div className="min-w-0 flex-1">
        {pathname === "/" ? (
          children
        ) : (
          <>
            <Navbar />
            <main className="mx-auto max-w-6xl p-4 sm:p-6 xl:p-8 [overflow-wrap:anywhere]">{children}</main>
          </>
        )}
      </div>
    </div>
  );
}
