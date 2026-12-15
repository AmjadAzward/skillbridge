"use client";
import { T, Language, useLanguage } from "@/components/language";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrainCircuit, CircleUser, Menu, Moon, Search, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { useHasMounted } from "@/lib/hooks";
import { menuItems, careerTools } from "./menu";

const sections = [
  ["#features", "Features"],
  ["#how-it-works", "How it works"],
  ["#resources", "Learning resources"],
];

export function PageContent({ children }: { children: React.ReactNode }) {
  const home = usePathname() === "/";
  return (
    <main
      className={
        home ? "flex-1" : "mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6 xl:p-8 [overflow-wrap:anywhere]"
      }
    >
      {children}
    </main>
  );
}

export function Navbar() {
  const pathname = usePathname();
  return <Navigation key={pathname} pathname={pathname} />;
}

function Navigation({ pathname }: { pathname: string }) {
  const home = pathname === "/";
  const { lang, t } = useLanguage();
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const { resolvedTheme, setTheme } = useTheme();
  const dark = useHasMounted() && resolvedTheme === "dark";
  const [panel, setPanel] = useState<"menu" | "tools" | "search" | null>(null);
  const [query, setQuery] = useState("");
  const header = useRef<HTMLElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const normalize = (value: string) =>
    value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  const matches =
    panel === "tools"
      ? careerTools
      : [...menuItems, ...careerTools].filter((item) =>
          normalize(
            item.label + " " + item.shortLabel + " " + t(item.shortLabel) + " " + t(item.label),
          ).includes(normalize(query.trim())),
        );

  function toggle(kind: "menu" | "tools" | "search", button: HTMLButtonElement) {
    opener.current = button;
    setQuery("");
    setPanel(panel === kind ? null : kind);
  }

  useEffect(() => {
    if (!panel) return;
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setPanel(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPanel(null);
        opener.current?.focus();
      }
    }
    const desktop = matchMedia("(min-width: 1280px)");
    const close = () => setPanel(null);
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [panel]);

  const sectionLinks = sections.map(([href, label]) => (
    <a
      key={href}
      href={href}
      onClick={() => setPanel(null)}
      className="rounded-lg px-3 py-3 hover:bg-secondary hover:text-primary"
    >
      {t(label)}
    </a>
  ));
  const buttonStyle =
    "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-secondary";
  const itemStyle =
    "flex items-center rounded-xl py-3 hover:bg-secondary aria-[current=page]:bg-primary/10 aria-[current=page]:text-primary";

  const linkStyle = itemStyle + " gap-3 px-3";
  return (
    <header ref={header} className="sticky top-0 z-50 border-b bg-background print:hidden">
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6">
        <Link
          href="/"
          onClick={() => setPanel(null)}
          className="flex items-center gap-2 font-bold tracking-tight sm:text-lg"
        >
          <BrainCircuit className="size-9 rounded-xl bg-primary p-1.5 text-white" />
          SkillBridge
        </Link>
        <nav
          aria-label={t("Main navigation")}
          className={lang === "en" ? "hidden items-center text-sm font-medium xl:flex xl:gap-1" : "hidden"}
        >
          {home
            ? sectionLinks
            : menuItems.slice(1).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={item.href === pathname ? "page" : undefined}
                  className={linkStyle + " lg:px-2 xl:px-3"}
                  onClick={() => setPanel(null)}
                >
                  {item.shortLabel}
                </Link>
              ))}
          <button
            aria-expanded={panel === "tools"}
            aria-controls="mobile-nav"
            onClick={(e) => toggle("tools", e.currentTarget)}
            className={
              linkStyle +
              (careerTools.some((item) => item.href === pathname) ? " text-primary bg-primary/10" : "")
            }
          >
            {t("Tools")} ▾
          </button>
        </nav>
        <div className="flex items-center shrink-0 sm:gap-1">
          {lang !== "en" && (
            <div className="hidden sm:block">
              <Language />
            </div>
          )}
          <button
            className={buttonStyle}
            aria-label={t("Find a page")}
            aria-expanded={panel === "search"}
            onClick={(event) => toggle("search", event.currentTarget)}
          >
            <Search size={19} />
          </button>
          <button
            className={buttonStyle}
            aria-label={t("Toggle theme")}
            onClick={() => setTheme(dark ? "light" : "dark")}
          >
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <Link
            className="hidden min-h-11 items-center sm:inline-flex text-sm font-semibold px-1"
            href="/login"
          >
            <T v={"Account"} />
          </Link>
          {home && (
            <Link
              href="/dashboard"
              className="ml-3 hidden rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white xl:block"
            >
              <T v={"Dashboard"} />
            </Link>
          )}
          <button
            className={buttonStyle + (lang === "en" ? " xl:hidden" : "")}
            aria-label={panel === "menu" ? t("Close menu") : t("Open menu")}
            aria-expanded={panel === "menu"}
            aria-controls="mobile-nav"
            onClick={(event) => toggle("menu", event.currentTarget)}
          >
            {panel === "menu" ? <X /> : <Menu />}
          </button>
        </div>
        {panel && (
          <nav
            aria-label={
              panel === "menu"
                ? t("Mobile navigation")
                : panel === "tools"
                  ? t("Career tools")
                  : t("Page search")
            }
            id="mobile-nav"
            className="absolute inset-x-2 top-full mt-1 max-h-[calc(100dvh-5rem-env(safe-area-inset-bottom))] overflow-y-auto overscroll-contain rounded-2xl border bg-background p-3 text-sm font-medium shadow-xl sm:left-auto sm:w-96"
          >
            {panel === "search" && (
              <input
                type="search"
                aria-label={t("Search pages")}
                autoFocus
                placeholder={t("Find a page")}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="mb-2 w-full rounded-xl border bg-secondary/50 p-3 text-base"
              />
            )}
            {panel === "menu" && <Language />}
            {home && panel === "menu" && <div className="mb-2 grid border-b pb-2">{sectionLinks}</div>}
            <div className={panel === "menu" ? "grid grid-cols-2 gap-1" : "grid"}>
              {matches.map(({ icon: Icon, href, label, shortLabel }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setPanel(null)}
                  aria-current={pathname === href ? "page" : undefined}
                  aria-label={t(panel === "menu" && lang !== "en" ? shortLabel : label)}
                  className={
                    panel === "menu" ? itemStyle + " gap-2 px-2 min-h-12 [overflow-wrap:anywhere]" : linkStyle
                  }
                >
                  <Icon className="shrink-0" size={18} />
                  {t(panel === "menu" ? shortLabel : label)}
                </Link>
              ))}
              {panel === "menu" && (
                <Link
                  href="/login"
                  onClick={() => setPanel(null)}
                  className="flex min-h-12 items-center gap-2 rounded-xl px-2 hover:bg-secondary"
                >
                  <CircleUser size={18} />
                  <T v={"Account"} />
                </Link>
              )}
            </div>
            {!matches.length && <p className="p-3 text-muted-foreground">{t("No pages found")}</p>}
          </nav>
        )}
      </div>
    </header>
  );
}
