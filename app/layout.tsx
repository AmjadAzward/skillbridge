import { Navbar, PageContent } from "@/components/navbar";
import Link from "next/link";
import { BrainCircuit } from "lucide-react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SkillBridge | AI-Powered Career Skill Gap Analyzer",
  description:
    "Bridge the gap between academic education and industry requirements with AI-powered skill analysis and personalized roadmaps.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(inter.className, "min-h-screen bg-background")}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <div className="flex min-h-dvh flex-col">
            <Navbar />
            <PageContent>{children}</PageContent>
            <footer className="border-t bg-secondary/30 print:hidden">
              <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-9 sm:px-8 md:flex-row md:items-center md:justify-between">
                <div>
                  <Link href="/" className="inline-flex items-center gap-2 font-bold">
                    <BrainCircuit size={22} className="text-primary" /> SkillBridge
                  </Link>
                  <p className="mt-2 text-xs text-muted-foreground">
                    © {new Date().getFullYear()} SkillBridge
                  </p>
                </div>
                <nav
                  aria-label="Footer"
                  className="flex flex-wrap gap-x-6 gap-y-4 text-sm font-medium text-muted-foreground"
                >
                  <Link className="hover:text-primary" href="/#how-it-works">
                    How it works
                  </Link>
                  <Link className="hover:text-primary" href="/dashboard">
                    Dashboard
                  </Link>
                  <Link className="hover:text-primary" href="/projects">
                    Projects
                  </Link>
                  <Link className="hover:text-primary" href="/portfolio">
                    Portfolio
                  </Link>
                  <Link className="hover:text-primary" href="/settings">
                    Settings
                  </Link>
                </nav>
              </div>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
