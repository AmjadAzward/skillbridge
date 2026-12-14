import { InstallProvider } from "@/components/install";
import { AccountProvider } from "@/components/account";
import { PlanProvider } from "@/components/plan";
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
  title: "SkillBridge | Personal learning planner",
  description: "Compare your skills with a job description and create a weekly practice plan.",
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
          <InstallProvider>
            <div className="flex min-h-dvh flex-col">
              <Navbar />
              <AccountProvider>
                <PlanProvider>
                  <PageContent>{children}</PageContent>
                </PlanProvider>
              </AccountProvider>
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
                    className="grid grid-cols-2 gap-x-5 sm:flex sm:flex-wrap sm:gap-y-2 text-sm font-medium text-muted-foreground"
                  >
                    <Link
                      className="inline-flex min-h-11 items-center hover:text-primary"
                      href="/#how-it-works"
                    >
                      How it works
                    </Link>
                    <Link className="inline-flex min-h-11 items-center hover:text-primary" href="/dashboard">
                      Dashboard
                    </Link>
                    <Link className="inline-flex min-h-11 items-center hover:text-primary" href="/projects">
                      Projects
                    </Link>
                    <Link className="inline-flex min-h-11 items-center hover:text-primary" href="/portfolio">
                      Portfolio
                    </Link>
                    <Link className="inline-flex min-h-11 items-center hover:text-primary" href="/login">
                      Account
                    </Link>
                    <Link className="inline-flex min-h-11 items-center hover:text-primary" href="/install">
                      Install app
                    </Link>
                    <Link className="inline-flex min-h-11 items-center hover:text-primary" href="/settings">
                      Settings
                    </Link>
                  </nav>
                </div>
              </footer>
            </div>
          </InstallProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
