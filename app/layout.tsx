import { T } from "@/components/language";
import { Language } from "@/components/language";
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
  metadataBase: new URL("https://skillbridge-amjad.vercel.app"),
  openGraph: {
    title: "SkillBridge | Personal learning planner",
    description: "Build a résumé, practice job skills and track applications.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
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
                  <Language />
                  <nav
                    aria-label="Footer"
                    className="grid grid-cols-2 gap-x-5 sm:flex sm:flex-wrap sm:gap-y-2 text-sm font-medium text-muted-foreground"
                  >
                    <Link
                      className="inline-flex min-h-11 items-center hover:text-primary"
                      href="/#how-it-works"
                    >
                      <T v={"How it works"} />
                    </Link>
                    <Link className="inline-flex min-h-11 items-center hover:text-primary" href="/dashboard">
                      <T v={"Dashboard"} />
                    </Link>
                    <Link className="inline-flex min-h-11 items-center hover:text-primary" href="/projects">
                      <T v={"Projects"} />
                    </Link>
                    <Link className="inline-flex min-h-11 items-center hover:text-primary" href="/portfolio">
                      <T v={"Portfolio"} />
                    </Link>
                    <Link className="inline-flex min-h-11 items-center hover:text-primary" href="/login">
                      <T v={"Account"} />
                    </Link>
                    <Link className="inline-flex min-h-11 items-center hover:text-primary" href="/install">
                      <T v={"Install app"} />
                    </Link>
                    <Link className="inline-flex min-h-11 items-center hover:text-primary" href="/settings">
                      <T v={"Settings"} />
                    </Link>
                    <Link href="/privacy">
                      <T v={"Privacy"} />
                    </Link>
                    <Link href="/feedback">
                      <T v={"Feedback"} />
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
