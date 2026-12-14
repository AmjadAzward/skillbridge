import Link from "next/link";
import { careerTools } from "./menu";
export function ToolLinks() {
  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold">Career tools</h2>
        <Link
          href="/install"
          className="inline-flex min-h-11 items-center text-sm font-semibold text-primary"
        >
          Install app →
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {careerTools.slice(0, 4).map(({ icon: Icon, href, label }) => (
          <Link
            key={href}
            href={href}
            className="rounded-2xl border p-4 text-sm font-semibold transition-colors hover:border-primary hover:bg-primary/5"
          >
            <Icon className="mb-3 text-primary" />
            {label}
          </Link>
        ))}
      </div>
    </section>
  );
}
